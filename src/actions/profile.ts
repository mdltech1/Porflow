"use server"

import { eq } from "drizzle-orm"
import { revalidatePath } from "next/cache"
import { z } from "zod"
import { db } from "@/db"
import { users, portfolios, skills, type Portfolio } from "@/db/schema"
import {
  AppError, isUniqueViolation, requirePortfolio, requireUserId, toActionError, type ActionResult,
} from "@/lib/action-utils"
import { consumeRateLimit } from "@/lib/rate-limit"
import {
  onboardingSchema, portfolioDesignSchema, profileSchema, usernameSchema, type ProfileInput,
} from "@/lib/validations/profile"

export async function updateProfileAction(data: ProfileInput): Promise<ActionResult> {
  try {
    const userId = await requireUserId()
    const parsed = profileSchema.safeParse(data)
    if (!parsed.success) return { error: parsed.error.issues[0].message }

    await db.update(users).set(parsed.data).where(eq(users.id, userId))
    revalidatePath("/dashboard", "layout")
    return { success: true }
  } catch (err) {
    return toActionError(err)
  }
}

export async function checkUsernameAvailability(
  username: string
): Promise<{ available: boolean; error?: string }> {
  try {
    const userId = await requireUserId()
    const parsed = usernameSchema.safeParse(username)
    if (!parsed.success) return { available: false, error: parsed.error.issues[0].message }
    if (!(await consumeRateLimit("usernameCheck", userId))) {
      throw new AppError("Trop de vérifications. Patientez une minute.")
    }

    const existing = await db.query.portfolios.findFirst({
      where: eq(portfolios.username, parsed.data),
      columns: { id: true },
    })
    return { available: !existing }
  } catch (err) {
    return { available: false, ...toActionError(err) }
  }
}

export async function completeOnboardingAction(data: z.input<typeof onboardingSchema>): Promise<ActionResult> {
  try {
    const userId = await requireUserId()
    const parsed = onboardingSchema.safeParse(data)
    if (!parsed.success) return { error: parsed.error.issues[0].message }
    const { profile, skills: skillList, username, template, themeColor, font } = parsed.data

    await db.transaction(async (tx) => {
      // Le verrou sur l'utilisateur empêche un double envoi de créer deux portfolios.
      await tx.select({ id: users.id }).from(users).where(eq(users.id, userId)).for("update")
      const existing = await tx.query.portfolios.findFirst({
        where: eq(portfolios.userId, userId),
        columns: { id: true },
      })
      if (existing) throw new AppError("Votre portfolio existe déjà")

      await tx.update(users).set({ ...profile, onboardingCompleted: true }).where(eq(users.id, userId))
      const [portfolio] = await tx
        .insert(portfolios)
        .values({ userId, username, template, themeColor, font })
        .returning({ id: portfolios.id })
      if (skillList.length > 0) {
        await tx.insert(skills).values(
          skillList.map((skill, order) => ({ ...skill, portfolioId: portfolio.id, order }))
        )
      }
    })
    return { success: true }
  } catch (err) {
    if (isUniqueViolation(err)) return { error: "Ce nom d'utilisateur est déjà pris" }
    return toActionError(err)
  }
}

export async function updatePortfolioDesign(data: z.input<typeof portfolioDesignSchema>): Promise<ActionResult> {
  try {
    const portfolio = await requirePortfolio()
    const parsed = portfolioDesignSchema.safeParse(data)
    if (!parsed.success) return { error: parsed.error.issues[0].message }
    const { sectionsVisible, ...design } = parsed.data

    await db.update(portfolios).set({
      ...design,
      sectionsVisible: sectionsVisible as Portfolio["sectionsVisible"],
      updatedAt: new Date(),
    }).where(eq(portfolios.id, portfolio.id))

    revalidatePath("/dashboard/design")
    revalidatePath(`/${portfolio.username}`)
    return { success: true }
  } catch (err) {
    return toActionError(err)
  }
}

export async function togglePublishAction(isPublished: boolean): Promise<ActionResult> {
  try {
    const portfolio = await requirePortfolio()
    await db.update(portfolios)
      .set({ isPublished: z.boolean().parse(isPublished), updatedAt: new Date() })
      .where(eq(portfolios.id, portfolio.id))

    revalidatePath("/dashboard")
    revalidatePath(`/${portfolio.username}`)
    return { success: true }
  } catch (err) {
    return toActionError(err)
  }
}
