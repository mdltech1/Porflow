"use server"

import { auth } from "@/auth"
import { db } from "@/db"
import { users } from "@/db/schema"
import { eq } from "drizzle-orm"
import Anthropic from "@anthropic-ai/sdk"

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })

const DAILY_BIO_LIMIT = 15

export async function generateBioAction(input: {
  name: string
  profession: string
  skills?: string[]
}) {
  const session = await auth()
  if (!session?.user?.id) return { error: "Non authentifié" }

  const dbUser = await db.query.users.findFirst({
    where: eq(users.id, session.user.id),
  })

  if (!dbUser || (dbUser.plan !== "pro" && dbUser.plan !== "business" && dbUser.role !== "admin")) {
    return { error: "Fonctionnalité réservée au plan Pro" }
  }

  // Rate limit : 15 générations/jour par utilisateur
  const today = new Date().toISOString().slice(0, 10)
  const usage = dbUser.aiUsage ?? {}
  const sameDayCount = usage.bioDate === today ? (usage.bioCount ?? 0) : 0

  if (sameDayCount >= DAILY_BIO_LIMIT) {
    return { error: `Limite atteinte (${DAILY_BIO_LIMIT}/jour). Réessayez demain.` }
  }

  const skillsList = input.skills?.length
    ? `Compétences : ${input.skills.join(", ")}.`
    : ""

  const response = await client.messages.create({
    model: "claude-haiku-4-5",
    max_tokens: 300,
    messages: [
      {
        role: "user",
        content: `Tu es un expert en personal branding. Rédige une bio professionnelle courte (2-3 phrases, max 300 caractères) pour :
Nom : ${input.name}
Métier : ${input.profession || "professionnel"}
${skillsList}

La bio doit être à la première personne, percutante, et en français. Réponds UNIQUEMENT avec la bio, sans introduction ni explication.`,
      },
    ],
  })

  const bio = response.content[0].type === "text" ? response.content[0].text.trim() : ""
  if (!bio) return { error: "Impossible de générer la bio" }

  // Mettre à jour le compteur
  await db.update(users)
    .set({ aiUsage: { bioDate: today, bioCount: sameDayCount + 1 } })
    .where(eq(users.id, dbUser.id))

  return { bio, remaining: DAILY_BIO_LIMIT - sameDayCount - 1 }
}
