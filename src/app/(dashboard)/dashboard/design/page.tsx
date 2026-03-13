import { auth } from "@/auth"
import { redirect } from "next/navigation"
import { getDashboardData } from "@/services/portfolio.service"
import { db } from "@/db"
import { users } from "@/db/schema"
import { eq } from "drizzle-orm"
import { DesignClient } from "@/components/dashboard/DesignClient"

export default async function DesignPage() {
  const session = await auth()
  if (!session?.user?.id) redirect("/login")

  const [data, dbUser] = await Promise.all([
    getDashboardData(session.user.id),
    db.query.users.findFirst({ where: eq(users.id, session.user.id) }),
  ])

  if (!data) redirect("/onboarding")

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-white">Design & Template</h1>
        <p className="text-white/40 text-sm mt-1">Personnalisez l&apos;apparence de votre portfolio</p>
      </div>
      <DesignClient
        portfolio={data.portfolio}
        user={dbUser!}
        projects={data.projects}
        skills={data.skills}
        experiences={data.experiences}
        education={data.education}
        services={data.services}
      />
    </div>
  )
}
