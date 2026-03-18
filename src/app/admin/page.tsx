import { db } from "@/db"
import { users, portfolios, analytics, contactMessages } from "@/db/schema"
import { sql, count, gte } from "drizzle-orm"
import { subDays } from "date-fns"
import { AdminOverview } from "@/components/admin/AdminOverview"

export default async function AdminPage() {
  const now = new Date()

  const [
    totalUsers,
    totalPortfolios,
    publishedPortfolios,
    newUsersWeek,
    totalViews,
    viewsToday,
    recentSignups,
    dailyViews,
    planDistribution,
    totalMessages,
    unreadMessages,
    mrrHistory,
  ] = await Promise.all([
    db.select({ count: count() }).from(users).then(r => r[0].count),
    db.select({ count: count() }).from(portfolios).then(r => r[0].count),
    db.select({ count: count() }).from(portfolios)
      .where(sql`${portfolios.isPublished} = true`).then(r => r[0].count),
    db.select({ count: count() }).from(users)
      .where(gte(users.createdAt, subDays(now, 7))).then(r => r[0].count),
    db.select({ count: count() }).from(analytics).then(r => r[0].count),
    db.select({ count: count() }).from(analytics)
      .where(gte(analytics.visitedAt, subDays(now, 1))).then(r => r[0].count),
    db.select({
      id: users.id,
      name: users.name,
      email: users.email,
      plan: users.plan,
      createdAt: users.createdAt,
    }).from(users).orderBy(sql`${users.createdAt} DESC`).limit(10),
    db.select({
      date: sql<string>`DATE(${analytics.visitedAt})`.as("date"),
      visits: count(),
    }).from(analytics)
      .where(gte(analytics.visitedAt, subDays(now, 14)))
      .groupBy(sql`DATE(${analytics.visitedAt})`)
      .orderBy(sql`DATE(${analytics.visitedAt})`),
    db.select({ plan: users.plan, count: count() })
      .from(users)
      .groupBy(users.plan),
    db.select({ count: count() }).from(contactMessages).then(r => r[0].count),
    db.select({ count: count() }).from(contactMessages)
      .where(sql`${contactMessages.isRead} = false`).then(r => r[0].count),
    db.select({
      month: sql<string>`TO_CHAR(DATE_TRUNC('month', ${users.createdAt}), 'YYYY-MM')`.as("month"),
      proCount: sql<number>`COUNT(*) FILTER (WHERE ${users.plan} = 'pro')`.as("pro_count"),
    })
      .from(users)
      .where(gte(users.createdAt, subDays(now, 365)))
      .groupBy(sql`DATE_TRUNC('month', ${users.createdAt})`)
      .orderBy(sql`DATE_TRUNC('month', ${users.createdAt})`),
  ])

  const proCount = planDistribution.find(p => p.plan === "pro")?.count ?? 0
  const mrr = proCount * 5900

  const mrrData = mrrHistory.map(r => ({
    month: r.month,
    MRR: Number(r.proCount) * 5900,
  }))

  return (
    <AdminOverview
      stats={{
        totalUsers, totalPortfolios, publishedPortfolios,
        newUsersWeek, totalViews, viewsToday,
        mrr, proCount, totalMessages, unreadMessages,
      }}
      recentSignups={recentSignups}
      dailyViews={dailyViews}
      planDistribution={planDistribution}
      mrrHistory={mrrData}
    />
  )
}
