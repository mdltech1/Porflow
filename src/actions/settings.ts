"use server"

import { auth } from "@/auth"
import { db } from "@/db"
import { portfolios } from "@/db/schema"
import { eq } from "drizzle-orm"
import { revalidatePath } from "next/cache"
import { usernameSchema } from "@/lib/validations/profile"

function dbError(err: unknown): string {
  if (err instanceof Error) {
    if (err.message.includes("connect") || err.message.includes("ECONNREFUSED"))
      return "Impossible de contacter la base de données."
    if (err.message.includes("unique") || err.message.includes("duplicate"))
      return "Ce nom d'utilisateur est déjà pris."
    return err.message
  }
  return "Une erreur inattendue est survenue."
}

export async function updateUsernameAction(username: string) {
  try {
    const session = await auth()
    if (!session?.user?.id) return { error: "Non authentifié" }

    const parsed = usernameSchema.safeParse({ username })
    if (!parsed.success) return { error: parsed.error.issues[0].message }

    const existing = await db.query.portfolios.findFirst({
      where: eq(portfolios.username, username),
    })
    if (existing) return { error: "Ce nom d'utilisateur est déjà pris" }

    const portfolio = await db.query.portfolios.findFirst({
      where: eq(portfolios.userId, session.user.id),
    })
    if (!portfolio) return { error: "Portfolio introuvable" }

    await db.update(portfolios)
      .set({ username, updatedAt: new Date() })
      .where(eq(portfolios.id, portfolio.id))

    revalidatePath("/dashboard/settings")
    return { success: true }
  } catch (err) {
    return { error: dbError(err) }
  }
}
