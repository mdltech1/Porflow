"use server"

import { db } from "@/db"
import { users, passwordResets } from "@/db/schema"
import { eq } from "drizzle-orm"
import { sendEmail } from "@/lib/email"
import bcrypt from "bcryptjs"
import { z } from "zod"

const emailSchema = z.email()
const passwordSchema = z.string().min(8, "Le mot de passe doit faire au moins 8 caractères")

export async function requestPasswordResetAction(email: string) {
  const parsed = emailSchema.safeParse(email)
  if (!parsed.success) {
    return { error: "Adresse email invalide" }
  }

  const user = await db.query.users.findFirst({
    where: eq(users.email, parsed.data),
  })

  // Always return success — don't reveal if the email exists
  if (!user || !user.passwordHash) {
    return { success: true }
  }

  // Delete any existing token for this user
  await db.delete(passwordResets).where(eq(passwordResets.userId, user.id))

  // Generate secure random token
  const tokenBytes = crypto.getRandomValues(new Uint8Array(32))
  const token = Array.from(tokenBytes).map((b) => b.toString(16).padStart(2, "0")).join("")

  const expiresAt = new Date(Date.now() + 60 * 60 * 1000) // 1 hour

  await db.insert(passwordResets).values({
    userId: user.id,
    token,
    expiresAt,
  })

  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000"
  const resetUrl = `${appUrl}/reset-password?token=${token}`

  await sendEmail({
    to: parsed.data,
    subject: "Réinitialisation de votre mot de passe Portflow",
    html: `
      <div style="font-family: sans-serif; max-width: 560px; margin: 0 auto; background: #0F0F13; color: #fff; border-radius: 16px; padding: 40px;">
        <div style="text-align: center; margin-bottom: 32px;">
          <div style="display: inline-flex; align-items: center; gap: 10px; background: #4F46E5; border-radius: 12px; padding: 10px 16px;">
            <span style="font-size: 18px; font-weight: bold; color: white;">⚡ Portflow</span>
          </div>
        </div>
        <h1 style="font-size: 22px; font-weight: bold; color: white; margin-bottom: 12px;">
          Réinitialisation du mot de passe
        </h1>
        <p style="color: rgba(255,255,255,0.6); font-size: 15px; line-height: 1.6; margin-bottom: 28px;">
          Vous avez demandé à réinitialiser votre mot de passe. Cliquez sur le bouton ci-dessous pour continuer.
          Ce lien expire dans <strong style="color: white;">1 heure</strong>.
        </p>
        <a href="${resetUrl}"
          style="display: block; text-align: center; background: #4F46E5; color: white; text-decoration: none;
                 font-weight: 600; font-size: 15px; padding: 14px 24px; border-radius: 12px; margin-bottom: 24px;">
          Réinitialiser mon mot de passe
        </a>
        <p style="color: rgba(255,255,255,0.3); font-size: 13px; text-align: center;">
          Si vous n'avez pas fait cette demande, ignorez cet email. Votre mot de passe ne sera pas modifié.
        </p>
        <hr style="border: none; border-top: 1px solid rgba(255,255,255,0.08); margin: 24px 0;" />
        <p style="color: rgba(255,255,255,0.2); font-size: 12px; text-align: center;">
          © ${new Date().getFullYear()} Portflow · <a href="${appUrl}" style="color: rgba(255,255,255,0.3);">${appUrl}</a>
        </p>
      </div>
    `,
  })

  return { success: true }
}

export async function resetPasswordAction(token: string, newPassword: string) {
  const parsed = passwordSchema.safeParse(newPassword)
  if (!parsed.success) {
    return { error: parsed.error.issues[0].message }
  }

  const resetRecord = await db.query.passwordResets.findFirst({
    where: eq(passwordResets.token, token),
  })

  if (!resetRecord) {
    return { error: "Lien invalide ou déjà utilisé" }
  }

  if (new Date() > resetRecord.expiresAt) {
    await db.delete(passwordResets).where(eq(passwordResets.token, token))
    return { error: "Ce lien a expiré. Faites une nouvelle demande." }
  }

  const passwordHash = await bcrypt.hash(parsed.data, 12)

  await db.update(users)
    .set({ passwordHash })
    .where(eq(users.id, resetRecord.userId))

  await db.delete(passwordResets).where(eq(passwordResets.token, token))

  return { success: true }
}
