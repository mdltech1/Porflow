import { NextRequest, NextResponse } from "next/server"
import { confirmInvoice } from "@/lib/paydunya"
import { db } from "@/db"
import { users } from "@/db/schema"
import { eq } from "drizzle-orm"

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()

    // PayDunya envoie le token dans plusieurs formats possibles
    const token: string | undefined =
      body?.data?.bill?.hash ??
      body?.token ??
      body?.hash ??
      body?.invoice_token

    if (!token) {
      return NextResponse.json({ error: "No token" }, { status: 400 })
    }

    // Vérifier le statut de la facture auprès de PayDunya
    const invoice = await confirmInvoice(token)

    if (invoice.status !== "completed") {
      return NextResponse.json({ received: true })
    }

    const userId: string = invoice.custom_data?.userId
    const interval: string = invoice.custom_data?.interval ?? "monthly"

    if (!userId) {
      return NextResponse.json({ error: "No userId in custom_data" }, { status: 400 })
    }

    // Calculer la date d'expiration du plan
    const expiresAt = new Date()
    if (interval === "yearly") {
      expiresAt.setFullYear(expiresAt.getFullYear() + 1)
    } else {
      expiresAt.setMonth(expiresAt.getMonth() + 1)
    }

    await db.update(users).set({
      plan: "pro",
      planInterval: interval === "yearly" ? "yearly" : "monthly",
      stripeCurrentPeriodEnd: expiresAt, // réutilisé comme planExpiresAt
    }).where(eq(users.id, userId))

    return NextResponse.json({ received: true })
  } catch (err) {
    console.error("PayDunya webhook error:", err)
    return NextResponse.json({ error: "Handler failed" }, { status: 500 })
  }
}
