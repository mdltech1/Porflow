import { auth } from "@/auth"
import { redirect } from "next/navigation"
import { Sidebar } from "@/components/dashboard/Sidebar"
import { getPortfolioByUserId } from "@/services/portfolio.service"
import { db } from "@/db"
import { users } from "@/db/schema"
import { eq } from "drizzle-orm"
import { ThemeToggle } from "@/components/ThemeToggle"
import { Toaster } from "@/components/ui/sonner"

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const session = await auth()
  if (!session?.user?.id) redirect("/login")

  const [dbUser, portfolio] = await Promise.all([
    db.query.users.findFirst({ where: eq(users.id, session.user.id) }),
    getPortfolioByUserId(session.user.id),
  ])

  // Redirection vers onboarding si pas encore complété (source de vérité = DB)
  if (!dbUser?.onboardingCompleted) {
    redirect("/onboarding")
  }

  return (
    <div className="min-h-screen bg-[#0A0A0F]">
      <Sidebar
        user={{ name: dbUser?.name, email: dbUser?.email, image: dbUser?.image }}
        username={portfolio?.username}
        plan={dbUser?.plan}
      />

      <div className="pl-60">
        {/* Top bar */}
        <header className="sticky top-0 z-20 bg-[#0A0A0F]/90 backdrop-blur border-b border-white/6 px-8 py-3.5 flex items-center justify-end">
          <ThemeToggle />
        </header>

        <main className="p-8 max-w-5xl mx-auto">
          {children}
        </main>
      </div>

      <Toaster richColors position="top-right" />
    </div>
  )
}
