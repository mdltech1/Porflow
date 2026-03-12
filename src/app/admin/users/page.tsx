import { db } from "@/db"
import { users, portfolios } from "@/db/schema"
import { sql, count } from "drizzle-orm"
import { AdminUsersClient } from "@/components/admin/AdminUsersClient"

export default async function AdminUsersPage() {
  const rows = await db
    .select({
      id: users.id,
      name: users.name,
      email: users.email,
      image: users.image,
      plan: users.plan,
      role: users.role,
      onboardingCompleted: users.onboardingCompleted,
      createdAt: users.createdAt,
      portfolioCount: count(portfolios.id),
    })
    .from(users)
    .leftJoin(portfolios, sql`${portfolios.userId} = ${users.id}`)
    .groupBy(
      users.id, users.name, users.email, users.image,
      users.plan, users.role, users.onboardingCompleted, users.createdAt,
    )
    .orderBy(sql`${users.createdAt} DESC`)

  return <AdminUsersClient users={rows} />
}
