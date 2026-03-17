"use server"

import { auth } from "@/auth"
import { db } from "@/db"
import { users, contactMessages } from "@/db/schema"
import { eq } from "drizzle-orm"
import { revalidatePath } from "next/cache"

async function requireAdmin() {
  const session = await auth()
  if (!session?.user?.id) throw new Error("Non authentifié")
  const user = await db.query.users.findFirst({ where: eq(users.id, session.user.id) })
  if (user?.role !== "admin") throw new Error("Accès refusé")
  return session.user.id
}

export async function adminUpdateUserPlan(userId: string, plan: "free" | "pro") {
  await requireAdmin()
  await db.update(users).set({ plan }).where(eq(users.id, userId))
  revalidatePath("/admin/users")
  return { success: true }
}

export async function adminDeleteUser(userId: string) {
  await requireAdmin()
  await db.delete(users).where(eq(users.id, userId))
  revalidatePath("/admin/users")
  return { success: true }
}

export async function adminMarkMessageRead(messageId: string) {
  await requireAdmin()
  await db
    .update(contactMessages)
    .set({ isRead: true })
    .where(eq(contactMessages.id, messageId))
  revalidatePath("/admin/messages")
  revalidatePath("/admin")
  return { success: true }
}

export async function adminMarkAllMessagesRead() {
  await requireAdmin()
  await db.update(contactMessages).set({ isRead: true })
  revalidatePath("/admin/messages")
  revalidatePath("/admin")
  return { success: true }
}
