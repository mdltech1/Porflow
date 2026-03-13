"use server"

import { z } from "zod"
import { db } from "@/db"
import { contactMessages } from "@/db/schema"
import { eq } from "drizzle-orm"
import { auth } from "@/auth"
import { revalidatePath } from "next/cache"

const sendSchema = z.object({
  name: z.string().min(1).max(100),
  email: z.string().email(),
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

  try {
    await db.insert(contactMessages).values({
      portfolioId,
      senderName: parsed.data.name,
      senderEmail: parsed.data.email,
      message: parsed.data.message,
    })
    return { success: true }
  } catch {
    return { error: "Une erreur est survenue. Veuillez réessayer." }
  }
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
