import { auth } from "@/auth"
import { redirect } from "next/navigation"
import { db } from "@/db"
import { users } from "@/db/schema"
import { eq } from "drizzle-orm"
import { PUBLIC_USER_COLUMNS } from "@/services/portfolio.service"
import { ProfileForm } from "@/components/dashboard/ProfileForm"

export default async function ProfilePage() {
  const session = await auth()
  if (!session?.user?.id) redirect("/login")

  const user = await db.query.users.findFirst({ 
    where: eq(users.id, session.user.id),
    columns: PUBLIC_USER_COLUMNS,
  })
  if (!user) redirect("/login")

  return <ProfileForm user={user} />
}
