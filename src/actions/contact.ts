"use server"

import { SITE_URL } from "@/lib/site"
import { and, eq } from "drizzle-orm"
import { revalidatePath } from "next/cache"
import { after } from "next/server"
import { z } from "zod"
import { db } from "@/db"
import { contactMessages, portfolios, users } from "@/db/schema"
import {
  AppError, requirePortfolio, toActionError, type ActionResult,
} from "@/lib/action-utils"
import { sendEmail } from "@/lib/email"
import { contactMessageEmail } from "@/lib/email-templates"
import { consumeRateLimit } from "@/lib/rate-limit"
import { getClientIp } from "@/lib/request"
import { emailSchema } from "@/lib/validations/auth"

const idSchema = z.string().min(1).max(64)

const sendSchema = z.object({
  name: z.string().trim().min(1, "Nom requis").max(100).regex(/^[^\r\n]*$/, "Nom invalide"),
  email: emailSchema,
  message: z.string().trim().min(10, "Message trop court (10 caractères minimum)").max(2000),
  /** Champ piège, invisible pour un humain. */
  website: z.string().optional(),
})

export async function sendContactMessageAction(
  portfolioId: string,
  formData: z.input<typeof sendSchema>
): Promise<ActionResult> {
  try {
    const parsed = sendSchema.safeParse(formData)
    if (!parsed.success) return { error: parsed.error.issues[0].message }
    if (parsed.data.website) return { success: true }

    const id = idSchema.parse(portfolioId)
    const ip = (await getClientIp()) ?? "unknown"
    if (!(await consumeRateLimit("contactIp", ip))) {
      throw new AppError("Trop de messages envoyés. Réessayez dans quelques minutes.")
    }

    const [portfolio] = await db
      .select({ username: portfolios.username, ownerEmail: users.email })
      .from(portfolios)
      .innerJoin(users, eq(users.id, portfolios.userId))
      .where(and(eq(portfolios.id, id), eq(portfolios.isPublished, true)))
      .limit(1)
    if (!portfolio) throw new AppError("Portfolio introuvable")
    if (!(await consumeRateLimit("contactPortfolio", id))) {
      throw new AppError("Ce portfolio reçoit trop de messages. Réessayez plus tard.")
    }

    const { name, email, message } = parsed.data
    await db.insert(contactMessages).values({
      portfolioId: id, senderName: name, senderEmail: email, message,
    })

    // Le message est enregistré : la notification part après la réponse au visiteur.
    const { ownerEmail, username } = portfolio
    if (ownerEmail) {
      after(() => sendEmail({
        to: ownerEmail,
        replyTo: email,
        subject: `Nouveau message de ${name} via votre portfolio`,
        html: contactMessageEmail({ name, email, message, username, appUrl: SITE_URL }),
      }))
    }
    return { success: true }
  } catch (err) {
    return toActionError(err)
  }
}

export async function markMessageReadAction(messageId: string): Promise<ActionResult> {
  try {
    const portfolio = await requirePortfolio()
    await db
      .update(contactMessages)
      .set({ isRead: true })
      .where(and(eq(contactMessages.id, idSchema.parse(messageId)), eq(contactMessages.portfolioId, portfolio.id)))
    revalidatePath("/dashboard", "layout")
    return { success: true }
  } catch (err) {
    return toActionError(err)
  }
}

export async function deleteMessageAction(messageId: string): Promise<ActionResult> {
  try {
    const portfolio = await requirePortfolio()
    await db
      .delete(contactMessages)
      .where(and(eq(contactMessages.id, idSchema.parse(messageId)), eq(contactMessages.portfolioId, portfolio.id)))
    revalidatePath("/dashboard", "layout")
    return { success: true }
  } catch (err) {
    return toActionError(err)
  }
}
