import { eq } from "drizzle-orm"
import { describe, expect, it } from "vitest"
import * as educationActions from "@/actions/education"
import * as experienceActions from "@/actions/experiences"
import * as projectActions from "@/actions/projects"
import * as serviceActions from "@/actions/services"
import * as skillActions from "@/actions/skills"
import { deleteMessageAction, markMessageReadAction } from "@/actions/contact"
import { db } from "@/db"
import { contactMessages, education, experiences, projects, services, skills } from "@/db/schema"
import { createAccount, loginAs } from "./helpers"

const dated = { startDate: "2020" }
const resources = [
  {
    name: "compétences", table: skills, data: { name: "SQL", level: 50 },
    update: skillActions.updateSkillAction, remove: skillActions.deleteSkillAction, reorder: skillActions.reorderSkillsAction,
  },
  {
    name: "expériences", table: experiences, data: { company: "A", role: "B", ...dated },
    update: experienceActions.updateExperienceAction, remove: experienceActions.deleteExperienceAction, reorder: experienceActions.reorderExperiencesAction,
  },
  {
    name: "formations", table: education, data: { school: "A", degree: "B", ...dated },
    update: educationActions.updateEducationAction, remove: educationActions.deleteEducationAction, reorder: educationActions.reorderEducationAction,
  },
  {
    name: "services", table: services, data: { title: "A" },
    update: serviceActions.updateServiceAction, remove: serviceActions.deleteServiceAction, reorder: serviceActions.reorderServicesAction,
  },
  {
    name: "projets", table: projects, data: { title: "A", technologies: [] },
    update: projectActions.updateProjectAction, remove: projectActions.deleteProjectAction, reorder: projectActions.reorderProjectsAction,
  },
]

describe.each(resources)("propriété des $name", ({ table, data, update, remove, reorder }) => {
  it("un autre utilisateur ne peut ni modifier, ni supprimer, ni réordonner", async () => {
    const alice = await createAccount("alice")
    const mallory = await createAccount("mallory")
    const t = table as typeof services
    const [item] = await db.insert(t)
      .values({ ...(data as { title: string }), portfolioId: alice.portfolio.id, order: 7 }).returning()

    loginAs(mallory.user)
    expect((await update(item.id, data as never)).error).toBe("Élément introuvable")
    expect((await remove(item.id)).error).toBe("Élément introuvable")
    await reorder([item.id])
    expect(await db.select().from(t).where(eq(t.id, item.id))).toEqual([item])

    loginAs(alice.user)
    expect((await reorder([item.id])).success).toBe(true)
    expect((await remove(item.id)).success).toBe(true)
    expect(await db.select().from(t)).toHaveLength(0)
  })

  it("exige une session", async () => {
    expect((await remove("x")).error).toBe("Non authentifié")
  })
})

it("les messages reçus ne sont accessibles qu'au destinataire", async () => {
  const alice = await createAccount("alice")
  const mallory = await createAccount("mallory")
  const [message] = await db.insert(contactMessages).values({
    portfolioId: alice.portfolio.id, senderName: "Bob", senderEmail: "bob@example.com", message: "Bonjour",
  }).returning()

  loginAs(mallory.user)
  await markMessageReadAction(message.id)
  await deleteMessageAction(message.id)
  expect(await db.select().from(contactMessages)).toEqual([message])

  loginAs(alice.user)
  await deleteMessageAction(message.id)
  expect(await db.select().from(contactMessages)).toHaveLength(0)
})

it("effacer un champ facultatif le vide réellement et l'ordre suit le dernier élément", async () => {
  const { user } = await createAccount("alice")
  loginAs(user)
  await experienceActions.createExperienceAction({ company: "A", role: "B", startDate: "2020", endDate: "2021" })
  await experienceActions.createExperienceAction({ company: "C", role: "D", startDate: "2022" })
  const [first, second] = await db.select().from(experiences).orderBy(experiences.order)
  expect([first.order, second.order]).toEqual([0, 1])

  await experienceActions.updateExperienceAction(first.id, { company: "A", role: "B", startDate: "2020", endDate: "" })
  const [updated] = await db.select().from(experiences).where(eq(experiences.id, first.id))
  expect(updated.endDate).toBeNull()
})
