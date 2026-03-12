import { auth } from "@/auth"
import { redirect } from "next/navigation"
import { getDashboardData } from "@/services/portfolio.service"
import { db } from "@/db"
import { analytics, users } from "@/db/schema"
import { eq, count } from "drizzle-orm"
import Link from "next/link"
import { Eye, FolderKanban, Globe, ExternalLink, ArrowRight, Plus, Palette, BarChart3 } from "lucide-react"

export default async function DashboardPage() {
  const session = await auth()
  if (!session?.user?.id) redirect("/login")

  const [data, dbUser] = await Promise.all([
    getDashboardData(session.user.id),
    db.query.users.findFirst({ where: eq(users.id, session.user.id) }),
  ])

  if (!data) redirect("/onboarding")

  const { portfolio, projects } = data

  const [viewsResult] = await db
    .select({ count: count() })
    .from(analytics)
    .where(eq(analytics.portfolioId, portfolio.id))

  const totalViews = viewsResult?.count ?? 0
  const portfolioUrl = `${process.env.NEXT_PUBLIC_APP_URL}/${portfolio.username}`

  const STATS = [
    { label: "Vues totales", value: totalViews.toLocaleString("fr-FR"), icon: Eye, color: "text-indigo-400", bg: "bg-indigo-500/10" },
    { label: "Projets", value: projects.length.toString(), icon: FolderKanban, color: "text-violet-400", bg: "bg-violet-500/10" },
    { label: "Statut", value: portfolio.isPublished ? "Publié" : "Brouillon", icon: Globe, color: portfolio.isPublished ? "text-emerald-400" : "text-amber-400", bg: portfolio.isPublished ? "bg-emerald-500/10" : "bg-amber-500/10" },
    { label: "URL", value: `/${portfolio.username}`, icon: ExternalLink, color: "text-blue-400", bg: "bg-blue-500/10" },
  ]

  const QUICK_ACTIONS = [
    { href: "/dashboard/projects", label: "Ajouter un projet", icon: Plus, desc: "Enrichissez votre portfolio" },
    { href: "/dashboard/design", label: "Changer de template", icon: Palette, desc: "Personnalisez le design" },
    { href: "/dashboard/analytics", label: "Voir les analytics", icon: BarChart3, desc: "Suivez vos visites" },
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">
            Bonjour, {dbUser?.name?.split(" ")[0]} 👋
          </h1>
          <p className="text-white/40 mt-1 text-sm">Voici l&apos;état de votre portfolio aujourd&apos;hui</p>
        </div>
        <Link href={portfolioUrl} target="_blank"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-white/10 text-white/60 hover:text-white hover:border-white/20 hover:bg-white/5 text-sm transition-all">
          <ExternalLink className="w-3.5 h-3.5" />
          Voir mon portfolio
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {STATS.map((s) => (
          <div key={s.label} className="bg-white/3 border border-white/6 rounded-2xl p-5 hover:bg-white/5 transition-colors">
            <div className={`w-9 h-9 rounded-xl ${s.bg} flex items-center justify-center mb-4`}>
              <s.icon className={`w-4 h-4 ${s.color}`} />
            </div>
            <p className="text-2xl font-bold text-white">{s.value}</p>
            <p className="text-xs text-white/30 mt-1">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Main grid */}
      <div className="grid lg:grid-cols-[1fr_320px] gap-6">
        {/* Recent projects */}
        <div className="bg-white/3 border border-white/6 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-semibold text-white text-sm">Projets récents</h2>
            <Link href="/dashboard/projects"
              className="text-xs text-white/30 hover:text-white/60 transition-colors flex items-center gap-1">
              Voir tout <ArrowRight className="w-3 h-3" />
            </Link>
          </div>

          {projects.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-10 text-center">
              <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center mb-3">
                <FolderKanban className="w-5 h-5 text-white/20" />
              </div>
              <p className="text-white/30 text-sm">Aucun projet pour le moment</p>
              <Link href="/dashboard/projects"
                className="mt-4 inline-flex items-center gap-1.5 text-xs text-indigo-400 hover:text-indigo-300 transition-colors">
                <Plus className="w-3.5 h-3.5" /> Créer un projet
              </Link>
            </div>
          ) : (
            <div className="space-y-2">
              {projects.slice(0, 5).map((p) => (
                <div key={p.id} className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/4 transition-colors group">
                  <div className="w-9 h-9 rounded-xl bg-indigo-500/15 flex items-center justify-center shrink-0 text-sm font-bold text-indigo-400">
                    {p.title[0].toUpperCase()}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-white/80 truncate">{p.title}</p>
                    {p.technologies.length > 0 && (
                      <p className="text-xs text-white/25 truncate">{p.technologies.slice(0, 3).join(" · ")}</p>
                    )}
                  </div>
                  {p.link && (
                    <a href={p.link} target="_blank" rel="noopener noreferrer"
                      className="opacity-0 group-hover:opacity-100 transition-opacity text-white/30 hover:text-white/60">
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Quick actions */}
        <div className="space-y-4">
          <h2 className="font-semibold text-white text-sm px-1">Actions rapides</h2>
          {QUICK_ACTIONS.map((a) => (
            <Link key={a.href} href={a.href}
              className="flex items-center gap-4 p-4 bg-white/3 border border-white/6 rounded-2xl hover:bg-white/6 hover:border-white/10 transition-all group"
            >
              <div className="w-9 h-9 rounded-xl bg-indigo-500/10 flex items-center justify-center shrink-0">
                <a.icon className="w-4 h-4 text-indigo-400" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-white/80">{a.label}</p>
                <p className="text-xs text-white/30">{a.desc}</p>
              </div>
              <ArrowRight className="w-4 h-4 text-white/20 group-hover:text-white/40 group-hover:translate-x-0.5 transition-all shrink-0" />
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
