import Stripe from "stripe"

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2026-02-25.clover",
})

// ── Plan config ──────────────────────────────────────────────
export const PLANS = {
  free: {
    name: "Gratuit",
    price: 0,
    priceId: null,
    limits: {
      portfolios: 1,
      projects: 6,
      skills: 8,
      templates: ["minimal", "creative"] as string[],
      analytics: false,
      customDomain: false,
      removeBranding: false,
    },
  },
  pro: {
    name: "Pro",
    monthly: {
      price: 9,
      priceId: process.env.STRIPE_PRO_MONTHLY_PRICE_ID!,
    },
    yearly: {
      price: 7,
      priceId: process.env.STRIPE_PRO_YEARLY_PRICE_ID!,
    },
    limits: {
      portfolios: Infinity,
      projects: Infinity,
      skills: Infinity,
      templates: "all" as const,
      analytics: true,
      customDomain: true,
      removeBranding: true,
    },
  },
} as const

export type PlanName = "free" | "pro"
export type PlanInterval = "monthly" | "yearly"

export function isPro(plan: string) {
  return plan === "pro"
}

export function getProPriceId(interval: PlanInterval) {
  return interval === "yearly"
    ? PLANS.pro.yearly.priceId
    : PLANS.pro.monthly.priceId
}
