import { SITE_URL } from "@/lib/site"
import type { MetadataRoute } from "next"
import { db } from "@/db"
import { portfolios } from "@/db/schema"
import { eq } from "drizzle-orm"

// Sans cela, le sitemap resterait figé à la date du build.
export const revalidate = 3600

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  let portfolioUrls: MetadataRoute.Sitemap = []
  try {
    const publishedPortfolios = await db.query.portfolios.findMany({
      where: eq(portfolios.isPublished, true),
      columns: { username: true, updatedAt: true },
    })

    portfolioUrls = publishedPortfolios.map((p) => ({
      url: `${SITE_URL}/${p.username}`,
      lastModified: p.updatedAt,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    }))
  } catch {
    // During build/prerender, DB may be unavailable (e.g., Vercel build step).
    // Fallback to static routes only.
  }

  return [
    { url: SITE_URL, lastModified: new Date(), changeFrequency: "daily", priority: 1 },
    { url: `${SITE_URL}/login`, changeFrequency: "monthly", priority: 0.3 },
    { url: `${SITE_URL}/signup`, changeFrequency: "monthly", priority: 0.5 },
    ...portfolioUrls,
  ]
}
