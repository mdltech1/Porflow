"use server"

import bcrypt from "bcryptjs"
import { eq, sql } from "drizzle-orm"
import { AuthError, CredentialsSignin } from "next-auth"
import { signIn } from "@/auth"
import { db } from "@/db"
import { users } from "@/db/schema"
import { isUniqueViolation, toActionError } from "@/lib/action-utils"
import { consumeRateLimit } from "@/lib/rate-limit"
import { getClientIp } from "@/lib/request"
import { signupSchema, type SignupInput } from "@/lib/validations/auth"

const EMAIL_TAKEN = { error: "Un compte existe déjà avec cet email" }

async function signInWithPassword(email: string, password: string, redirectTo: string) {
  try {
    await signIn("credentials", { email, password, redirectTo })
  } catch (error) {
    // signIn signale une réussite par une redirection, qu'il faut laisser remonter.
    if (!(error instanceof AuthError)) throw error
    if (error instanceof CredentialsSignin) {
      return {
        error: error.code === "rate_limited"
          ? "Trop de tentatives. Réessayez dans 15 minutes."
          : "Email ou mot de passe incorrect",
      }
    }
    console.error("[auth]", error)
    return { error: "Connexion impossible pour le moment. Veuillez réessayer." }
  }
}

export async function loginAction(email: string, password: string) {
  return signInWithPassword(email, password, "/dashboard")
}

export async function signupAction(formData: SignupInput) {
  const parsed = signupSchema.safeParse(formData)
  if (!parsed.success) return { error: parsed.error.issues[0].message }
  const { name, email, password } = parsed.data

  try {
    const ip = (await getClientIp()) ?? "unknown"
    if (!(await consumeRateLimit("signupIp", ip))) {
      return { error: "Trop d'inscriptions depuis cette connexion. Réessayez plus tard." }
    }

    const existing = await db.query.users.findFirst({
      where: eq(sql`lower(${users.email})`, email),
      columns: { id: true },
    })
    if (existing) return EMAIL_TAKEN

    await db.insert(users).values({ name, email, passwordHash: await bcrypt.hash(password, 12) })
  } catch (err) {
    return isUniqueViolation(err) ? EMAIL_TAKEN : toActionError(err)
  }

  return signInWithPassword(email, password, "/onboarding")
}
