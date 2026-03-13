import { auth } from "@/auth"
import { redirect } from "next/navigation"
import { getDashboardData } from "@/services/portfolio.service"
import { ServicesClient } from "@/components/dashboard/ServicesClient"

export default async function ServicesPage() {
  const session = await auth()
  if (!session?.user?.id) redirect("/login")
  const data = await getDashboardData(session.user.id)
  if (!data) redirect("/onboarding")
  return <ServicesClient initialServices={data.services} />
}
