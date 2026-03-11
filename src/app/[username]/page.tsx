import { notFound } from "next/navigation"
import { headers } from "next/headers"
import type { Metadata } from "next"
import { getFullPortfolioData } from "@/services/portfolio.service"
import { trackVisit } from "@/services/analytics.service"
import { PortfolioTemplate } from "@/components/templates"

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

  const data = await getFullPortfolioData(username)

  if (!data || !data.portfolio.isPublished) notFound()

  // Track visit (fire-and-forget)
  const headersList = await headers()
  const ip = headersList.get("x-forwarded-for")?.split(",")[0] ??
             headersList.get("x-real-ip") ?? undefined
  const country = headersList.get("x-vercel-ip-country") ?? undefined
  const userAgent = headersList.get("user-agent") ?? undefined

  void trackVisit(data.portfolio.id, ip, country, userAgent)

  return <PortfolioTemplate data={data} />
}

// ISR — revalidate every 60 seconds
export const revalidate = 60
