"use server"

import { eq } from "drizzle-orm"
import { revalidatePath } from "next/cache"
import { signOut } from "@/auth"
import { db } from "@/db"
import { portfolios, users } from "@/db/schema"
import {
  AppError, isUniqueViolation, requirePortfolio, requireUserId, toActionError, type ActionResult,
} from "@/lib/action-utils"
import { usernameSchema } from "@/lib/validations/profile"

export async function updateUsernameAction(username: string): Promise<ActionResult> {
  try {
    const parsed = usernameSchema.safeParse(username)
    if (!parsed.success) return { error: parsed.error.issues[0].message }

    const portfolio = await requirePortfolio()
    // L'index unique tranche ; un SELECT préalable laisserait passer deux requêtes simultanées.
    await db
      .update(portfolios)
      .set({ username: parsed.data, updatedAt: new Date() })
      .where(eq(portfolios.id, portfolio.id))

    revalidatePath("/dashboard", "layout")
    return { success: true }
  } catch (err) {
    if (isUniqueViolation(err)) return { error: "Ce nom d'utilisateur est déjà pris" }
    return toActionError(err)
  }
}

/** Suppression définitive ; les données liées partent par `ON DELETE CASCADE`. */
export async function deleteAccountAction(confirmation: string): Promise<ActionResult> {
  try {
    const userId = await requireUserId()
    const { username } = await requirePortfolio()
    if (confirmation !== username) throw new AppError("La confirmation ne correspond pas")
    await db.delete(users).where(eq(users.id, userId))
  } catch (err) {
    return toActionError(err)
  }
  await signOut({ redirect: false })
  return { success: true }
}
