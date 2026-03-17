"use server"

import { auth } from "@/auth"
import { redirect } from "next/navigation"
import { createPayTechInvoice } from "@/lib/paytech"
import type { PlanInterval } from "@/lib/paytech"

function getBaseUrl() {
  return process.env.NEXTAUTH_URL ?? process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000"
}

export async function createCheckoutSessionAction(interval: PlanInterval) {
  const session = await auth()
  if (!session?.user?.id) redirect("/login")

  const base = getBaseUrl()

  const { redirectUrl } = await createPayTechInvoice({
    interval,
    userId: session.user.id,
    successUrl: `${base}/dashboard/billing?success=1`,
    cancelUrl: `${base}/dashboard/billing?canceled=1`,
  })

  redirect(redirectUrl)
}
