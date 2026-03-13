import { auth } from "@/auth"
import { redirect } from "next/navigation"
import { getDashboardData } from "@/services/portfolio.service"
import { ExperiencesClient } from "@/components/dashboard/ExperiencesClient"

export default async function ExperiencesPage() {
  const session = await auth()
  if (!session?.user?.id) redirect("/login")

  const data = await getDashboardData(session.user.id)
  if (!data) redirect("/onboarding")

  return <ExperiencesClient initialExperiences={data.experiences} />
}
