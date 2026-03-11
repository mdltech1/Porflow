import { db } from "@/db"
import { analytics } from "@/db/schema"
import { eq, gte, sql, count, desc } from "drizzle-orm"

export async function trackVisit(portfolioId: string, ip?: string, country?: string, userAgent?: string) {
  try {
    await db.insert(analytics).values({ portfolioId, visitorIp: ip, country, userAgent })
  } catch {
    // Fire-and-forget: ignore errors
  }
}

export async function getVisitsLast30Days(portfolioId: string) {
  const thirtyDaysAgo = new Date()
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30)

  const rows = await db
    .select({
      date: sql<string>`DATE(${analytics.visitedAt})`.as("date"),
      visits: count(),
    })
    .from(analytics)
    .where(eq(analytics.portfolioId, portfolioId))
    .groupBy(sql`DATE(${analytics.visitedAt})`)
    .orderBy(sql`DATE(${analytics.visitedAt})`)

  // Fill in missing days with 0
  const result: { date: string; visits: number }[] = []
  for (let i = 29; i >= 0; i--) {
    const d = new Date()
    d.setDate(d.getDate() - i)
    const dateStr = d.toISOString().split("T")[0]
    const found = rows.find((r) => r.date === dateStr)
    result.push({ date: dateStr, visits: found ? Number(found.visits) : 0 })
  }
  return result
}

export async function getTopCountries(portfolioId: string) {
  const rows = await db
    .select({
      country: analytics.country,
      visits: count(),
    })
    .from(analytics)
    .where(eq(analytics.portfolioId, portfolioId))
    .groupBy(analytics.country)
    .orderBy(desc(count()))
    .limit(10)

  return rows.map((r) => ({ country: r.country ?? "Inconnu", visits: Number(r.visits) }))
}

export async function getTotalVisits(portfolioId: string) {
  const [result] = await db
    .select({ count: count() })
    .from(analytics)
    .where(eq(analytics.portfolioId, portfolioId))
  return result?.count ?? 0
}
