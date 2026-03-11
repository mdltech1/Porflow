"use server"

import { signIn } from "@/auth"
import { signupSchema } from "@/lib/validations/auth"
import { db } from "@/db"
import { users } from "@/db/schema"
import { eq } from "drizzle-orm"
import bcrypt from "bcryptjs"
import { AuthError } from "next-auth"

export async function loginAction(email: string, password: string) {
  try {
    await signIn("credentials", {
      email,
      password,
      redirectTo: "/dashboard",
    })
  } catch (error) {
    if (error instanceof AuthError) {
      switch (error.type) {
        case "CredentialsSignin":
          return { error: "Email ou mot de passe incorrect" }
        default:
          return { error: "Une erreur s'est produite" }
      }
    }
    throw error
  }
}

export async function signupAction(formData: {
  name: string
  email: string
  password: string
}) {
  const parsed = signupSchema.safeParse(formData)
  if (!parsed.success) {
    return { error: parsed.error.issues[0].message }
  }

  const { name, email, password } = parsed.data

  const existingUser = await db.query.users.findFirst({
    where: eq(users.email, email),
  })

  if (existingUser) {
    return { error: "Un compte existe déjà avec cet email" }
  }

  const passwordHash = await bcrypt.hash(password, 12)

  await db.insert(users).values({
    name,
    email,
    passwordHash,
  })

  // Auto sign in
  try {
    await signIn("credentials", {
      email,
      password,
      redirectTo: "/onboarding",
    })
  } catch (error) {
    if (error instanceof AuthError) {
      return { error: "Compte créé mais connexion échouée" }
    }
    throw error
  }
}
