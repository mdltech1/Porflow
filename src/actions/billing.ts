"use server"

import { auth } from "@/auth"
import { redirect } from "next/navigation"
import { createInvoice } from "@/lib/paydunya"
import type { PlanInterval } from "@/lib/paydunya"

function getBaseUrl() {
  return process.env.NEXTAUTH_URL ?? "http://localhost:3000"
}

export async function createCheckoutSessionAction(interval: PlanInterval) {
  const session = await auth()
  if (!session?.user?.id) redirect("/login")

  const base = getBaseUrl()

  const { invoiceUrl } = await createInvoice({
    interval,
    userId: session.user.id,
    returnUrl: `${base}/dashboard/billing?success=1`,
    cancelUrl: `${base}/dashboard/billing?canceled=1`,
    callbackUrl: `${base}/api/webhooks/paydunya`,
  })

  redirect(invoiceUrl)
}
