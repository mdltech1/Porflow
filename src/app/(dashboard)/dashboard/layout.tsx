import { auth } from "@/auth"
import { redirect } from "next/navigation"
import { Sidebar } from "@/components/dashboard/Sidebar"
import { getPortfolioByUserId } from "@/services/portfolio.service"
import { db } from "@/db"
import { users, contactMessages } from "@/db/schema"
import { eq, count, and } from "drizzle-orm"
import Link from "next/link"
import { ExternalLink } from "lucide-react"
import { Toaster } from "@/components/ui/sonner"

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const session = await auth()
  if (!session?.user?.id) redirect("/login")

  const [dbUser, portfolio] = await Promise.all([
    db.query.users.findFirst({ where: eq(users.id, session.user.id) }),
    getPortfolioByUserId(session.user.id),
  ])

  // Redirection vers onboarding si pas encore complété (les admins sont exemptés)
  if (!dbUser?.onboardingCompleted && dbUser?.role !== "admin") {
    redirect("/onboarding")
  }

  const unreadCount = portfolio
    ? (await db.select({ count: count() }).from(contactMessages)
        .where(and(eq(contactMessages.portfolioId, portfolio.id), eq(contactMessages.isRead, false)))
      )[0]?.count ?? 0
    : 0

  return (
    <div className="min-h-screen bg-[#0A0A0F]">
      <Sidebar
        user={{ name: dbUser?.name, email: dbUser?.email, image: dbUser?.image }}
        username={portfolio?.username}
        plan={dbUser?.plan}
        role={dbUser?.role}
        unreadCount={unreadCount}
      />

      <div className="md:pl-60">
        {/* Top bar */}
        <header className="sticky top-0 z-20 bg-[#0A0A0F]/90 backdrop-blur border-b border-white/6 px-4 md:px-8 h-14 flex items-center justify-end">
          {/* Espace pour le bouton hamburger sur mobile */}
          <div className="flex-1 md:hidden" />
          {portfolio?.username && (
            <Link href={`/${portfolio.username}`} target="_blank"
              className="inline-flex items-center gap-2 text-xs text-white/40 hover:text-white/70 transition-colors font-medium">
              <ExternalLink className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Voir mon portfolio</span>
              <span className="sm:hidden">Portfolio</span>
            </Link>
          )}
        </header>

        <main className="p-4 sm:p-6 md:p-8 max-w-5xl mx-auto">
          {children}
        </main>
      </div>

      <Toaster richColors position="top-right" />
    </div>
  )
}
