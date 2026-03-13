import { auth } from "@/auth"
import { redirect } from "next/navigation"
import { getDashboardData } from "@/services/portfolio.service"
import { ServicesClient } from "@/components/dashboard/ServicesClient"

export default async function ServicesPage() {
  const session = await auth()
  if (!session?.user?.id) redirect("/login")
  const data = await getDashboardData(session.user.id)
  if (!data) redirect("/onboarding")
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-white">Services</h1>
        <p className="text-white/40 text-sm mt-1">Les prestations que vous proposez à vos clients</p>
      </div>
      <ServicesClient initialServices={data.services} />
    </div>
  )
}
