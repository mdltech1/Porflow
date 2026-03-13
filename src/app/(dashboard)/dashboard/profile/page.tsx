import { auth } from "@/auth"
import { redirect } from "next/navigation"
import { db } from "@/db"
import { users } from "@/db/schema"
import { eq } from "drizzle-orm"
import { ProfileForm } from "@/components/dashboard/ProfileForm"

export default async function ProfilePage() {
  const session = await auth()
  if (!session?.user?.id) redirect("/login")

  const user = await db.query.users.findFirst({ where: eq(users.id, session.user.id) })
  if (!user) redirect("/login")

  return (
    <div className="space-y-8 max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold text-white">Mon profil</h1>
        <p className="text-white/40 text-sm mt-1">Ces informations apparaissent sur votre portfolio public</p>
      </div>
      <ProfileForm user={user} />
    </div>
  )
}
