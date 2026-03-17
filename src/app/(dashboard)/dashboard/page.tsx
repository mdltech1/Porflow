import { auth } from "@/auth"
import { redirect } from "next/navigation"
import { getDashboardData } from "@/services/portfolio.service"
import { db } from "@/db"
import { analytics, users } from "@/db/schema"
import { eq, count } from "drizzle-orm"
import Link from "next/link"
import {
  Eye, FolderKanban, ExternalLink, ArrowRight, Plus,
  Palette, BarChart3, Sparkles, Briefcase, GraduationCap,
  Package, CheckCircle2, Circle, ChevronRight, User, FileDown, Lock,
} from "lucide-react"

export default async function DashboardPage() {
  const session = await auth()
  if (!session?.user?.id) redirect("/login")

  const [data, dbUser] = await Promise.all([
    getDashboardData(session.user.id),
    db.query.users.findFirst({ where: eq(users.id, session.user.id) }),
  ])

  if (!data) redirect("/onboarding")

  const { portfolio, projects, skills, experiences, education, services } = data

  const [viewsResult] = await db
    .select({ count: count() })
    .from(analytics)
    .where(eq(analytics.portfolioId, portfolio.id))

  const totalViews = viewsResult?.count ?? 0
  const portfolioUrl = `/${portfolio.username}`
  const firstName = dbUser?.name?.split(" ")[0] ?? "là"

  // Completion checklist
  const CHECKLIST = [
    {
      id: "profile",
      label: "Compléter le profil",
      desc: "Nom, profession et bio",
      href: "/dashboard/profile",
      done: !!(dbUser?.name && dbUser?.profession && dbUser?.bio),
    },
    {
      id: "photo",
      label: "Ajouter une photo",
      desc: "Photo de profil ou avatar",
      href: "/dashboard/profile",
      done: !!dbUser?.image,
    },
    {
      id: "project",
      label: "Créer un premier projet",
      desc: "Montrez votre travail",
      href: "/dashboard/projects",
      done: projects.length > 0,
    },
    {
      id: "skill",
      label: "Ajouter des compétences",
      desc: "Vos technologies et savoir-faire",
      href: "/dashboard/skills",
      done: skills.length > 0,
    },
    {
      id: "experience",
      label: "Renseigner une expérience",
      desc: "Votre parcours professionnel",
      href: "/dashboard/experiences",
      done: experiences.length > 0,
    },
    {
      id: "publish",
      label: "Publier le portfolio",
      desc: "Rendez-le visible au monde",
      href: "/dashboard/settings",
      done: portfolio.isPublished,
    },
  ]

  const completedCount = CHECKLIST.filter((c) => c.done).length
  const completionPct = Math.round((completedCount / CHECKLIST.length) * 100)
  const isComplete = completedCount === CHECKLIST.length

  const CONTENT_STATS = [
    { label: "Projets", value: projects.length, icon: FolderKanban, href: "/dashboard/projects", color: "text-violet-400", bg: "bg-violet-500/10" },
    { label: "Compétences", value: skills.length, icon: Sparkles, href: "/dashboard/skills", color: "text-indigo-400", bg: "bg-indigo-500/10" },
    { label: "Expériences", value: experiences.length, icon: Briefcase, href: "/dashboard/experiences", color: "text-blue-400", bg: "bg-blue-500/10" },
    { label: "Formations", value: education.length, icon: GraduationCap, href: "/dashboard/education", color: "text-teal-400", bg: "bg-teal-500/10" },
    { label: "Services", value: services.length, icon: Package, href: "/dashboard/services", color: "text-pink-400", bg: "bg-pink-500/10" },
    { label: "Vues totales", value: totalViews, icon: Eye, href: "/dashboard/analytics", color: "text-emerald-400", bg: "bg-emerald-500/10" },
  ]

  const isPro = dbUser?.plan === "pro"

  const QUICK_ACTIONS = [
    { href: "/dashboard/projects", label: "Nouveau projet", icon: Plus, desc: "Enrichissez votre portfolio", pro: false },
    { href: "/dashboard/design", label: "Personnaliser le design", icon: Palette, desc: "Templates, couleurs, mise en page", pro: false },
    { href: "/dashboard/analytics", label: "Voir les analytics", icon: BarChart3, desc: "Suivez vos visites", pro: false },
    { href: isPro ? "/api/cv" : "/dashboard/billing", label: "Exporter en PDF", icon: FileDown, desc: isPro ? "Télécharger votre CV au format PDF" : "Fonctionnalité Pro — Passer à Pro", pro: !isPro },
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-4">
        <div className="flex-1">
          <h1 className="text-xl sm:text-2xl font-bold text-white">
            Bonjour, {firstName} 👋
          </h1>
          <p className="text-white/40 mt-1 text-sm">
            {isComplete
              ? "Votre portfolio est complet et en ligne ✨"
              : `${completedCount}/${CHECKLIST.length} étapes complétées — continuez à enrichir votre profil`}
          </p>
        </div>
        <div className="flex items-center gap-2 sm:gap-3">
          <span className={`text-xs font-semibold px-2.5 sm:px-3 py-1.5 rounded-full ${portfolio.isPublished ? "bg-emerald-500/10 text-emerald-400" : "bg-amber-500/10 text-amber-400"}`}>
            {portfolio.isPublished ? "● Publié" : "○ Brouillon"}
          </span>
          {isPro ? (
            // eslint-disable-next-line @next/next/no-html-link-for-pages
            <a href="/api/cv"
              className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 rounded-xl border border-white/10 text-white/60 hover:text-white hover:border-white/20 hover:bg-white/5 text-xs sm:text-sm transition-all">
              <FileDown className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Exporter CV</span>
            </a>
          ) : (
            <Link href="/dashboard/billing"
              className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 rounded-xl border border-white/10 text-white/30 hover:text-indigo-400 hover:border-indigo-500/30 hover:bg-indigo-500/5 text-xs sm:text-sm transition-all group">
              <Lock className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Exporter CV</span>
              <span className="hidden sm:inline text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-indigo-500/15 text-indigo-400">Pro</span>
            </Link>
          )}
          <Link href={portfolioUrl} target="_blank"
            className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 rounded-xl border border-white/10 text-white/60 hover:text-white hover:border-white/20 hover:bg-white/5 text-xs sm:text-sm transition-all">
            <ExternalLink className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Voir mon portfolio</span>
            <span className="sm:hidden">Voir</span>
          </Link>
        </div>
      </div>

      {/* Content stats */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {CONTENT_STATS.map((s) => (
          <Link key={s.label} href={s.href}
            className="group bg-white/3 border border-white/6 rounded-2xl p-4 hover:bg-white/5 hover:border-white/10 transition-all text-center">
            <div className={`w-8 h-8 rounded-xl ${s.bg} flex items-center justify-center mb-3 mx-auto group-hover:scale-110 transition-transform`}>
              <s.icon className={`w-4 h-4 ${s.color}`} />
            </div>
            <p className="text-xl font-bold text-white">{s.value.toLocaleString("fr-FR")}</p>
            <p className="text-[11px] text-white/30 mt-0.5">{s.label}</p>
          </Link>
        ))}
      </div>

      {/* Main grid */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-6">
        {/* Left: completion tracker + recent projects */}
        <div className="space-y-6">
          {/* Completion tracker */}
          {!isComplete && (
            <div className="bg-white/3 border border-white/6 rounded-2xl p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="font-semibold text-white text-sm">Compléter votre portfolio</h2>
                  <p className="text-xs text-white/30 mt-0.5">{completedCount} sur {CHECKLIST.length} étapes</p>
                </div>
                <span className="text-sm font-bold text-indigo-400">{completionPct}%</span>
              </div>

              {/* Progress bar */}
              <div className="h-1.5 bg-white/5 rounded-full overflow-hidden mb-5">
                <div
                  className="h-full rounded-full bg-linear-to-r from-indigo-500 to-violet-500 transition-all duration-500"
                  style={{ width: `${completionPct}%` }}
                />
              </div>

              <div className="space-y-1">
                {CHECKLIST.map((item) => (
                  <Link key={item.id} href={item.href}
                    className={`flex items-center gap-3 p-3 rounded-xl transition-all group ${item.done ? "opacity-50" : "hover:bg-white/4"}`}>
                    {item.done ? (
                      <CheckCircle2 className="w-4.5 h-4.5 text-emerald-400 shrink-0" />
                    ) : (
                      <Circle className="w-4.5 h-4.5 text-white/20 shrink-0" />
                    )}
                    <div className="flex-1 min-w-0">
                      <p className={`text-sm font-medium ${item.done ? "line-through text-white/30" : "text-white/70"}`}>
                        {item.label}
                      </p>
                      {!item.done && <p className="text-xs text-white/25">{item.desc}</p>}
                    </div>
                    {!item.done && (
                      <ChevronRight className="w-4 h-4 text-white/20 group-hover:text-white/40 group-hover:translate-x-0.5 transition-all shrink-0" />
                    )}
                  </Link>
                ))}
              </div>
            </div>
          )}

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
        </div>

        {/* Right: quick actions + profile snapshot */}
        <div className="space-y-4">
          {/* Profile snapshot */}
          <div className="bg-white/3 border border-white/6 rounded-2xl p-5">
            <div className="flex items-center gap-3 mb-4">
              {dbUser?.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={dbUser.image} alt="" className="w-10 h-10 rounded-full object-cover" />
              ) : (
                <div className="w-10 h-10 rounded-full bg-indigo-500/20 flex items-center justify-center">
                  <User className="w-5 h-5 text-indigo-400" />
                </div>
              )}
              <div className="min-w-0">
                <p className="text-sm font-semibold text-white/80 truncate">{dbUser?.name ?? "—"}</p>
                <p className="text-xs text-white/30 truncate">{dbUser?.profession ?? "Profession non renseignée"}</p>
              </div>
            </div>
            <Link href="/dashboard/profile"
              className="flex items-center justify-center gap-2 w-full py-2 rounded-xl border border-white/8 text-xs text-white/40 hover:text-white/70 hover:border-white/15 hover:bg-white/4 transition-all">
              <User className="w-3.5 h-3.5" />
              Modifier le profil
            </Link>
          </div>

          {/* Quick actions */}
          <h2 className="font-semibold text-white text-sm px-1">Actions rapides</h2>
          {QUICK_ACTIONS.map((a) => {
            const cls = "flex items-center gap-4 p-4 bg-white/3 border border-white/6 rounded-2xl hover:bg-white/6 hover:border-white/10 transition-all group"
            const inner = (
              <>
                <div className="w-9 h-9 rounded-xl bg-indigo-500/10 flex items-center justify-center shrink-0">
                  <a.icon className="w-4 h-4 text-indigo-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-medium text-white/80">{a.label}</p>
                    {a.pro && <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-indigo-500/15 text-indigo-400">Pro</span>}
                  </div>
                  <p className="text-xs text-white/30">{a.desc}</p>
                </div>
                <ArrowRight className="w-4 h-4 text-white/20 group-hover:text-white/40 group-hover:translate-x-0.5 transition-all shrink-0" />
              </>
            )
            return a.href.startsWith("/api/")
              // eslint-disable-next-line @next/next/no-html-link-for-pages
              ? <a key={a.href} href={a.href} className={cls}>{inner}</a>
              : <Link key={a.href} href={a.href} className={cls + (a.pro ? " opacity-70" : "")}>{inner}</Link>
          })}
        </div>
      </div>
    </div>
  )
}
