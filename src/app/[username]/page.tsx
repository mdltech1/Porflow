import { notFound } from "next/navigation"
import { headers } from "next/headers"
import type { Metadata } from "next"
import { getFullPortfolioData } from "@/services/portfolio.service"
import { trackVisit } from "@/services/analytics.service"
import { PortfolioTemplate } from "@/components/templates"
import { auth } from "@/auth"
import Link from "next/link"
import { Eye, Settings } from "lucide-react"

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

  const { user, portfolio } = data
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

  return (
    <div className="relative">
      {isOwner && !data.portfolio.isPublished && (
        <div className="sticky top-0 z-50 bg-amber-500/10 border-b border-amber-500/20 backdrop-blur">
          <div className="max-w-6xl mx-auto px-6 py-2.5 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-amber-400 text-sm">
              <Eye className="w-4 h-4 shrink-0" />
              <span className="font-medium">Mode prévisualisation</span>
              <span className="text-amber-400/60 hidden sm:inline">— Portfolio non publié</span>
            </div>
            <Link href="/dashboard/settings"
              className="inline-flex items-center gap-1.5 text-xs text-amber-400 hover:text-amber-300 font-medium transition-colors">
              <Settings className="w-3.5 h-3.5" />
              Publier
            </Link>
          </div>
        </div>
      )}
      <PortfolioTemplate data={data} />
    </div>
  )
}

// ISR — revalidate every 60 seconds
export const revalidate = 60
