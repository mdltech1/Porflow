import { renderToBuffer } from "@react-pdf/renderer"
import { auth } from "@/auth"
import { db } from "@/db"
import { portfolios, projects, skills, experiences, education, users } from "@/db/schema"
import { eq } from "drizzle-orm"
import { CVDocument } from "@/lib/cv-pdf"
import React from "react"

export const runtime = "nodejs"

export async function GET() {
  const session = await auth()
  if (!session?.user?.id) {
    return new Response("Unauthorized", { status: 401 })
  }

  const userId = session.user.id

  const dbUser = await db.query.users.findFirst({ where: eq(users.id, userId) })
  if (dbUser?.plan !== "pro") {
    return new Response("Réservé aux abonnés Pro", { status: 403 })
  }

  const portfolio = await db.query.portfolios.findFirst({
    where: eq(portfolios.userId, userId),
  })
  if (!portfolio) {
    return new Response("Portfolio not found", { status: 404 })
  }

  const [user, projectList, skillList, experienceList, educationList] = await Promise.all([
    db.query.users.findFirst({ where: eq(users.id, userId) }),
    db.query.projects.findMany({ where: eq(projects.portfolioId, portfolio.id), orderBy: [projects.order] }),
    db.query.skills.findMany({ where: eq(skills.portfolioId, portfolio.id), orderBy: [skills.order] }),
    db.query.experiences.findMany({ where: eq(experiences.portfolioId, portfolio.id), orderBy: [experiences.order] }),
    db.query.education.findMany({ where: eq(education.portfolioId, portfolio.id), orderBy: [education.order] }),
  ])

  if (!user) return new Response("User not found", { status: 404 })

  const data = {
    user,
    portfolio,
    projects: projectList,
    skills: skillList,
    experiences: experienceList,
    education: educationList,
    services: [],
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const buffer: Buffer = await renderToBuffer(React.createElement(CVDocument, { data }) as any)

  const filename = `cv-${user.name?.toLowerCase().replace(/\s+/g, "-") ?? "portfolio"}.pdf`

  return new Response(buffer as unknown as BodyInit, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${filename}"`,
    },
  })
}
