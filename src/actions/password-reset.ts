"use server"

import { SITE_URL } from "@/lib/site"
import { createHash, randomBytes } from "node:crypto"
import bcrypt from "bcryptjs"
import { and, eq, gt, sql } from "drizzle-orm"
import { after } from "next/server"
import { db } from "@/db"
import { users, passwordResets } from "@/db/schema"
import { AppError, toActionError, type ActionResult } from "@/lib/action-utils"
import { sendEmail } from "@/lib/email"
import { passwordResetEmail } from "@/lib/email-templates"
import { consumeRateLimit } from "@/lib/rate-limit"
import { getClientIp } from "@/lib/request"
import { emailSchema, passwordSchema } from "@/lib/validations/auth"

const TOKEN_TTL_MS = 60 * 60 * 1000

/** Seule l'empreinte est stockée : une fuite de la base ne donne aucun lien utilisable. */
const hashToken = (token: string) => createHash("sha256").update(token).digest("hex")

async function issueResetEmail(email: string) {
  try {
    const user = await db.query.users.findFirst({
      where: eq(sql`lower(${users.email})`, email),
      columns: { id: true, email: true, passwordHash: true },
    })
    if (!user?.email || !user.passwordHash) return

    const token = randomBytes(32).toString("hex")
    await db.transaction(async (tx) => {
      await tx.delete(passwordResets).where(eq(passwordResets.userId, user.id))
      await tx.insert(passwordResets).values({
        userId: user.id,
        token: hashToken(token),
        expiresAt: new Date(Date.now() + TOKEN_TTL_MS),
      })
    })

    await sendEmail({
      to: user.email,
      subject: "Réinitialisation de votre mot de passe Portflow",
      html: passwordResetEmail({ appUrl: SITE_URL, resetUrl: `${SITE_URL}/reset-password?token=${token}` }),
    })
  } catch (err) {
    console.error("[password-reset]", err)
  }
}

export async function requestPasswordResetAction(email: string): Promise<ActionResult> {
  try {
    const parsed = emailSchema.safeParse(email)
    if (!parsed.success) return { error: "Adresse email invalide" }

    const ip = (await getClientIp()) ?? "unknown"
    if (!(await consumeRateLimit("resetIp", ip))) {
      throw new AppError("Trop de demandes. Réessayez plus tard.")
    }
    // Tout le reste se passe après la réponse : ni le contenu ni la durée
    // ne révèlent si l'adresse correspond à un compte.
    if (await consumeRateLimit("resetEmail", parsed.data)) {
      after(() => issueResetEmail(parsed.data))
    }
    return { success: true }
  } catch (err) {
    return toActionError(err)
  }
}

export async function resetPasswordAction(token: string, newPassword: string): Promise<ActionResult> {
  try {
    const parsed = passwordSchema.safeParse(newPassword)
    if (!parsed.success) return { error: parsed.error.issues[0].message }
    if (typeof token !== "string" || !/^[0-9a-f]{64}$/.test(token)) throw new AppError("Lien invalide ou expiré")

    const passwordHash = await bcrypt.hash(parsed.data, 12)

    await db.transaction(async (tx) => {
      // DELETE … RETURNING garantit l'usage unique, même avec deux requêtes simultanées.
      const [reset] = await tx
        .delete(passwordResets)
        .where(and(eq(passwordResets.token, hashToken(token)), gt(passwordResets.expiresAt, new Date())))
        .returning({ userId: passwordResets.userId })
      if (!reset) throw new AppError("Lien invalide ou expiré. Faites une nouvelle demande.")

      await tx
        .update(users)
        .set({ passwordHash, sessionVersion: sql`${users.sessionVersion} + 1` })
        .where(eq(users.id, reset.userId))
    })
    return { success: true }
  } catch (err) {
    return toActionError(err)
  }
}
