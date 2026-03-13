import { auth } from "@/auth"
import { redirect } from "next/navigation"
import { getDashboardData } from "@/services/portfolio.service"
import { SkillsClient } from "@/components/dashboard/SkillsClient"

export default async function SkillsPage() {
  const session = await auth()
  if (!session?.user?.id) redirect("/login")

  const data = await getDashboardData(session.user.id)
  if (!data) redirect("/onboarding")

  return <SkillsClient initialSkills={data.skills} />
}
