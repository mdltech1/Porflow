import { db } from "@/db"
import { portfolios, projects, skills, experiences, education, services, users, contactMessages } from "@/db/schema"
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

  const [user, projectList, skillList, experienceList, educationList, serviceList] = await Promise.all([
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
    db.query.education.findMany({
      where: eq(education.portfolioId, portfolio.id),
      orderBy: [education.order],
    }),
    db.query.services.findMany({
      where: eq(services.portfolioId, portfolio.id),
      orderBy: [services.order],
    }),
  ])

  if (!user) return null

  return {
    user,
    portfolio,
    projects: projectList,
    skills: skillList,
    experiences: experienceList,
    education: educationList,
    services: serviceList,
  }
}

export async function getContactMessages(userId: string) {
  const portfolio = await db.query.portfolios.findFirst({
    where: eq(portfolios.userId, userId),
  })
  if (!portfolio) return []

  return db.query.contactMessages.findMany({
    where: eq(contactMessages.portfolioId, portfolio.id),
    orderBy: [desc(contactMessages.createdAt)],
  })
}

export async function getDashboardData(userId: string) {
  const portfolio = await db.query.portfolios.findFirst({
    where: eq(portfolios.userId, userId),
  })
  if (!portfolio) return null

  const [projectList, skillList, experienceList, educationList, serviceList] = await Promise.all([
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
    db.query.education.findMany({
      where: eq(education.portfolioId, portfolio.id),
      orderBy: [education.order],
    }),
    db.query.services.findMany({
      where: eq(services.portfolioId, portfolio.id),
      orderBy: [services.order],
    }),
  ])

  return {
    portfolio,
    projects: projectList,
    skills: skillList,
    experiences: experienceList,
    education: educationList,
    services: serviceList,
  }
}
