import type { MetadataRoute } from "next"
import { db } from "@/db"
import { portfolios } from "@/db/schema"
import { eq } from "drizzle-orm"

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? ""

  let portfolioUrls: MetadataRoute.Sitemap = []
  try {
    const publishedPortfolios = await db.query.portfolios.findMany({
      where: eq(portfolios.isPublished, true),
      columns: { username: true, updatedAt: true },
    })

    portfolioUrls = publishedPortfolios.map((p) => ({
      url: `${appUrl}/${p.username}`,
      lastModified: p.updatedAt,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    }))
  } catch {
    // During build/prerender, DB may be unavailable (e.g., Vercel build step).
    // Fallback to static routes only.
  }

  return [
    { url: appUrl, lastModified: new Date(), changeFrequency: "daily", priority: 1 },
    { url: `${appUrl}/login`, changeFrequency: "monthly", priority: 0.3 },
    { url: `${appUrl}/signup`, changeFrequency: "monthly", priority: 0.5 },
    ...portfolioUrls,
  ]
}
