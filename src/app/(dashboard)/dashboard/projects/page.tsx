import { auth } from "@/auth"
import { redirect } from "next/navigation"
import { getDashboardData } from "@/services/portfolio.service"
import { ProjectsClient } from "@/components/dashboard/ProjectsClient"

export default async function ProjectsPage() {
  const session = await auth()
  if (!session?.user?.id) redirect("/login")

  const data = await getDashboardData(session.user.id)
  if (!data) redirect("/onboarding")

  return <ProjectsClient initialProjects={data.projects} />
}
