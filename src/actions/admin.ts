"use server"

import { eq } from "drizzle-orm"
import { revalidatePath } from "next/cache"
import { z } from "zod"
import { auth } from "@/auth"
import { db } from "@/db"
import { users, contactMessages } from "@/db/schema"
import { AppError, toActionError, type ActionResult } from "@/lib/action-utils"

const idSchema = z.string().min(1).max(64)

async function requireAdmin(): Promise<string> {
  // Le rôle de la session est relu en base à chaque appel (voir le callback jwt).
  const session = await auth()
  if (session?.user?.role !== "admin") throw new AppError("Accès refusé")
  return session.user.id
}

async function adminAction(paths: string[], run: (adminId: string) => Promise<unknown>): Promise<ActionResult> {
  try {
    await run(await requireAdmin())
    paths.forEach((path) => revalidatePath(path))
    return { success: true }
  } catch (err) {
    return toActionError(err)
  }
}

export async function adminDeleteUser(userId: string) {
  return adminAction(["/admin/users", "/admin"], (adminId) => {
    if (userId === adminId) throw new AppError("Vous ne pouvez pas supprimer votre propre compte ici")
    return db.delete(users).where(eq(users.id, idSchema.parse(userId)))
  })
}

export async function adminMarkMessageRead(messageId: string) {
  return adminAction(["/admin/messages", "/admin"], () =>
    db.update(contactMessages).set({ isRead: true }).where(eq(contactMessages.id, idSchema.parse(messageId)))
  )
}

export async function adminMarkAllMessagesRead() {
  return adminAction(["/admin/messages", "/admin"], () =>
    db.update(contactMessages).set({ isRead: true }).where(eq(contactMessages.isRead, false))
  )
}
