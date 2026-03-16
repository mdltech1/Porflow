import { db } from "@/db"
import { contactMessages, portfolios, users } from "@/db/schema"
import { sql } from "drizzle-orm"
import { AdminMessagesClient } from "@/components/admin/AdminMessagesClient"

export default async function AdminMessagesPage() {
  const rows = await db
    .select({
      id: contactMessages.id,
      senderName: contactMessages.senderName,
      senderEmail: contactMessages.senderEmail,
      message: contactMessages.message,
      isRead: contactMessages.isRead,
      createdAt: contactMessages.createdAt,
      portfolioUsername: portfolios.username,
      ownerName: users.name,
      ownerEmail: users.email,
    })
    .from(contactMessages)
    .leftJoin(portfolios, sql`${portfolios.id} = ${contactMessages.portfolioId}`)
    .leftJoin(users, sql`${users.id} = ${portfolios.userId}`)
    .orderBy(sql`${contactMessages.createdAt} DESC`)

  return <AdminMessagesClient messages={rows} />
}
