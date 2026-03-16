import { NextRequest, NextResponse } from "next/server"
import { stripe } from "@/lib/stripe"
import { db } from "@/db"
import { users } from "@/db/schema"
import { eq } from "drizzle-orm"
import type Stripe from "stripe"

const WEBHOOK_SECRET = process.env.STRIPE_WEBHOOK_SECRET!

// Stripe 2026 : certains champs ont migré — on travaille sur le payload brut
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type AnyObj = Record<string, any>

export async function POST(req: NextRequest) {
  const body = await req.text()
  const sig = req.headers.get("stripe-signature")
  if (!sig) return NextResponse.json({ error: "No signature" }, { status: 400 })

  let event: Stripe.Event
  try {
    event = stripe.webhooks.constructEvent(body, sig, WEBHOOK_SECRET)
  } catch {
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 })
  }

  try {
    const data = event.data.object as AnyObj

    switch (event.type) {
      case "checkout.session.completed": {
        if (data.mode !== "subscription") break
        const subId: string = typeof data.subscription === "string"
          ? data.subscription
          : data.subscription?.id
        if (!subId) break

        const sub = await stripe.subscriptions.retrieve(subId) as AnyObj
        const userId: string = sub.metadata?.userId
        if (!userId) break

        await db.update(users).set({
          plan: "pro",
          planInterval: getInterval(sub),
          stripeSubscriptionId: sub.id,
          stripePriceId: sub.items?.data?.[0]?.price?.id ?? null,
          stripeCurrentPeriodEnd: getPeriodEnd(sub),
        }).where(eq(users.id, userId))
        break
      }

      case "invoice.payment_succeeded": {
        // Stripe 2026 : subscription_id ou subscription selon la version du webhook
        const subId: string | null =
          data.subscription_id ?? data.subscription?.id ?? data.subscription ?? null
        if (!subId) break

        const sub = await stripe.subscriptions.retrieve(subId) as AnyObj
        const userId: string = sub.metadata?.userId
        if (!userId) break

        await db.update(users).set({
          plan: "pro",
          planInterval: getInterval(sub),
          stripePriceId: sub.items?.data?.[0]?.price?.id ?? null,
          stripeCurrentPeriodEnd: getPeriodEnd(sub),
        }).where(eq(users.id, userId))
        break
      }

      case "customer.subscription.updated": {
        const sub = data as AnyObj
        const userId: string = sub.metadata?.userId
        if (!userId) break

        const isActive = ["active", "trialing"].includes(sub.status)
        await db.update(users).set({
          plan: isActive ? "pro" : "free",
          planInterval: isActive ? getInterval(sub) : null,
          stripePriceId: isActive ? (sub.items?.data?.[0]?.price?.id ?? null) : null,
          stripeCurrentPeriodEnd: getPeriodEnd(sub),
        }).where(eq(users.id, userId))
        break
      }

      case "customer.subscription.deleted": {
        const sub = data as AnyObj
        const userId: string = sub.metadata?.userId
        if (!userId) break

        await db.update(users).set({
          plan: "free",
          planInterval: null,
          stripeSubscriptionId: null,
          stripePriceId: null,
          stripeCurrentPeriodEnd: null,
        }).where(eq(users.id, userId))
        break
      }
    }

    return NextResponse.json({ received: true })
  } catch (err) {
    console.error("Webhook error:", err)
    return NextResponse.json({ error: "Webhook handler failed" }, { status: 500 })
  }
}

function getInterval(sub: AnyObj): "monthly" | "yearly" {
  const interval = sub.items?.data?.[0]?.price?.recurring?.interval
  return interval === "year" ? "yearly" : "monthly"
}

function getPeriodEnd(sub: AnyObj): Date | null {
  // current_period_end (older API) ou billing_cycle_anchor (Stripe 2026)
  const ts: number | undefined =
    sub.current_period_end ??
    sub.current_billing_period_end ??
    undefined
  return typeof ts === "number" ? new Date(ts * 1000) : null
}
