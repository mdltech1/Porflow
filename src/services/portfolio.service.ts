import { db } from "@/db"
import { portfolios, projects, skills, experiences, users } from "@/db/schema"
import { eq, desc } from "drizzle-orm"
import type { PortfolioData } from "@/db/schema"

export async function getPortfolioByUserId(userId: string) {
  return db.query.portfolios.findFirst({
    where: eq(portfolios.userId, userId),
  })
}

export async function getPortfolioByUsername(username: string) {
  return db.query.portfolios.findFirst({
    where: eq(portfolios.username, username),
  })
}

export async function getFullPortfolioData(username: string): Promise<PortfolioData | null> {
  const portfolio = await db.query.portfolios.findFirst({
    where: eq(portfolios.username, username),
  })
  if (!portfolio) return null

  const [user, projectList, skillList, experienceList] = await Promise.all([
    db.query.users.findFirst({ where: eq(users.id, portfolio.userId) }),
    db.query.projects.findMany({
      where: eq(projects.portfolioId, portfolio.id),
      orderBy: [projects.order],
    }),
    db.query.skills.findMany({
      where: eq(skills.portfolioId, portfolio.id),
      orderBy: [skills.order],
    }),
    db.query.experiences.findMany({
      where: eq(experiences.portfolioId, portfolio.id),
      orderBy: [experiences.order],
    }),
  ])

  if (!user) return null

  return { user, portfolio, projects: projectList, skills: skillList, experiences: experienceList }
}

export async function getDashboardData(userId: string) {
  const portfolio = await db.query.portfolios.findFirst({
    where: eq(portfolios.userId, userId),
  })
  if (!portfolio) return null

  const [projectList, skillList, experienceList] = await Promise.all([
    db.query.projects.findMany({
      where: eq(projects.portfolioId, portfolio.id),
      orderBy: [projects.order],
    }),
    db.query.skills.findMany({
      where: eq(skills.portfolioId, portfolio.id),
      orderBy: [skills.order],
    }),
    db.query.experiences.findMany({
      where: eq(experiences.portfolioId, portfolio.id),
      orderBy: [experiences.order],
    }),
  ])

  return { portfolio, projects: projectList, skills: skillList, experiences: experienceList }
}
