import { auth } from "@/auth"
import { redirect } from "next/navigation"
import { getPortfolioByUserId } from "@/services/portfolio.service"
import { getVisitsLast30Days, getTopCountries } from "@/services/analytics.service"
import { AnalyticsDashboard } from "@/components/dashboard/AnalyticsDashboard"

export default async function AnalyticsPage() {
  const session = await auth()
  if (!session?.user?.id) redirect("/login")

  const portfolio = await getPortfolioByUserId(session.user.id)
  if (!portfolio) redirect("/onboarding")

  const [visits, countries] = await Promise.all([
    getVisitsLast30Days(portfolio.id),
    getTopCountries(portfolio.id),
  ])

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Analytics</h1>
        <p className="text-muted-foreground mt-1">Suivez les visites de votre portfolio</p>
      </div>
      <AnalyticsDashboard visits={visits} countries={countries} />
    </div>
  )
}
