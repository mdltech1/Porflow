import { auth } from "@/auth"
import { redirect } from "next/navigation"
import { getDashboardData } from "@/services/portfolio.service"
import { ProjectsClient } from "@/components/dashboard/ProjectsClient"

export default async function ProjectsPage() {
  const session = await auth()
  if (!session?.user?.id) redirect("/login")

  const data = await getDashboardData(session.user.id)
  if (!data) redirect("/onboarding")

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Mes projets</h1>
        <p className="text-muted-foreground mt-1">
          Ajoutez, modifiez et réordonnez vos projets par glisser-déposer
        </p>
      </div>
      <ProjectsClient initialProjects={data.projects} />
    </div>
  )
}
