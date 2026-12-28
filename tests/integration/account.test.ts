import bcrypt from "bcryptjs"
import { eq } from "drizzle-orm"
import { describe, expect, it } from "vitest"
import { adminDeleteUser } from "@/actions/admin"
import { sendContactMessageAction } from "@/actions/contact"
import { requestPasswordResetAction, resetPasswordAction } from "@/actions/password-reset"
import { completeOnboardingAction } from "@/actions/profile"
import { deleteAccountAction, updateUsernameAction } from "@/actions/settings"
import { db } from "@/db"
import { analytics, contactMessages, passwordResets, portfolios, projects, users } from "@/db/schema"
import { getVisitsLast30Days, trackVisit } from "@/services/analytics.service"
import { getFullPortfolioData } from "@/services/portfolio.service"
import { createAccount, loginAs, state } from "./helpers"

describe("données publiques", () => {
  it("n'expose que les champs publics du compte et filtre les liens dangereux", async () => {
    const { portfolio } = await createAccount("alice")
    await db.insert(projects).values({ portfolioId: portfolio.id, title: "x", link: "javascript:alert(1)" })
    const result = await getFullPortfolioData("alice")
    expect(Object.keys(result!.user).sort()).toEqual(["bio", "email", "id", "image", "name", "profession"])
    expect(JSON.stringify(result)).not.toContain("$2")
    expect(result!.projects[0].link).toBeNull()
  })
})

describe("réinitialisation du mot de passe", () => {
  async function requestToken(email: string) {
    expect(await requestPasswordResetAction(email)).toEqual({ success: true })
    await Promise.all(state.afterTasks)
    return state.emails.at(-1)?.html.match(/token=([0-9a-f]{64})/)?.[1]
  }

  it("jeton haché en base, à usage unique, et sessions révoquées", async () => {
    const { user } = await createAccount("alice")
    const token = await requestToken("ALICE@example.com")
    const [stored] = await db.select().from(passwordResets)
    expect(token).toBeDefined()
    expect(stored.token).not.toBe(token)

    const results = await Promise.all([
      resetPasswordAction(token!, "Nouveau-Mdp1"), resetPasswordAction(token!, "Nouveau-Mdp2"),
    ])
    expect(results.filter((r) => r.success)).toHaveLength(1)

    const [updated] = await db.select().from(users).where(eq(users.id, user.id))
    expect(updated.sessionVersion).toBe(user.sessionVersion + 1)
    expect(await bcrypt.compare("Ancien-Mdp1", updated.passwordHash!)).toBe(false)
  })

  it("refuse un jeton expiré", async () => {
    await createAccount("alice")
    const token = await requestToken("alice@example.com")
    await db.update(passwordResets).set({ expiresAt: new Date(Date.now() - 1000) })
    expect((await resetPasswordAction(token!, "Nouveau-Mdp1")).error).toMatch(/expiré/)
  })

  it("répond de la même façon pour une adresse inconnue, sans envoyer d'email", async () => {
    expect(await requestToken("inconnu@example.com")).toBeUndefined()
  })
})

describe("formulaire de contact", () => {
  const form = { name: "Bob", email: "bob@example.com", message: "Bonjour, un message." }

  it("enregistre, notifie, puis limite le débit par IP", async () => {
    const { portfolio, user } = await createAccount("alice")
    for (let i = 0; i < 5; i++) expect((await sendContactMessageAction(portfolio.id, form)).success).toBe(true)
    expect((await sendContactMessageAction(portfolio.id, form)).error).toMatch(/Trop de messages/)
    await Promise.all(state.afterTasks)
    expect(state.emails).toHaveLength(5)
    expect(state.emails[0].to).toBe(user.email)

    state.ip = "203.0.113.2"
    expect((await sendContactMessageAction(portfolio.id, form)).success).toBe(true)
  })

  it("ignore les robots et refuse un portfolio non publié", async () => {
    const { portfolio } = await createAccount("alice", { isPublished: false })
    expect((await sendContactMessageAction(portfolio.id, form)).error).toBe("Portfolio introuvable")
    await sendContactMessageAction(portfolio.id, { ...form, website: "http://spam" })
    expect(await db.select().from(contactMessages)).toHaveLength(0)
  })
})

describe("compte", () => {
  it("un double envoi de l'onboarding ne crée qu'un portfolio", async () => {
    const [user] = await db.insert(users).values({ name: "Al", email: "al@example.com" }).returning()
    loginAs(user)
    const data = {
      profile: { name: "Alice" }, skills: [{ name: "SQL", level: 80 }],
      template: "agency", themeColor: "#112233", font: "inter",
    } as const
    const results = await Promise.all([
      completeOnboardingAction({ ...data, skills: [...data.skills], username: "alice-1" }),
      completeOnboardingAction({ ...data, skills: [...data.skills], username: "alice-2" }),
    ])
    expect(results.filter((r) => r.success)).toHaveLength(1)
    expect(await db.select().from(portfolios)).toHaveLength(1)
  })

  it("refuse un nom d'utilisateur pris ou réservé", async () => {
    await createAccount("alice")
    const bob = await createAccount("bob")
    loginAs(bob.user)
    expect((await updateUsernameAction("alice")).error).toMatch(/déjà pris/)
    expect((await updateUsernameAction("support")).error).toMatch(/réservé/)
  })

  it("supprime le compte et ses données uniquement après confirmation", async () => {
    const { user } = await createAccount("alice")
    loginAs(user)
    expect((await deleteAccountAction("autre")).error).toBeDefined()
    expect((await deleteAccountAction("alice")).success).toBe(true)
    expect(await db.select().from(portfolios)).toHaveLength(0)
  })

  it("réserve l'administration aux administrateurs", async () => {
    const alice = await createAccount("alice")
    const admin = await createAccount("root", { role: "admin" })
    loginAs(alice.user)
    expect((await adminDeleteUser(admin.user.id)).error).toBe("Accès refusé")
    loginAs(admin.user)
    expect((await adminDeleteUser(admin.user.id)).error).toBeDefined()
    expect((await adminDeleteUser(alice.user.id)).success).toBe(true)
  })
})

describe("statistiques", () => {
  it("déduplique sans stocker l'IP, ignore les robots et se limite à 30 jours", async () => {
    const { portfolio } = await createAccount("alice")
    await trackVisit(portfolio.id, "198.51.100.7", "SN", "Mozilla/5.0")
    await trackVisit(portfolio.id, "198.51.100.7", "SN", "Mozilla/5.0")
    await trackVisit(portfolio.id, "198.51.100.8", "SN", "Googlebot")
    const rows = await db.select().from(analytics)
    expect(rows).toHaveLength(1)
    expect(rows[0].visitorIp).not.toContain("198.51")

    await db.insert(analytics).values({ portfolioId: portfolio.id, visitedAt: new Date(Date.now() - 60 * 864e5) })
    const days = await getVisitsLast30Days(portfolio.id)
    expect(days).toHaveLength(30)
    expect(days.at(-1)!.visits).toBe(1)
    expect(days.reduce((sum, d) => sum + d.visits, 0)).toBe(1)
  })
})
