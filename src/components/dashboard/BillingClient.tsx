"use client"

import { useState, useTransition } from "react"
import { motion } from "framer-motion"
import { createCheckoutSessionAction } from "@/actions/billing"
import { Check, Zap, Crown, Loader2, Calendar, ArrowUpRight, AlertTriangle } from "lucide-react"
import { cn } from "@/lib/utils"

interface Props {
  plan: string
  planInterval: string | null
  periodEnd: string | null
}

const PRO_FEATURES = [
  "Portfolios illimités",
  "Tous les 12 templates premium",
  "Projets & compétences illimités",
  "Analytics complets (pays, appareils, sources)",
  "Domaine custom",
  "Sans branding Portflow",
  "Support prioritaire",
]

const FREE_FEATURES = [
  "1 portfolio publié",
  "2 templates (Minimal + Créatif)",
  "6 projets max · 8 compétences max",
  "Vues totales uniquement",
  "URL portflow.app/username",
]

const FREE_MISSING = [
  "Domaine custom",
  "Analytics avancés",
  "Suppression du branding",
  "Tous les templates",
]

export function BillingClient({ plan, planInterval, periodEnd }: Props) {
  const [interval, setInterval] = useState<"monthly" | "yearly">("yearly")
  const [isPending, startTransition] = useTransition()

  const isPro = plan === "pro"

  const expiresAt = periodEnd ? new Date(periodEnd) : null
  const isExpiringSoon = expiresAt
    ? (expiresAt.getTime() - Date.now()) < 7 * 24 * 60 * 60 * 1000
    : false

  const expiresAtFormatted = expiresAt
    ? expiresAt.toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" })
    : null

  function handleCheckout(selectedInterval?: "monthly" | "yearly") {
    startTransition(() => createCheckoutSessionAction(selectedInterval ?? interval))
  }

  return (
    <div className="space-y-6">

      {/* ── Statut actuel ── */}
      <div className="rounded-2xl border border-white/8 bg-white/3 p-6">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-4">
            <div className={cn(
              "w-12 h-12 rounded-2xl flex items-center justify-center",
              isPro ? "bg-indigo-500/20" : "bg-white/6"
            )}>
              {isPro ? <Crown className="w-5 h-5 text-indigo-400" /> : <Zap className="w-5 h-5 text-white/40" />}
            </div>
            <div>
              <p className="font-bold text-white text-lg">
                Plan {isPro ? "Pro" : "Gratuit"}
                {isPro && planInterval && (
                  <span className="ml-2 text-xs font-semibold px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300">
                    {planInterval === "yearly" ? "Annuel" : "Mensuel"}
                  </span>
                )}
              </p>
              {isPro && expiresAtFormatted && (
                <p className={cn(
                  "text-sm mt-0.5 flex items-center gap-1.5",
                  isExpiringSoon ? "text-amber-400" : "text-white/40"
                )}>
                  {isExpiringSoon
                    ? <AlertTriangle className="w-3.5 h-3.5" />
                    : <Calendar className="w-3.5 h-3.5" />
                  }
                  {isExpiringSoon ? "Expire bientôt — " : "Expire le "}
                  {expiresAtFormatted}
                </p>
              )}
              {!isPro && (
                <p className="text-white/40 text-sm mt-0.5">Passez à Pro pour débloquer tout le potentiel</p>
              )}
            </div>
          </div>

          {isPro && isExpiringSoon && (
            <button
              onClick={() => handleCheckout((planInterval as "monthly" | "yearly") ?? "monthly")}
              disabled={isPending}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-500/20 border border-amber-500/30 text-amber-300 text-sm font-semibold hover:bg-amber-500/30 transition-all disabled:opacity-50"
            >
              {isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : <ArrowUpRight className="w-4 h-4" />}
              Renouveler
            </button>
          )}
        </div>
      </div>

      {/* ── Upgrade (si Free) ── */}
      {!isPro && (
        <div className="rounded-2xl border border-indigo-500/30 bg-indigo-600/5 overflow-hidden">
          <div className="px-7 pt-7 pb-5 border-b border-white/6">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div>
                <h2 className="font-bold text-white text-xl">Passer à Pro</h2>
                <p className="text-white/40 text-sm mt-0.5">Débloquez tout sans limites</p>
              </div>
              <div className="flex items-center gap-2 bg-white/6 rounded-xl p-1">
                <button
                  onClick={() => setInterval("monthly")}
                  className={cn(
                    "px-4 py-1.5 rounded-lg text-sm font-semibold transition-all",
                    interval === "monthly" ? "bg-white/10 text-white" : "text-white/40 hover:text-white"
                  )}>
                  Mensuel
                </button>
                <button
                  onClick={() => setInterval("yearly")}
                  className={cn(
                    "px-4 py-1.5 rounded-lg text-sm font-semibold transition-all flex items-center gap-2",
                    interval === "yearly" ? "bg-white/10 text-white" : "text-white/40 hover:text-white"
                  )}>
                  Annuel
                  <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-emerald-500/20 text-emerald-400">-22%</span>
                </button>
              </div>
            </div>
          </div>

          <div className="p-7 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <ul className="space-y-3">
              {PRO_FEATURES.map(f => (
                <li key={f} className="flex items-center gap-2.5 text-sm text-white/70">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  {f}
                </li>
              ))}
            </ul>

            <div className="flex flex-col items-start gap-6">
              <div>
                <div className="flex items-end gap-1.5">
                  <span className="text-5xl font-black text-white">
                    {interval === "yearly" ? "55 000" : "5 900"}
                  </span>
                  <span className="text-white/30 mb-2 text-sm">
                    FCFA/{interval === "yearly" ? "an" : "mois"}
                  </span>
                </div>
                {interval === "yearly" && (
                  <p className="text-white/30 text-sm">Soit 4 583 FCFA/mois · économisez 15 800 FCFA</p>
                )}
                {interval === "monthly" && (
                  <p className="text-white/30 text-sm">Sans engagement · renouvelable chaque mois</p>
                )}
              </div>
              <motion.button
                onClick={() => handleCheckout()}
                disabled={isPending}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full flex items-center justify-center gap-2.5 px-6 py-4 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-base transition-colors disabled:opacity-60 shadow-[0_0_30px_rgba(99,102,241,0.3)]"
              >
                {isPending
                  ? <><Loader2 className="w-4 h-4 animate-spin" /> Redirection…</>
                  : <><Crown className="w-4 h-4" /> Passer à Pro · {interval === "yearly" ? "55 000" : "5 900"} FCFA <ArrowUpRight className="w-4 h-4 ml-auto" /></>
                }
              </motion.button>
              <p className="text-white/20 text-xs text-center w-full">
                Paiement sécurisé · Wave · Orange Money · Carte bancaire
              </p>
            </div>
          </div>
        </div>
      )}

      {/* ── Renouveler (si Pro, pas en expiration imminente) ── */}
      {isPro && !isExpiringSoon && (
        <div className="rounded-2xl border border-white/8 bg-white/3 p-5">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <p className="text-sm font-semibold text-white/60">Renouveler votre abonnement</p>
              <p className="text-xs text-white/25 mt-0.5">Le plan Pro ne se renouvelle pas automatiquement</p>
            </div>
            <button
              onClick={() => handleCheckout((planInterval as "monthly" | "yearly") ?? "monthly")}
              disabled={isPending}
              className="flex items-center gap-2 px-4 py-2 rounded-xl border border-white/10 text-white/60 text-sm font-medium hover:text-white hover:border-white/20 transition-all disabled:opacity-50"
            >
              {isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : <ArrowUpRight className="w-4 h-4" />}
              Renouveler
            </button>
          </div>
        </div>
      )}

      {/* ── Features du plan actuel ── */}
      <div className="rounded-2xl border border-white/8 bg-white/3 p-6">
        <p className="text-sm font-semibold text-white/50 uppercase tracking-widest mb-5">
          Ce qui est inclus dans votre plan
        </p>
        {isPro ? (
          <ul className="space-y-2.5">
            {PRO_FEATURES.map(f => (
              <li key={f} className="flex items-center gap-2.5 text-sm text-white/70">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                {f}
              </li>
            ))}
          </ul>
        ) : (
          <>
            <ul className="space-y-2.5 mb-4">
              {FREE_FEATURES.map(f => (
                <li key={f} className="flex items-center gap-2.5 text-sm text-white/70">
                  <Check className="w-4 h-4 text-white/30 shrink-0" />
                  {f}
                </li>
              ))}
            </ul>
            <ul className="space-y-2.5 pt-4 border-t border-white/6">
              {FREE_MISSING.map(f => (
                <li key={f} className="flex items-center gap-2.5 text-sm text-white/20 line-through">
                  <Check className="w-4 h-4 text-white/10 shrink-0" />
                  {f}
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </div>
  )
}
