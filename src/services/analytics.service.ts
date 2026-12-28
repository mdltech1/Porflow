import "server-only"
import { db } from "@/db"
import { analytics } from "@/db/schema"
import { and, eq, gte, sql, count, desc } from "drizzle-orm"
import { fingerprint } from "@/lib/request"

const BOT_PATTERNS = /bot|crawler|spider|crawling|googlebot|bingbot|slurp|duckduckbot|yandex|baidu|teoma|ia_archiver|facebookexternalhit|twitterbot|linkedinbot|whatsapp|curl|wget|python|axios|node-fetch|headless|phantom|selenium/i

function isBot(userAgent?: string): boolean {
  if (!userAgent) return false
  return BOT_PATTERNS.test(userAgent)
}

export async function trackVisit(portfolioId: string, ip?: string, country?: string, userAgent?: string) {
  try {
    // Ignorer les bots
    if (isBot(userAgent)) return

    // L'adresse IP n'est jamais stockée : seule son empreinte sert à dédupliquer.
    const visitorIp = ip ? fingerprint(ip) : undefined

    // Déduplication : même IP → pas de 2ème visite dans les 30 dernières minutes
    if (visitorIp) {
      const thirtyMinutesAgo = new Date(Date.now() - 30 * 60 * 1000)
      const recent = await db
        .select({ count: count() })
        .from(analytics)
        .where(
          and(
            eq(analytics.portfolioId, portfolioId),
            eq(analytics.visitorIp, visitorIp),
            gte(analytics.visitedAt, thirtyMinutesAgo)
          )
        )
      if ((recent[0]?.count ?? 0) > 0) return
    }

    await db.insert(analytics).values({
      portfolioId, visitorIp, country, userAgent: userAgent?.slice(0, 300), visitedAt: new Date(),
    })
  } catch (err) {
    // Une statistique perdue ne doit jamais empêcher l'affichage du portfolio.
    console.error("[analytics]", err)
  }
}

export async function getVisitsLast30Days(portfolioId: string) {
  const since = new Date()
  since.setUTCHours(0, 0, 0, 0)
  since.setUTCDate(since.getUTCDate() - 29)

  const rows = await db
    .select({
      date: sql<string>`DATE(${analytics.visitedAt})`.as("date"),
      visits: count(),
    })
    .from(analytics)
    .where(and(eq(analytics.portfolioId, portfolioId), gte(analytics.visitedAt, since)))
    .groupBy(sql`DATE(${analytics.visitedAt})`)
    .orderBy(sql`DATE(${analytics.visitedAt})`)

  // Fill in missing days with 0
  const visitsByDate = new Map(rows.map((r) => [r.date, r.visits]))
  const result: { date: string; visits: number }[] = []
  for (let i = 29; i >= 0; i--) {
    const d = new Date()
    d.setUTCDate(d.getUTCDate() - i)
    const dateStr = d.toISOString().split("T")[0]
    result.push({ date: dateStr, visits: visitsByDate.get(dateStr) ?? 0 })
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
