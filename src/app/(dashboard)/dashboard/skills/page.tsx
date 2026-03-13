import { auth } from "@/auth"
import { redirect } from "next/navigation"
import { getDashboardData } from "@/services/portfolio.service"
import { SkillsClient } from "@/components/dashboard/SkillsClient"

export default async function SkillsPage() {
  const session = await auth()
  if (!session?.user?.id) redirect("/login")

  const data = await getDashboardData(session.user.id)
  if (!data) redirect("/onboarding")

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-white">Compétences</h1>
        <p className="text-white/40 text-sm mt-1">Ajoutez et organisez vos compétences techniques et soft skills</p>
      </div>
      <SkillsClient initialSkills={data.skills} />
    </div>
  )
}
