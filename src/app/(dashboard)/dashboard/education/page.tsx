import { auth } from "@/auth"
import { redirect } from "next/navigation"
import { getDashboardData } from "@/services/portfolio.service"
import { EducationClient } from "@/components/dashboard/EducationClient"

export default async function EducationPage() {
  const session = await auth()
  if (!session?.user?.id) redirect("/login")
  const data = await getDashboardData(session.user.id)
  if (!data) redirect("/onboarding")
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-white">Formation</h1>
        <p className="text-white/40 text-sm mt-1">Votre parcours académique et vos certifications</p>
      </div>
      <EducationClient initialEducation={data.education} />
    </div>
  )
}
