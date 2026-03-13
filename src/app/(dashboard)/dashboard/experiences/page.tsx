import { auth } from "@/auth"
import { redirect } from "next/navigation"
import { getDashboardData } from "@/services/portfolio.service"
import { ExperiencesClient } from "@/components/dashboard/ExperiencesClient"

export default async function ExperiencesPage() {
  const session = await auth()
  if (!session?.user?.id) redirect("/login")

  const data = await getDashboardData(session.user.id)
  if (!data) redirect("/onboarding")

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-white">Expériences</h1>
        <p className="text-white/40 text-sm mt-1">Votre parcours professionnel, présenté chronologiquement</p>
      </div>
      <ExperiencesClient initialExperiences={data.experiences} />
    </div>
  )
}
