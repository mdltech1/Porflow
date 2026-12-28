import "server-only"
import { and, eq, max } from "drizzle-orm"
import { revalidatePath } from "next/cache"
import { z } from "zod"
import { db } from "@/db"
import { education, experiences, projects, services, skills } from "@/db/schema"
import {
  AppError, requirePortfolio, toActionError, type ActionResult,
} from "@/lib/action-utils"

/**
 * CRUD commun aux éléments d'un portfolio. Chaque requête est filtrée par `portfolioId`,
 * lui-même déduit de la session : un identifiant appartenant à un autre utilisateur
 * ne correspond donc à aucune ligne.
 */
const TABLES = { projects, skills, experiences, education, services }
type TableName = keyof typeof TABLES

const idSchema = z.string().min(1).max(64)
const MAX_ITEMS = 200
const idsSchema = z.array(idSchema).max(MAX_ITEMS)

// Les cinq tables partagent `id`, `portfolioId` et `order` ; Drizzle ne sait pas
// typer une écriture sur une union de tables, d'où ce type commun.
const tableOf = (name: TableName) => TABLES[name] as typeof services

function parse<T extends z.ZodType>(schema: T, data: unknown): z.output<T> {
  const parsed = schema.safeParse(data)
  if (!parsed.success) throw new AppError(parsed.error.issues[0].message)
  return parsed.data
}

function revalidate(name: TableName, username: string) {
  revalidatePath(`/dashboard/${name}`)
  revalidatePath(`/${username}`)
}

export async function createOwned(name: TableName, schema: z.ZodType, data: unknown): Promise<ActionResult> {
  try {
    const portfolio = await requirePortfolio()
    const values = parse(schema, data) as typeof services.$inferInsert
    const table = tableOf(name)
    const [last] = await db
      .select({ order: max(table.order) })
      .from(table)
      .where(eq(table.portfolioId, portfolio.id))
    const order = (last?.order ?? -1) + 1
    if (order >= MAX_ITEMS) throw new AppError(`Maximum ${MAX_ITEMS} éléments`)

    await db.insert(table).values({ ...values, portfolioId: portfolio.id, order })
    revalidate(name, portfolio.username)
    return { success: true }
  } catch (err) {
    return toActionError(err)
  }
}

export async function updateOwned(
  name: TableName, schema: z.ZodType, id: string, data: unknown
): Promise<ActionResult> {
  try {
    const portfolio = await requirePortfolio()
    const values = parse(schema, data) as Partial<typeof services.$inferInsert>
    const table = tableOf(name)
    const updated = await db
      .update(table)
      .set(values)
      .where(and(eq(table.id, parse(idSchema, id)), eq(table.portfolioId, portfolio.id)))
      .returning({ id: table.id })
    if (updated.length === 0) throw new AppError("Élément introuvable")
    revalidate(name, portfolio.username)
    return { success: true }
  } catch (err) {
    return toActionError(err)
  }
}

export async function deleteOwned(name: TableName, id: string): Promise<ActionResult> {
  try {
    const portfolio = await requirePortfolio()
    const table = tableOf(name)
    const deleted = await db
      .delete(table)
      .where(and(eq(table.id, parse(idSchema, id)), eq(table.portfolioId, portfolio.id)))
      .returning({ id: table.id })
    if (deleted.length === 0) throw new AppError("Élément introuvable")
    revalidate(name, portfolio.username)
    return { success: true }
  } catch (err) {
    return toActionError(err)
  }
}

export async function reorderOwned(name: TableName, ids: string[]): Promise<ActionResult> {
  try {
    const portfolio = await requirePortfolio()
    const orderedIds = parse(idsSchema, ids)
    const table = tableOf(name)
    await db.transaction(async (tx) => {
      for (const [order, id] of orderedIds.entries()) {
        await tx
          .update(table)
          .set({ order })
          .where(and(eq(table.id, id), eq(table.portfolioId, portfolio.id)))
      }
    })
    revalidate(name, portfolio.username)
    return { success: true }
  } catch (err) {
    return toActionError(err)
  }
}
