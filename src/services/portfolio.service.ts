import "server-only"
import { cache } from "react"
import { desc, eq } from "drizzle-orm"
import { db } from "@/db"
import {
  portfolios, projects, skills, experiences, education, services, users, contactMessages,
  type PortfolioData,
} from "@/db/schema"
import { safeHttpUrl } from "@/lib/urls"

/**
 * Colonnes d'un compte transmissibles au navigateur. Les templates sont des composants
 * client : tout ce qui leur est passé est sérialisé dans le HTML public.
 */
export const PUBLIC_USER_COLUMNS = {
  id: true, name: true, email: true, image: true, bio: true, profession: true,
} as const

export const getPortfolioByUserId = cache(async (userId: string) =>
  db.query.portfolios.findFirst({ where: eq(portfolios.userId, userId) })
)

async function getPortfolioItems(portfolioId: string) {
  const [projectList, skillList, experienceList, educationList, serviceList] = await Promise.all([
    db.query.projects.findMany({ where: eq(projects.portfolioId, portfolioId), orderBy: [projects.order] }),
    db.query.skills.findMany({ where: eq(skills.portfolioId, portfolioId), orderBy: [skills.order] }),
    db.query.experiences.findMany({ where: eq(experiences.portfolioId, portfolioId), orderBy: [experiences.order] }),
    db.query.education.findMany({ where: eq(education.portfolioId, portfolioId), orderBy: [education.order] }),
    db.query.services.findMany({ where: eq(services.portfolioId, portfolioId), orderBy: [services.order] }),
  ])

  return {
    // Filtré aussi à la lecture : des liens antérieurs à la validation peuvent exister en base.
    projects: projectList.map((p) => ({
      ...p, link: safeHttpUrl(p.link), imageUrl: safeHttpUrl(p.imageUrl),
    })),
    skills: skillList,
    experiences: experienceList,
    education: educationList,
    services: serviceList,
  }
}

/** Mémorisé par requête : generateMetadata et la page partagent le même résultat. */
export const getFullPortfolioData = cache(async (username: string): Promise<PortfolioData | null> => {
  const portfolio = await db.query.portfolios.findFirst({ where: eq(portfolios.username, username) })
  if (!portfolio) return null

  const [user, items] = await Promise.all([
    db.query.users.findFirst({ where: eq(users.id, portfolio.userId), columns: PUBLIC_USER_COLUMNS }),
    getPortfolioItems(portfolio.id),
  ])
  if (!user) return null

  return { user: { ...user, image: safeHttpUrl(user.image) }, portfolio, ...items }
})

export async function getContactMessages(userId: string) {
  const portfolio = await getPortfolioByUserId(userId)
  if (!portfolio) return []

  return db.query.contactMessages.findMany({
    where: eq(contactMessages.portfolioId, portfolio.id),
    orderBy: [desc(contactMessages.createdAt)],
    limit: 200,
  })
}

/** Portfolio complet de l'utilisateur connecté, publié ou non. */
export async function getDashboardData(userId: string): Promise<PortfolioData | null> {
  const [portfolio, user] = await Promise.all([
    getPortfolioByUserId(userId),
    db.query.users.findFirst({ where: eq(users.id, userId), columns: PUBLIC_USER_COLUMNS }),
  ])
  if (!portfolio || !user) return null
  return { user, portfolio, ...(await getPortfolioItems(portfolio.id)) }
}
