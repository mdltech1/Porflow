import { auth } from "@/auth"
import { redirect } from "next/navigation"
import { db } from "@/db"
import { users } from "@/db/schema"
import { eq } from "drizzle-orm"
import { BillingClient } from "@/components/dashboard/BillingClient"

export default async function BillingPage() {
  const session = await auth()
  if (!session?.user?.id) redirect("/login")

  const user = await db
    .select({
      plan: users.plan,
      planInterval: users.planInterval,
      stripeCurrentPeriodEnd: users.stripeCurrentPeriodEnd,
    })
    .from(users)
    .where(eq(users.id, session.user.id))
    .limit(1)
    .then(r => r[0])

  if (!user) redirect("/login")

  // Rétrograder automatiquement si le plan Pro a expiré
  if (user.plan === "pro" && user.stripeCurrentPeriodEnd && user.stripeCurrentPeriodEnd < new Date()) {
    await db.update(users)
      .set({ plan: "free", planInterval: null })
      .where(eq(users.id, session.user.id))
    user.plan = "free"
    user.planInterval = null
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-white">Abonnement & Facturation</h1>
        <p className="text-white/40 text-sm mt-1">Gérez votre plan et vos informations de paiement</p>
      </div>
      <BillingClient
        plan={user.plan}
        planInterval={user.planInterval}
        periodEnd={user.stripeCurrentPeriodEnd?.toISOString() ?? null}
      />
    </div>
  )
}
