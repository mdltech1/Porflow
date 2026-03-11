import { auth } from "@/auth"
import { redirect } from "next/navigation"
import { getDashboardData } from "@/services/portfolio.service"
import { db } from "@/db"
import { analytics, users } from "@/db/schema"
import { eq, count, gte } from "drizzle-orm"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Eye, FolderKanban, Globe, ExternalLink, Clock } from "lucide-react"
import Link from "next/link"

export default async function DashboardPage() {
  const session = await auth()
  if (!session?.user?.id) redirect("/login")

  const [data, dbUser] = await Promise.all([
    getDashboardData(session.user.id),
    db.query.users.findFirst({ where: eq(users.id, session.user.id) }),
  ])

  if (!data) redirect("/onboarding")

  const { portfolio, projects } = data

  // Total views
  const [viewsResult] = await db
    .select({ count: count() })
    .from(analytics)
    .where(eq(analytics.portfolioId, portfolio.id))

  const totalViews = viewsResult?.count ?? 0

  // Views last 30 days
  const thirtyDaysAgo = new Date()
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30)
  const [recentViewsResult] = await db
    .select({ count: count() })
    .from(analytics)
    .where(eq(analytics.portfolioId, portfolio.id))

  const recentViews = recentViewsResult?.count ?? 0

  const portfolioUrl = `${process.env.NEXT_PUBLIC_APP_URL}/${portfolio.username}`

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Bonjour, {dbUser?.name?.split(" ")[0]} 👋
          </h1>
          <p className="text-muted-foreground mt-1">Voici un aperçu de votre portfolio</p>
        </div>
        <div className="flex items-center gap-3">
          <Badge variant={portfolio.isPublished ? "default" : "secondary"} className="px-3 py-1">
            {portfolio.isPublished ? "Publié" : "Non publié"}
          </Badge>
          <Button asChild size="sm" variant="outline">
            <Link href={portfolioUrl} target="_blank">
              <ExternalLink className="w-4 h-4 mr-2" />
              Voir mon portfolio
            </Link>
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Eye className="w-4 h-4" />
              Vues totales
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{totalViews.toLocaleString("fr-FR")}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Clock className="w-4 h-4" />
              Vues (30 jours)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{recentViews.toLocaleString("fr-FR")}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <FolderKanban className="w-4 h-4" />
              Projets
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{projects.length}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Globe className="w-4 h-4" />
              URL publique
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm font-mono text-indigo-600 truncate">
              /{portfolio.username}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Quick actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Actions rapides</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <Button asChild variant="outline" className="w-full justify-start">
              <Link href="/dashboard/projects">
                <FolderKanban className="w-4 h-4 mr-2" />
                Ajouter un projet
              </Link>
            </Button>
            <Button asChild variant="outline" className="w-full justify-start">
              <Link href="/dashboard/design">
                <Eye className="w-4 h-4 mr-2" />
                Changer de template
              </Link>
            </Button>
            <Button asChild variant="outline" className="w-full justify-start">
              <Link href="/dashboard/profile">
                <Globe className="w-4 h-4 mr-2" />
                Modifier mon profil
              </Link>
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Projets récents</CardTitle>
          </CardHeader>
          <CardContent>
            {projects.length === 0 ? (
              <p className="text-sm text-muted-foreground">
                Aucun projet. <Link href="/dashboard/projects" className="text-indigo-600 hover:underline">Ajouter un projet</Link>
              </p>
            ) : (
              <ul className="space-y-2">
                {projects.slice(0, 4).map((p) => (
                  <li key={p.id} className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded bg-indigo-100 dark:bg-indigo-900 flex items-center justify-center shrink-0">
                      <FolderKanban className="w-4 h-4 text-indigo-600" />
                    </div>
                    <span className="text-sm truncate">{p.title}</span>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
