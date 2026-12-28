import { SessionProvider } from "next-auth/react"
import { redirect } from "next/navigation"
import { auth } from "@/auth"
import { getPortfolioByUserId } from "@/services/portfolio.service"

export default async function OnboardingLayout({ children }: { children: React.ReactNode }) {
  const session = await auth()
  if (!session) redirect("/login")
  if (session.user.onboardingCompleted && (await getPortfolioByUserId(session.user.id))) redirect("/dashboard")
  return <SessionProvider session={session}>{children}</SessionProvider>
}
