import { notFound } from "next/navigation"
import { headers } from "next/headers"
import type { Metadata } from "next"
import { getFullPortfolioData } from "@/services/portfolio.service"
import { trackVisit } from "@/services/analytics.service"
import { PortfolioTemplate } from "@/components/templates"
import { auth } from "@/auth"
import Link from "next/link"
import { Eye, Settings, LayoutDashboard, Pencil } from "lucide-react"

const RESERVED = new Set([
  "dashboard", "login", "signup", "admin", "api",
  "onboarding", "_next", "favicon.ico", "sitemap.xml", "robots.txt",
])

interface Props {
  params: Promise<{ username: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { username } = await params
  if (RESERVED.has(username)) return {}

  const data = await getFullPortfolioData(username)
  if (!data || !data.portfolio.isPublished) return {}

  const { user } = data
  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? ""

  return {
    title: `${user.name} — ${user.profession ?? "Portfolio"}`,
    description: user.bio ?? `Portfolio de ${user.name}`,
    openGraph: {
      title: `${user.name} — ${user.profession ?? "Portfolio"}`,
      description: user.bio ?? `Portfolio de ${user.name}`,
      url: `${appUrl}/${username}`,
      images: [{ url: `${appUrl}/api/og?username=${username}`, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${user.name} — ${user.profession ?? "Portfolio"}`,
    },
    robots: { index: true, follow: true },
  }
}

export default async function PublicPortfolioPage({ params }: Props) {
  const { username } = await params

  if (RESERVED.has(username)) notFound()

  const [data, session] = await Promise.all([
    getFullPortfolioData(username),
    auth(),
  ])

  if (!data) notFound()

  const isOwner = session?.user?.id === data.portfolio.userId
  if (!data.portfolio.isPublished && !isOwner) notFound()

  // Track visit uniquement si publié et pas le propriétaire
  if (data.portfolio.isPublished && !isOwner) {
    const headersList = await headers()
    const ip = headersList.get("x-forwarded-for")?.split(",")[0] ??
               headersList.get("x-real-ip") ?? undefined
    const country = headersList.get("x-vercel-ip-country") ?? undefined
    const userAgent = headersList.get("user-agent") ?? undefined
    void trackVisit(data.portfolio.id, ip, country, userAgent)
  }

  const showBranding = data.user.plan !== "pro"

  return (
    <div className="relative">
      {showBranding && (
        <Link
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="fixed bottom-5 right-5 z-50 flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold bg-black/75 backdrop-blur-md border border-white/10 text-white/60 hover:text-white hover:border-white/25 transition-all shadow-lg"
        >
          <span className="text-white/40">Créé avec</span>
          <span className="flex items-center gap-1.5">
            <svg width="18" height="18" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="32" height="32" rx="8" fill="url(#pg)"/>
              <path d="M18.5 6L11 18h6.5L13.5 26L22 14h-6.5L18.5 6Z" fill="white"/>
              <defs>
                <linearGradient id="pg" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#7C3AED"/>
                  <stop offset="1" stopColor="#4F46E5"/>
                </linearGradient>
              </defs>
            </svg>
            <span className="text-white font-bold tracking-tight">Portflow</span>
          </span>
        </Link>
      )}
      {isOwner && (
        <div className={`sticky top-0 z-50 border-b backdrop-blur ${data.portfolio.isPublished ? "bg-black/60 border-white/10" : "bg-amber-500/10 border-amber-500/20"}`}>
          <div className="max-w-6xl mx-auto px-6 py-2.5 flex items-center justify-between gap-4">
            {data.portfolio.isPublished ? (
              <div className="flex items-center gap-1.5 text-white/50 text-xs">
                <Eye className="w-3.5 h-3.5" />
                Vue publique
              </div>
            ) : (
              <div className="flex items-center gap-2 text-amber-400 text-sm">
                <Eye className="w-4 h-4 shrink-0" />
                <span className="font-medium">Mode prévisualisation</span>
                <span className="text-amber-400/60 hidden sm:inline">— Portfolio non publié</span>
              </div>
            )}
            <div className="flex items-center gap-3">
              <Link href="/dashboard/design"
                className="inline-flex items-center gap-1.5 text-xs text-white/40 hover:text-white/80 font-medium transition-colors">
                <Pencil className="w-3.5 h-3.5" />
                Modifier
              </Link>
              <Link href="/dashboard"
                className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white font-medium transition-colors">
                <LayoutDashboard className="w-3.5 h-3.5" />
                Dashboard
              </Link>
              {!data.portfolio.isPublished && (
                <Link href="/dashboard/settings"
                  className="inline-flex items-center gap-1.5 text-xs text-amber-400 hover:text-amber-300 font-medium transition-colors">
                  <Settings className="w-3.5 h-3.5" />
                  Publier
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
      <PortfolioTemplate data={data} />
    </div>
  )
}

// ISR — revalidate every 60 seconds
export const revalidate = 60
