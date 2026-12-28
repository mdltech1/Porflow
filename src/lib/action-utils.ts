import "server-only"
import { eq } from "drizzle-orm"
import { auth } from "@/auth"
import { db } from "@/db"
import { portfolios } from "@/db/schema"

/** Erreur dont le message est destiné à l'utilisateur. */
export class AppError extends Error {}

export type ActionResult = { success: true; error?: undefined } | { success?: undefined; error: string }

export function isUniqueViolation(err: unknown): boolean {
  const cause = err instanceof Error && err.cause ? err.cause : err
  return (cause as { code?: string } | null)?.code === "23505"
}

/** Journalise le détail côté serveur ; ne renvoie au client qu'un message maîtrisé. */
export function toActionError(err: unknown): { error: string } {
  if (err instanceof AppError) return { error: err.message }
  console.error("[action]", err)
  return { error: "Une erreur inattendue est survenue. Veuillez réessayer." }
}

export async function requireUserId(): Promise<string> {
  const session = await auth()
  if (!session?.user?.id) throw new AppError("Non authentifié")
  return session.user.id
}

/** Portfolio de l'utilisateur connecté : la base de toute vérification de propriété. */
export async function requirePortfolio() {
  const userId = await requireUserId()
  const portfolio = await db.query.portfolios.findFirst({
    where: eq(portfolios.userId, userId),
    columns: { id: true, username: true },
  })
  if (!portfolio) throw new AppError("Portfolio introuvable. Complétez d'abord l'onboarding.")
  return portfolio
}
