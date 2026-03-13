"use server"

import { auth } from "@/auth"
import { db } from "@/db"
import { services, portfolios } from "@/db/schema"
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

export async function createServiceAction(data: { title: string; description?: string; price?: string }) {
  try {
    const portfolioId = await getPortfolioId()
    const existing = await db.query.services.findMany({ where: eq(services.portfolioId, portfolioId) })
    await db.insert(services).values({
      portfolioId, title: data.title.trim(),
      description: data.description?.trim() || undefined,
      price: data.price?.trim() || undefined,
      order: existing.length,
    })
    revalidatePath("/dashboard/services")
    return { success: true }
  } catch (err) { return { error: dbError(err) } }
}

export async function updateServiceAction(id: string, data: { title: string; description?: string; price?: string }) {
  try {
    await getPortfolioId()
    await db.update(services).set({
      title: data.title.trim(),
      description: data.description?.trim() || undefined,
      price: data.price?.trim() || undefined,
    }).where(eq(services.id, id))
    revalidatePath("/dashboard/services")
    return { success: true }
  } catch (err) { return { error: dbError(err) } }
}

export async function deleteServiceAction(id: string) {
  try {
    await getPortfolioId()
    await db.delete(services).where(eq(services.id, id))
    revalidatePath("/dashboard/services")
    return { success: true }
  } catch (err) { return { error: dbError(err) } }
}

export async function reorderServicesAction(ids: string[]) {
  try {
    await getPortfolioId()
    await Promise.all(ids.map((id, i) => db.update(services).set({ order: i }).where(eq(services.id, id))))
    revalidatePath("/dashboard/services")
    return { success: true }
  } catch (err) { return { error: dbError(err) } }
}
