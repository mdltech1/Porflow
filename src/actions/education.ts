"use server"

import { auth } from "@/auth"
import { db } from "@/db"
import { education, portfolios } from "@/db/schema"
import { eq } from "drizzle-orm"
import { revalidatePath } from "next/cache"

function dbError(err: unknown): string {
  if (err instanceof Error) return err.message
  return "Une erreur inattendue est survenue."
}

async function getPortfolioId(): Promise<string> {
  const session = await auth()
  if (!session?.user?.id) throw new Error("Non authentifié")
  const portfolio = await db.query.portfolios.findFirst({ where: eq(portfolios.userId, session.user.id) })
  if (!portfolio) throw new Error("Portfolio introuvable")
  return portfolio.id
}

export async function createEducationAction(data: { school: string; degree: string; field?: string; startDate: string; endDate?: string; description?: string }) {
  try {
    const portfolioId = await getPortfolioId()
    const existing = await db.query.education.findMany({ where: eq(education.portfolioId, portfolioId) })
    await db.insert(education).values({
      portfolioId, school: data.school.trim(), degree: data.degree.trim(),
      field: data.field?.trim() || undefined, startDate: data.startDate.trim(),
      endDate: data.endDate?.trim() || undefined, description: data.description?.trim() || undefined,
      order: existing.length,
    })
    revalidatePath("/dashboard/education")
    return { success: true }
  } catch (err) { return { error: dbError(err) } }
}

export async function updateEducationAction(id: string, data: { school: string; degree: string; field?: string; startDate: string; endDate?: string; description?: string }) {
  try {
    await getPortfolioId()
    await db.update(education).set({
      school: data.school.trim(), degree: data.degree.trim(),
      field: data.field?.trim() || undefined, startDate: data.startDate.trim(),
      endDate: data.endDate?.trim() || undefined, description: data.description?.trim() || undefined,
    }).where(eq(education.id, id))
    revalidatePath("/dashboard/education")
    return { success: true }
  } catch (err) { return { error: dbError(err) } }
}

export async function deleteEducationAction(id: string) {
  try {
    await getPortfolioId()
    await db.delete(education).where(eq(education.id, id))
    revalidatePath("/dashboard/education")
    return { success: true }
  } catch (err) { return { error: dbError(err) } }
}

export async function reorderEducationAction(ids: string[]) {
  try {
    await getPortfolioId()
    await Promise.all(ids.map((id, i) => db.update(education).set({ order: i }).where(eq(education.id, id))))
    revalidatePath("/dashboard/education")
    return { success: true }
  } catch (err) { return { error: dbError(err) } }
}
