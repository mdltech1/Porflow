import "server-only"
import { lt, sql } from "drizzle-orm"
import { db } from "@/db"
import { rateLimits } from "@/db/schema"
import { fingerprint } from "@/lib/request"

const MINUTE = 60_000
const HOUR = 60 * MINUTE

export const LIMITS = {
  loginAccount: { max: 8, windowMs: 15 * MINUTE },
  loginIp: { max: 40, windowMs: 15 * MINUTE },
  signupIp: { max: 10, windowMs: HOUR },
  resetEmail: { max: 3, windowMs: HOUR },
  resetIp: { max: 10, windowMs: HOUR },
  contactIp: { max: 5, windowMs: 10 * MINUTE },
  contactPortfolio: { max: 60, windowMs: HOUR },
  usernameCheck: { max: 60, windowMs: MINUTE },
} as const

/**
 * Fenêtre fixe, stockée dans PostgreSQL : le compteur est partagé entre toutes les
 * instances serverless, et l'upsert est atomique.
 * Retourne `true` si la requête est autorisée.
 */
export async function consumeRateLimit(
  name: keyof typeof LIMITS,
  identifier: string
): Promise<boolean> {
  const { max, windowMs } = LIMITS[name]
  const now = new Date()
  const resetAt = new Date(now.getTime() + windowMs)
  const expired = sql`${rateLimits.resetAt} <= ${now.toISOString()}::timestamptz`

  const [row] = await db
    .insert(rateLimits)
    .values({ key: `${name}:${fingerprint(identifier)}`, count: 1, resetAt })
    .onConflictDoUpdate({
      target: rateLimits.key,
      set: {
        count: sql`CASE WHEN ${expired} THEN 1 ELSE ${rateLimits.count} + 1 END`,
        resetAt: sql`CASE WHEN ${expired} THEN excluded.reset_at ELSE ${rateLimits.resetAt} END`,
      },
    })
    .returning({ count: rateLimits.count })

  // Purge occasionnelle des fenêtres expirées.
  if (Math.random() < 0.01) await db.delete(rateLimits).where(lt(rateLimits.resetAt, now))

  return row.count <= max
}
