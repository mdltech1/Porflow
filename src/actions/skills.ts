"use server"

import { auth } from "@/auth"
import { db } from "@/db"
import { skills, portfolios, users } from "@/db/schema"
import { eq } from "drizzle-orm"
import { revalidatePath } from "next/cache"
import { canAddSkill } from "@/lib/plan-limits"

function dbError(err: unknown): string {
  if (err instanceof Error) {
    if (err.message.includes("connect") || err.message.includes("ECONNREFUSED"))
      return "Impossible de contacter la base de données."
    return err.message
  }
  return "Une erreur inattendue est survenue."
}

async function getPortfolioWithPlan() {
  const session = await auth()
  if (!session?.user?.id) throw new Error("Non authentifié")
  const portfolio = await db.query.portfolios.findFirst({ where: eq(portfolios.userId, session.user.id) })
  if (!portfolio) throw new Error("Portfolio introuvable")
  const user = await db.query.users.findFirst({ where: eq(users.id, session.user.id), columns: { plan: true } })
  return { portfolioId: portfolio.id, plan: user?.plan ?? "free" }
}

async function getPortfolioId(): Promise<string> {
  const { portfolioId } = await getPortfolioWithPlan()
  return portfolioId
}

export async function createSkillAction(data: { name: string; level: number; category?: string }) {
  try {
    const { portfolioId, plan } = await getPortfolioWithPlan()
    const existing = await db.query.skills.findMany({ where: eq(skills.portfolioId, portfolioId) })

    if (!canAddSkill(plan, existing.length)) {
      return { error: "Limite du plan Gratuit atteinte (8 compétences max). Passez à Pro pour en ajouter plus.", limitReached: true }
    }

    await db.insert(skills).values({
      portfolioId,
      name: data.name.trim(),
      level: Math.max(0, Math.min(100, data.level)),
      category: data.category?.trim() || undefined,
      order: existing.length,
    })
    revalidatePath("/dashboard/skills")
    return { success: true }
  } catch (err) {
    return { error: dbError(err) }
  }
}

export async function updateSkillAction(id: string, data: { name: string; level: number; category?: string }) {
  try {
    await getPortfolioId()
    await db.update(skills).set({
      name: data.name.trim(),
      level: Math.max(0, Math.min(100, data.level)),
      category: data.category?.trim() || undefined,
    }).where(eq(skills.id, id))
    revalidatePath("/dashboard/skills")
    return { success: true }
  } catch (err) {
    return { error: dbError(err) }
  }
}

export async function deleteSkillAction(id: string) {
  try {
    await getPortfolioId()
    await db.delete(skills).where(eq(skills.id, id))
    revalidatePath("/dashboard/skills")
    return { success: true }
  } catch (err) {
    return { error: dbError(err) }
  }
}

export async function reorderSkillsAction(ids: string[]) {
  try {
    await getPortfolioId()
    await Promise.all(ids.map((id, i) => db.update(skills).set({ order: i }).where(eq(skills.id, id))))
    revalidatePath("/dashboard/skills")
    return { success: true }
  } catch (err) {
    return { error: dbError(err) }
  }
}
