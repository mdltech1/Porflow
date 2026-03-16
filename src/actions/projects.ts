"use server"

import { auth } from "@/auth"
import { db } from "@/db"
import { projects, portfolios, users } from "@/db/schema"
import { eq, and } from "drizzle-orm"
import { revalidatePath } from "next/cache"
import { projectSchema } from "@/lib/validations/project"
import { canAddProject } from "@/lib/plan-limits"

function dbError(err: unknown): string {
  if (err instanceof Error) {
    if (err.message.includes("connect") || err.message.includes("ECONNREFUSED"))
      return "Impossible de contacter la base de données."
    if (err.message.includes("Portfolio introuvable"))
      return "Portfolio introuvable. Complétez d'abord l'onboarding."
    return err.message
  }
  return "Une erreur inattendue est survenue."
}

async function getPortfolioWithPlan(userId: string) {
  const portfolio = await db.query.portfolios.findFirst({
    where: eq(portfolios.userId, userId),
  })
  if (!portfolio) throw new Error("Portfolio introuvable")
  const user = await db.query.users.findFirst({
    where: eq(users.id, userId),
    columns: { plan: true },
  })
  return { portfolio, plan: user?.plan ?? "free" }
}

export async function createProjectAction(data: {
  title: string; description?: string; imageUrl?: string
  link?: string; technologies: string[]
}) {
  try {
    const session = await auth()
    if (!session?.user?.id) return { error: "Non authentifié" }

    const parsed = projectSchema.safeParse(data)
    if (!parsed.success) return { error: parsed.error.issues[0].message }

    const { portfolio, plan } = await getPortfolioWithPlan(session.user.id)
    const existing = await db.query.projects.findMany({ where: eq(projects.portfolioId, portfolio.id) })

    if (!canAddProject(plan, existing.length)) {
      return { error: "Limite du plan Gratuit atteinte (6 projets max). Passez à Pro pour en ajouter plus.", limitReached: true }
    }

    await db.insert(projects).values({
      portfolioId: portfolio.id,
      title: parsed.data.title,
      description: parsed.data.description,
      imageUrl: parsed.data.imageUrl || null,
      link: parsed.data.link || null,
      technologies: parsed.data.technologies,
      order: existing.length,
    })

    revalidatePath("/dashboard/projects")
    revalidatePath(`/${portfolio.username}`)
    return { success: true }
  } catch (err) {
    return { error: dbError(err) }
  }
}

export async function updateProjectAction(
  id: string,
  data: { title: string; description?: string; imageUrl?: string; link?: string; technologies: string[] }
) {
  try {
    const session = await auth()
    if (!session?.user?.id) return { error: "Non authentifié" }

    const parsed = projectSchema.safeParse(data)
    if (!parsed.success) return { error: parsed.error.issues[0].message }

    const { portfolio } = await getPortfolioWithPlan(session.user.id)

    await db.update(projects).set({
      title: parsed.data.title,
      description: parsed.data.description,
      imageUrl: parsed.data.imageUrl || null,
      link: parsed.data.link || null,
      technologies: parsed.data.technologies,
    }).where(and(eq(projects.id, id), eq(projects.portfolioId, portfolio.id)))

    revalidatePath("/dashboard/projects")
    revalidatePath(`/${portfolio.username}`)
    return { success: true }
  } catch (err) {
    return { error: dbError(err) }
  }
}

export async function deleteProjectAction(id: string) {
  try {
    const session = await auth()
    if (!session?.user?.id) return { error: "Non authentifié" }

    const { portfolio } = await getPortfolioWithPlan(session.user.id)

    await db.delete(projects)
      .where(and(eq(projects.id, id), eq(projects.portfolioId, portfolio.id)))

    revalidatePath("/dashboard/projects")
    revalidatePath(`/${portfolio.username}`)
    return { success: true }
  } catch (err) {
    return { error: dbError(err) }
  }
}

export async function reorderProjectsAction(orderedIds: string[]) {
  try {
    const session = await auth()
    if (!session?.user?.id) return { error: "Non authentifié" }

    const { portfolio } = await getPortfolioWithPlan(session.user.id)

    await Promise.all(
      orderedIds.map((id, index) =>
        db.update(projects).set({ order: index })
          .where(and(eq(projects.id, id), eq(projects.portfolioId, portfolio.id)))
      )
    )

    revalidatePath("/dashboard/projects")
    revalidatePath(`/${portfolio.username}`)
    return { success: true }
  } catch (err) {
    return { error: dbError(err) }
  }
}
