import { auth } from "@/auth"
import { redirect } from "next/navigation"
import { getPortfolioByUserId } from "@/services/portfolio.service"
import { SettingsForm } from "@/components/dashboard/SettingsForm"

export default async function SettingsPage() {
  const session = await auth()
  if (!session?.user?.id) redirect("/login")

  const portfolio = await getPortfolioByUserId(session.user.id)
  if (!portfolio) redirect("/onboarding")

  return <SettingsForm currentUsername={portfolio.username} isPublished={portfolio.isPublished} />
}
