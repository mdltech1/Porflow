"use server"

import { auth } from "@/auth"
import { db } from "@/db"
import { users, portfolios, skills } from "@/db/schema"
import { eq } from "drizzle-orm"
import { revalidatePath } from "next/cache"
import { profileSchema, usernameSchema } from "@/lib/validations/profile"
import { canUseTemplate } from "@/lib/plan-limits"

function dbError(err: unknown): string {
  if (err instanceof Error) {
    if (err.message.includes("connect") || err.message.includes("ECONNREFUSED"))
      return "Impossible de contacter la base de données. Vérifiez que PostgreSQL est démarré."
    if (err.message.includes("unique") || err.message.includes("duplicate"))
      return "Cette valeur est déjà utilisée."
    return err.message
  }
  return "Une erreur inattendue est survenue."
}

async function getUserId(): Promise<string> {
  const session = await auth()
  if (!session?.user?.id) throw new Error("Non authentifié")
  return session.user.id
}

export async function updateProfileAction(data: {
  name: string
  profession?: string
  bio?: string
  image?: string
}) {
  try {
    const userId = await getUserId()
    const parsed = profileSchema.safeParse(data)
    if (!parsed.success) return { error: parsed.error.issues[0].message }

    await db.update(users).set(parsed.data).where(eq(users.id, userId))
    revalidatePath("/dashboard/profile")
    return { success: true }
  } catch (err) {
    return { error: dbError(err) }
  }
}

export async function checkUsernameAvailability(username: string) {
  try {
    const parsed = usernameSchema.safeParse({ username })
    if (!parsed.success) return { available: false, error: parsed.error.issues[0].message }

    const existing = await db.query.portfolios.findFirst({
      where: eq(portfolios.username, username),
    })
    return { available: !existing }
  } catch (err) {
    return { available: false, error: dbError(err) }
  }
}

export async function completeOnboardingAction(data: {
  profile: { name: string; profession?: string; bio?: string; image?: string }
  skills: { name: string; level: number; category?: string }[]
  username: string
  template: string
  themeColor: string
  font: string
}) {
  try {
    const userId = await getUserId()

    const profileParsed = profileSchema.safeParse(data.profile)
    if (!profileParsed.success) return { error: profileParsed.error.issues[0].message }

    const usernameParsed = usernameSchema.safeParse({ username: data.username })
    if (!usernameParsed.success) return { error: usernameParsed.error.issues[0].message }

    const existing = await db.query.portfolios.findFirst({
      where: eq(portfolios.username, data.username),
    })
    if (existing) return { error: "Ce nom d'utilisateur est déjà pris" }

    await db.update(users).set({
      ...profileParsed.data,
      onboardingCompleted: true,
    }).where(eq(users.id, userId))

    const [portfolio] = await db.insert(portfolios).values({
      userId,
      username: data.username,
      template: data.template,
      themeColor: data.themeColor,
      font: data.font as "inter" | "poppins" | "outfit",
    }).returning()

    if (data.skills.length > 0) {
      await db.insert(skills).values(
        data.skills.map((skill, i) => ({
          portfolioId: portfolio.id,
          name: skill.name,
          level: skill.level,
          category: skill.category,
          order: i,
        }))
      )
    }

    return { success: true }
  } catch (err) {
    return { error: dbError(err) }
  }
}

export async function updatePortfolioDesign(data: {
  template: string
  themeColor: string
  font: string
  sectionsVisible: {
    projects: boolean; skills: boolean; experience: boolean; contact: boolean
    education: boolean; services: boolean
    order: string[]; titles: Record<string, string>
  }
  designOptions?: {
    fontSize: "sm" | "md" | "lg"
    textAlign: "left" | "center" | "right"
    spacing: "compact" | "normal" | "spacious"
    borderRadius: "sharp" | "rounded" | "pill"
    showDividers: boolean
    projectsLayout: "list" | "grid-2" | "grid-3"
    skillsDisplay: "bars" | "tags" | "grid"
    animSpeed: "none" | "subtle" | "full"
  }
}) {
  try {
    const userId = await getUserId()

    const portfolio = await db.query.portfolios.findFirst({
      where: eq(portfolios.userId, userId),
    })
    if (!portfolio) return { error: "Portfolio introuvable" }

    const user = await db.query.users.findFirst({ where: eq(users.id, userId), columns: { plan: true } })
    if (!canUseTemplate(user?.plan ?? "free", data.template)) {
      return { error: "Ce template est réservé au plan Pro.", planRequired: true }
    }

    await db.update(portfolios).set({
      template: data.template,
      themeColor: data.themeColor,
      font: data.font as "inter" | "poppins" | "outfit",
      sectionsVisible: data.sectionsVisible as typeof portfolios.$inferInsert["sectionsVisible"],
      ...(data.designOptions && { designOptions: data.designOptions }),
      updatedAt: new Date(),
    }).where(eq(portfolios.id, portfolio.id))

    revalidatePath("/dashboard/design")
    revalidatePath(`/${portfolio.username}`)
    return { success: true }
  } catch (err) {
    return { error: dbError(err) }
  }
}

export async function togglePublishAction(isPublished: boolean) {
  try {
    const userId = await getUserId()

    const portfolio = await db.query.portfolios.findFirst({
      where: eq(portfolios.userId, userId),
    })
    if (!portfolio) return { error: "Portfolio introuvable" }

    await db.update(portfolios)
      .set({ isPublished, updatedAt: new Date() })
      .where(eq(portfolios.id, portfolio.id))

    revalidatePath("/dashboard")
    revalidatePath(`/${portfolio.username}`)
    return { success: true }
  } catch (err) {
    return { error: dbError(err) }
  }
}
