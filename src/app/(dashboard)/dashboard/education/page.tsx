import { auth } from "@/auth"
import { redirect } from "next/navigation"
import { getDashboardData } from "@/services/portfolio.service"
import { EducationClient } from "@/components/dashboard/EducationClient"

export default async function EducationPage() {
  const session = await auth()
  if (!session?.user?.id) redirect("/login")
  const data = await getDashboardData(session.user.id)
  if (!data) redirect("/onboarding")
  return <EducationClient initialEducation={data.education} />
}
