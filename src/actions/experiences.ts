"use server"

import { auth } from "@/auth"
import { db } from "@/db"
import { experiences, portfolios } from "@/db/schema"
import { eq } from "drizzle-orm"
import { revalidatePath } from "next/cache"

function dbError(err: unknown): string {
  if (err instanceof Error) {
    if (err.message.includes("connect") || err.message.includes("ECONNREFUSED"))
      return "Impossible de contacter la base de données."
    return err.message
  }
  return "Une erreur inattendue est survenue."
}

async function getPortfolioId(): Promise<string> {
  const session = await auth()
  if (!session?.user?.id) throw new Error("Non authentifié")
  const portfolio = await db.query.portfolios.findFirst({
    where: eq(portfolios.userId, session.user.id),
  })
  if (!portfolio) throw new Error("Portfolio introuvable")
  return portfolio.id
}

export async function createExperienceAction(data: {
  company: string; role: string; startDate: string; endDate?: string; description?: string
}) {
  try {
    const portfolioId = await getPortfolioId()
    const existing = await db.query.experiences.findMany({ where: eq(experiences.portfolioId, portfolioId) })
    await db.insert(experiences).values({
      portfolioId,
      company: data.company.trim(),
      role: data.role.trim(),
      startDate: data.startDate.trim(),
      endDate: data.endDate?.trim() || undefined,
      description: data.description?.trim() || undefined,
      order: existing.length,
    })
    revalidatePath("/dashboard/experiences")
    return { success: true }
  } catch (err) {
    return { error: dbError(err) }
  }
}

export async function updateExperienceAction(id: string, data: {
  company: string; role: string; startDate: string; endDate?: string; description?: string
}) {
  try {
    await getPortfolioId()
    await db.update(experiences).set({
      company: data.company.trim(),
      role: data.role.trim(),
      startDate: data.startDate.trim(),
      endDate: data.endDate?.trim() || undefined,
      description: data.description?.trim() || undefined,
    }).where(eq(experiences.id, id))
    revalidatePath("/dashboard/experiences")
    return { success: true }
  } catch (err) {
    return { error: dbError(err) }
  }
}

export async function deleteExperienceAction(id: string) {
  try {
    await getPortfolioId()
    await db.delete(experiences).where(eq(experiences.id, id))
    revalidatePath("/dashboard/experiences")
    return { success: true }
  } catch (err) {
    return { error: dbError(err) }
  }
}

export async function reorderExperiencesAction(ids: string[]) {
  try {
    await getPortfolioId()
    await Promise.all(ids.map((id, i) => db.update(experiences).set({ order: i }).where(eq(experiences.id, id))))
    revalidatePath("/dashboard/experiences")
    return { success: true }
  } catch (err) {
    return { error: dbError(err) }
  }
}
