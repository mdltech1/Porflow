"use server"

import { z } from "zod"
import { db } from "@/db"
import { contactMessages, portfolios, users } from "@/db/schema"
import { eq } from "drizzle-orm"
import { auth } from "@/auth"
import { revalidatePath } from "next/cache"
import { Resend } from "resend"

const resend = new Resend(process.env.RESEND_API_KEY)

const sendSchema = z.object({
  name: z.string().min(1).max(100),
  email: z.email(),
  message: z.string().min(10).max(2000),
})

export async function sendContactMessageAction(
  portfolioId: string,
  formData: { name: string; email: string; message: string }
) {
  const parsed = sendSchema.safeParse(formData)
  if (!parsed.success) {
    return { error: parsed.error.issues[0].message }
  }

  // 1. Toujours sauvegarder en DB
  try {
    await db.insert(contactMessages).values({
      portfolioId,
      senderName: parsed.data.name,
      senderEmail: parsed.data.email,
      message: parsed.data.message,
    })
  } catch {
    return { error: "Une erreur est survenue. Veuillez réessayer." }
  }

  // 2. Récupérer l'email du propriétaire du portfolio pour notifier
  if (process.env.RESEND_API_KEY) {
    try {
      const portfolio = await db
        .select({ userId: portfolios.userId, username: portfolios.username })
        .from(portfolios)
        .where(eq(portfolios.id, portfolioId))
        .limit(1)

      if (portfolio[0]) {
        const owner = await db
          .select({ email: users.email, name: users.name })
          .from(users)
          .where(eq(users.id, portfolio[0].userId))
          .limit(1)

        if (owner[0]?.email) {
          await resend.emails.send({
            from: process.env.RESEND_FROM_EMAIL ?? "Portflow <noreply@portflow.dev>",
            to: owner[0].email,
            replyTo: parsed.data.email,
            subject: `Nouveau message de ${parsed.data.name} via votre portfolio`,
            html: `
              <div style="font-family: Inter, sans-serif; max-width: 560px; margin: 0 auto; background: #fff; border: 1px solid #e5e7eb; border-radius: 12px; overflow: hidden;">
                <div style="background: #4F46E5; padding: 24px 32px;">
                  <p style="color: white; font-size: 12px; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; margin: 0 0 4px;">Portflow</p>
                  <h1 style="color: white; font-size: 20px; font-weight: 700; margin: 0;">Nouveau message reçu</h1>
                </div>
                <div style="padding: 32px;">
                  <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px;">
                    <tr>
                      <td style="padding: 10px 0; border-bottom: 1px solid #f3f4f6; color: #6b7280; font-size: 13px; width: 90px;">De</td>
                      <td style="padding: 10px 0; border-bottom: 1px solid #f3f4f6; color: #111827; font-size: 13px; font-weight: 600;">${parsed.data.name}</td>
                    </tr>
                    <tr>
                      <td style="padding: 10px 0; border-bottom: 1px solid #f3f4f6; color: #6b7280; font-size: 13px;">Email</td>
                      <td style="padding: 10px 0; border-bottom: 1px solid #f3f4f6; font-size: 13px;">
                        <a href="mailto:${parsed.data.email}" style="color: #4F46E5;">${parsed.data.email}</a>
                      </td>
                    </tr>
                    <tr>
                      <td style="padding: 10px 0; border-bottom: 1px solid #f3f4f6; color: #6b7280; font-size: 13px;">Portfolio</td>
                      <td style="padding: 10px 0; border-bottom: 1px solid #f3f4f6; color: #111827; font-size: 13px;">${portfolio[0].username}</td>
                    </tr>
                  </table>
                  <div style="background: #f9fafb; border-radius: 8px; padding: 20px; margin-bottom: 24px;">
                    <p style="color: #6b7280; font-size: 11px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; margin: 0 0 10px;">Message</p>
                    <p style="color: #111827; font-size: 14px; line-height: 1.7; margin: 0; white-space: pre-wrap;">${parsed.data.message}</p>
                  </div>
                  <a href="${process.env.NEXTAUTH_URL ?? "https://portflow.dev"}/dashboard/messages"
                    style="display: inline-block; background: #4F46E5; color: white; text-decoration: none; padding: 12px 24px; border-radius: 8px; font-size: 13px; font-weight: 600;">
                    Voir dans le dashboard →
                  </a>
                </div>
                <div style="padding: 16px 32px; background: #f9fafb; border-top: 1px solid #f3f4f6;">
                  <p style="color: #9ca3af; font-size: 11px; margin: 0;">Vous pouvez répondre directement à cet email pour contacter ${parsed.data.name}.</p>
                </div>
              </div>
            `,
          })
        }
      }
    } catch {
      // L'email a échoué mais le message est sauvegardé en DB — pas une erreur fatale
    }
  }

  return { success: true }
}

export async function markMessageReadAction(messageId: string) {
  const session = await auth()
  if (!session?.user?.id) return { error: "Non autorisé" }

  await db
    .update(contactMessages)
    .set({ isRead: true })
    .where(eq(contactMessages.id, messageId))

  revalidatePath("/dashboard/messages")
  return { success: true }
}

export async function deleteMessageAction(messageId: string) {
  const session = await auth()
  if (!session?.user?.id) return { error: "Non autorisé" }

  await db.delete(contactMessages).where(eq(contactMessages.id, messageId))
  revalidatePath("/dashboard/messages")
  return { success: true }
}
