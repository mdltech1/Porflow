"use server"

import { auth } from "@/auth"
import { db } from "@/db"
import { users } from "@/db/schema"
import { eq } from "drizzle-orm"
import { stripe, getProPriceId } from "@/lib/stripe"
import type { PlanInterval } from "@/lib/stripe"
import { redirect } from "next/navigation"

function getBaseUrl() {
  return process.env.NEXTAUTH_URL ?? "http://localhost:3000"
}

export async function createCheckoutSessionAction(interval: PlanInterval) {
  const session = await auth()
  if (!session?.user?.id) redirect("/login")

  const user = await db
    .select()
    .from(users)
    .where(eq(users.id, session.user.id))
    .limit(1)
    .then(r => r[0])

  if (!user) redirect("/login")

  const priceId = getProPriceId(interval)

  // Créer ou récupérer le customer Stripe
  let customerId = user.stripeCustomerId ?? undefined

  if (!customerId) {
    const customer = await stripe.customers.create({
      email: user.email!,
      name: user.name ?? undefined,
      metadata: { userId: user.id },
    })
    customerId = customer.id
    await db.update(users)
      .set({ stripeCustomerId: customer.id })
      .where(eq(users.id, user.id))
  }

  const checkoutSession = await stripe.checkout.sessions.create({
    customer: customerId,
    mode: "subscription",
    payment_method_types: ["card"],
    line_items: [{ price: priceId, quantity: 1 }],
    success_url: `${getBaseUrl()}/dashboard/billing?success=1`,
    cancel_url: `${getBaseUrl()}/dashboard/billing?canceled=1`,
    subscription_data: {
      metadata: { userId: user.id },
    },
    allow_promotion_codes: true,
    billing_address_collection: "auto",
    locale: "fr",
  })

  if (!checkoutSession.url) throw new Error("Impossible de créer la session de paiement")

  redirect(checkoutSession.url)
}

export async function createPortalSessionAction() {
  const session = await auth()
  if (!session?.user?.id) redirect("/login")

  const user = await db
    .select({ stripeCustomerId: users.stripeCustomerId })
    .from(users)
    .where(eq(users.id, session.user.id))
    .limit(1)
    .then(r => r[0])

  if (!user?.stripeCustomerId) redirect("/dashboard/billing")

  const portalSession = await stripe.billingPortal.sessions.create({
    customer: user.stripeCustomerId,
    return_url: `${getBaseUrl()}/dashboard/billing`,
  })

  redirect(portalSession.url)
}
