import { auth } from "@/auth"
import { redirect } from "next/navigation"
import { getPortfolioByUserId } from "@/services/portfolio.service"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { SettingsForm } from "@/components/dashboard/SettingsForm"

export default async function SettingsPage() {
  const session = await auth()
  if (!session?.user?.id) redirect("/login")

  const portfolio = await getPortfolioByUserId(session.user.id)
  if (!portfolio) redirect("/onboarding")

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Paramètres</h1>
        <p className="text-muted-foreground mt-1">Gérez votre compte et votre portfolio</p>
      </div>

      <SettingsForm
        currentUsername={portfolio.username}
        isPublished={portfolio.isPublished}
      />
    </div>
  )
}
