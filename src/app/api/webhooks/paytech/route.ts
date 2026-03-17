import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { users } from "@/db/schema";
import { eq } from "drizzle-orm";
import crypto from "node:crypto";

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const type_event = formData.get("type_event");
    const custom_field = formData.get("custom_field");
    const api_key_sha256 = formData.get("api_key_sha256");
    const api_secret_sha256 = formData.get("api_secret_sha256");

    // Vérification de la signature (optionnel mais recommandé)
    const my_key_sha256 = crypto.createHash("sha256").update(process.env.PAYTECH_API_KEY!).digest("hex");
    const my_secret_sha256 = crypto.createHash("sha256").update(process.env.PAYTECH_API_SECRET!).digest("hex");

    if (api_key_sha256 !== my_key_sha256 || api_secret_sha256 !== my_secret_sha256) {
      return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
    }

    if (type_event !== "sale_complete") {
      return NextResponse.json({ received: true });
    }

    const data = JSON.parse(custom_field as string);
    const { userId, interval } = data;

    if (!userId) {
      return NextResponse.json({ error: "No userId in custom_field" }, { status: 400 });
    }

    // Calculer la date d'expiration
    const expiresAt = new Date();
    if (interval === "yearly") {
      expiresAt.setFullYear(expiresAt.getFullYear() + 1);
    } else {
      expiresAt.setMonth(expiresAt.getMonth() + 1);
    }

    await db.update(users).set({
      plan: "pro",
      planInterval: interval === "yearly" ? "yearly" : "monthly",
      stripeCurrentPeriodEnd: expiresAt, // Réutilisé comme date de fin d'abonnement
    }).where(eq(users.id, userId));

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("PayTech webhook error:", err);
    return NextResponse.json({ error: "Handler failed" }, { status: 500 });
  }
}
