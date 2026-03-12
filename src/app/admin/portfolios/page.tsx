import { db } from "@/db"
import { portfolios, users, analytics } from "@/db/schema"
import { sql, count } from "drizzle-orm"
import { AdminPortfoliosClient } from "@/components/admin/AdminPortfoliosClient"

export default async function AdminPortfoliosPage() {
  const rows = await db
    .select({
      id: portfolios.id,
      username: portfolios.username,
      template: portfolios.template,
      isPublished: portfolios.isPublished,
      createdAt: portfolios.createdAt,
      userName: users.name,
      userEmail: users.email,
      viewCount: count(analytics.id),
    })
    .from(portfolios)
    .leftJoin(users, sql`${users.id} = ${portfolios.userId}`)
    .leftJoin(analytics, sql`${analytics.portfolioId} = ${portfolios.id}`)
    .groupBy(
      portfolios.id, portfolios.username, portfolios.template,
      portfolios.isPublished, portfolios.createdAt,
      users.name, users.email,
    )
    .orderBy(sql`${portfolios.createdAt} DESC`)

  return <AdminPortfoliosClient portfolios={rows} />
}
