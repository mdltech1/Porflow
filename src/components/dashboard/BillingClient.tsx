"use client"

import { useState, useTransition, useMemo, useEffect } from "react"
import { motion } from "framer-motion"
import { createCheckoutSessionAction } from "@/actions/billing"
import { Check, Zap, Crown, Loader2, Calendar, ArrowUpRight, AlertTriangle, Globe, Mail } from "lucide-react"
import { cn } from "@/lib/utils"

const LIFETIME_DEADLINE = new Date("2026-04-30T23:59:59")

function useCountdown(deadline: Date) {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0 })
  useEffect(() => {
    function update() {
      const diff = deadline.getTime() - Date.now()
      if (diff <= 0) { setTimeLeft({ days: 0, hours: 0, minutes: 0 }); return }
      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
      })
    }
    update()
    const id = setInterval(update, 60000)
    return () => clearInterval(id)
  }, [deadline])
  return timeLeft
}

interface Props {
  readonly plan: string
  readonly planInterval: string | null
  readonly periodEnd: string | null
}

const PRO_FEATURES: { label: string }[] = [
  { label: "Portfolios illimités" },
  { label: "Tous les 12 templates premium" },
  { label: "Projets & compétences illimités" },
  { label: "Analytics complets (pays, appareils, sources)" },
  { label: "Export CV PDF" },
  { label: "Sans branding Portflow" },
  { label: "Support prioritaire" },
]

const BUSINESS_FEATURES: { label: string }[] = [
  { label: "Tout le plan Pro inclus" },
  { label: "Domaine custom (ex: monnom.com)" },
  { label: "Configuration DNS assistée" },
  { label: "SSL automatique" },
  { label: "Support dédié & onboarding" },
]

const FREE_FEATURES = [
  "1 portfolio publié",
  "2 templates (Minimal + Créatif)",
  "6 projets max · 8 compétences max",
  "Vues totales uniquement",
  "URL portflow.app/username",
]

const FREE_MISSING: { label: string }[] = [
  { label: "Domaine custom" },
  { label: "Analytics avancés" },
  { label: "Suppression du branding" },
  { label: "Tous les templates" },
]

export function BillingClient({ plan, planInterval, periodEnd }: Props) {
  const [interval, setInterval] = useState<"monthly" | "yearly" | "lifetime">("yearly")
  const [isPending, startTransition] = useTransition()
  const { days, hours, minutes } = useCountdown(LIFETIME_DEADLINE)
  const isLifetimeExpired = Date.now() > LIFETIME_DEADLINE.getTime()

  const isPro = plan === "pro"
  const isBusiness = plan === "business"

  const expiresAt = useMemo(() => periodEnd ? new Date(periodEnd) : null, [periodEnd])

  const isExpiringSoon = useMemo(() => {
    if (!expiresAt) return false
    return (expiresAt.getTime() - Date.now()) < 7 * 24 * 60 * 60 * 1000
  }, [expiresAt])

  const expiresAtFormatted = useMemo(() => {
    return expiresAt
      ? expiresAt.toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" })
      : null
  }, [expiresAt])

  function handleCheckout(selectedInterval?: "monthly" | "yearly") {
    const resolved = (selectedInterval ?? (interval === "lifetime" ? "monthly" : interval)) as "monthly" | "yearly"
    startTransition(() => createCheckoutSessionAction(resolved))
  }

  return (
    <div className="space-y-6">
      <PlanStatusCard
        isPro={isPro}
        isBusiness={isBusiness}
        planInterval={planInterval}
        isExpiringSoon={isExpiringSoon}
        expiresAtFormatted={expiresAtFormatted}
        isPending={isPending}
        onCheckout={() => handleCheckout((planInterval as "monthly" | "yearly") ?? "monthly")}
      />

      {!isPro && !isBusiness && (
        <UpgradeCard
          interval={interval}
          setInterval={setInterval}
          isPending={isPending}
          onCheckout={handleCheckout}
          isLifetimeExpired={isLifetimeExpired}
          countdown={{ days, hours, minutes }}
        />
      )}

      {isPro && !isExpiringSoon && (
        <RenewalCard
          isPending={isPending}
          onCheckout={() => handleCheckout((planInterval as "monthly" | "yearly") ?? "monthly")}
        />
      )}

      {!isBusiness && <BusinessCard />}

      <FeaturesCard isPro={isPro} isBusiness={isBusiness} />
    </div>
  )
}

function PlanStatusCard({
  isPro,
  isBusiness,
  planInterval,
  isExpiringSoon,
  expiresAtFormatted,
  isPending,
  onCheckout,
}: {
  readonly isPro: boolean
  readonly isBusiness: boolean
  readonly planInterval: string | null
  readonly isExpiringSoon: boolean
  readonly expiresAtFormatted: string | null
  readonly isPending: boolean
  readonly onCheckout: () => void
}) {
  return (
    <div className="rounded-2xl border border-white/8 bg-white/3 p-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div className="flex items-center gap-4">
          <div className={cn(
            "w-12 h-12 rounded-2xl flex items-center justify-center",
            isBusiness ? "bg-violet-500/20" : isPro ? "bg-indigo-500/20" : "bg-white/6"
          )}>
            {isBusiness
              ? <Globe className="w-5 h-5 text-violet-400" />
              : isPro
                ? <Crown className="w-5 h-5 text-indigo-400" />
                : <Zap className="w-5 h-5 text-white/40" />}
          </div>
          <div>
            <div className="font-bold text-white text-lg flex items-center gap-2">
              Plan {isBusiness ? "Business" : isPro ? "Pro" : "Gratuit"}
              {(isPro || isBusiness) && planInterval && (
                <span className={cn(
                  "text-xs font-semibold px-2 py-0.5 rounded-full",
                  isBusiness ? "bg-violet-500/20 text-violet-300" : "bg-indigo-500/20 text-indigo-300"
                )}>
                  {planInterval === "yearly" ? "Annuel" : "Mensuel"}
                </span>
              )}
            </div>
            {(isPro || isBusiness) && expiresAtFormatted && (
              <p className={cn(
                "text-sm mt-0.5 flex items-center gap-1.5",
                isExpiringSoon ? "text-amber-400" : "text-white/40"
              )}>
                {isExpiringSoon ? <AlertTriangle className="w-3.5 h-3.5" /> : <Calendar className="w-3.5 h-3.5" />}
                {isExpiringSoon ? "Expire bientôt — " : "Expire le "}
                {expiresAtFormatted}
              </p>
            )}
            {!isPro && !isBusiness && (
              <p className="text-white/40 text-sm mt-0.5">Passez à Pro pour débloquer tout le potentiel</p>
            )}
          </div>
        </div>

        {(isPro || isBusiness) && isExpiringSoon && (
          <button
            onClick={onCheckout}
            disabled={isPending}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-500/20 border border-amber-500/30 text-amber-300 text-sm font-semibold hover:bg-amber-500/30 transition-all disabled:opacity-50"
          >
            {isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : <ArrowUpRight className="w-4 h-4" />}
            Renouveler
          </button>
        )}
      </div>
    </div>
  )
}

function UpgradeCard({
  interval,
  setInterval,
  isPending,
  onCheckout,
  isLifetimeExpired,
  countdown,
}: {
  readonly interval: "monthly" | "yearly" | "lifetime"
  readonly setInterval: (v: "monthly" | "yearly" | "lifetime") => void
  readonly isPending: boolean
  readonly onCheckout: (selectedInterval?: "monthly" | "yearly") => void
  readonly isLifetimeExpired: boolean
  readonly countdown: { days: number; hours: number; minutes: number }
}) {
  return (
    <div className="rounded-2xl border border-indigo-500/30 bg-indigo-600/5 overflow-hidden">
      <div className="px-4 sm:px-7 pt-5 sm:pt-7 pb-5 border-b border-white/6">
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
              Annuel{" "}
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-emerald-500/20 text-emerald-400">-22%</span>
            </button>
            {!isLifetimeExpired && (
              <button
                onClick={() => setInterval("lifetime")}
                className={cn(
                  "px-4 py-1.5 rounded-lg text-sm font-semibold transition-all",
                  interval === "lifetime" ? "bg-amber-500/15 text-amber-300" : "text-white/40 hover:text-white"
                )}>
                À vie 🔥
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="p-4 sm:p-7 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 items-center">
        <ul className="space-y-3">
          {PRO_FEATURES.map(f => (
            <li key={f.label} className="flex items-center gap-2.5 text-sm text-white/70">
              <Check className="w-4 h-4 text-emerald-400 shrink-0" />
              {f.label}
            </li>
          ))}
        </ul>

        <div className="flex flex-col items-start gap-4">
          <div>
            <div className="flex items-end gap-1.5">
              <span className="text-3xl sm:text-5xl font-black text-white">
                {interval === "lifetime" ? "25 000" : interval === "yearly" ? "55 000" : "5 900"}
              </span>
              <span className="text-white/30 mb-1 sm:mb-2 text-sm text-nowrap">
                FCFA{interval === "lifetime" ? " une fois" : interval === "yearly" ? "/an" : "/mois"}
              </span>
            </div>
            {interval === "yearly" && <p className="text-white/30 text-sm">Soit 4 583 FCFA/mois · économisez 15 800 FCFA</p>}
            {interval === "monthly" && <p className="text-white/30 text-sm">Sans engagement · renouvelable chaque mois</p>}
            {interval === "lifetime" && (
              <div className="space-y-1">
                <p className="text-amber-400 text-sm font-semibold">Offre Fondateur · accès à vie</p>
                <p className="text-white/30 text-xs flex items-center gap-1">
                  Expire dans <span className="font-bold text-white/50">{countdown.days}j {countdown.hours}h {countdown.minutes}m</span>
                </p>
              </div>
            )}
          </div>
          <motion.button
            onClick={() => onCheckout()}
            disabled={isPending}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={cn(
              "w-full flex items-center justify-center gap-2.5 px-6 py-4 rounded-2xl text-white font-bold text-base transition-colors disabled:opacity-60",
              interval === "lifetime"
                ? "bg-amber-500 hover:bg-amber-400 shadow-[0_0_30px_rgba(245,158,11,0.3)]"
                : "bg-indigo-600 hover:bg-indigo-500 shadow-[0_0_30px_rgba(99,102,241,0.3)]"
            )}
          >
            {isPending
              ? <><Loader2 className="w-4 h-4 animate-spin" /> Redirection…</>
              : interval === "lifetime"
                ? <>🔥 Obtenir l&apos;accès à vie · 25 000 FCFA</>
                : <><Crown className="w-4 h-4" /> Passer à Pro · {interval === "yearly" ? "55 000" : "5 900"} FCFA <ArrowUpRight className="w-4 h-4 ml-auto" /></>
            }
          </motion.button>
          <p className="text-white/20 text-xs text-center w-full">
            Paiement sécurisé · Orange Money · Free Money · E-Money · Carte bancaire
          </p>
        </div>
      </div>
    </div>
  )
}

function BusinessCard() {
  return (
    <div className="rounded-2xl border border-violet-500/30 bg-violet-600/5 overflow-hidden">
      <div className="px-4 sm:px-7 pt-5 sm:pt-7 pb-5 border-b border-white/6">
        <div className="flex items-center gap-3">
          <Globe className="w-5 h-5 text-violet-400 shrink-0" />
          <div>
            <h2 className="font-bold text-white text-xl">Plan Business</h2>
            <p className="text-white/40 text-sm mt-0.5">Domaine personnalisé + tout le plan Pro</p>
          </div>
        </div>
      </div>

      <div className="p-4 sm:p-7 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 items-center">
        <ul className="space-y-3">
          {BUSINESS_FEATURES.map(f => (
            <li key={f.label} className="flex items-center gap-2.5 text-sm text-white/70">
              <Check className="w-4 h-4 text-violet-400 shrink-0" />
              {f.label}
            </li>
          ))}
        </ul>

        <div className="flex flex-col gap-4">
          <div>
            <p className="text-3xl sm:text-4xl font-black text-white">Sur devis</p>
            <p className="text-white/30 text-sm mt-1">Contactez-nous pour un tarif personnalisé</p>
          </div>
          <a
            href="mailto:contact@portflow.app?subject=Plan Business - Domaine custom"
            className="w-full flex items-center justify-center gap-2.5 px-6 py-4 rounded-2xl bg-violet-600 hover:bg-violet-500 text-white font-bold text-base transition-colors shadow-[0_0_30px_rgba(139,92,246,0.25)]"
          >
            <Mail className="w-4 h-4" />
            Nous contacter
          </a>
          <p className="text-white/20 text-xs text-center">
            Réponse sous 24h · Configuration assistée incluse
          </p>
        </div>
      </div>
    </div>
  )
}

function RenewalCard({ isPending, onCheckout }: { readonly isPending: boolean; readonly onCheckout: () => void }) {
  return (
    <div className="rounded-2xl border border-white/8 bg-white/3 p-5">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <p className="text-sm font-semibold text-white/60">Renouveler votre abonnement</p>
          <p className="text-xs text-white/25 mt-0.5">Le plan Pro ne se renouvelle pas automatiquement</p>
        </div>
        <button
          onClick={onCheckout}
          disabled={isPending}
          className="flex items-center gap-2 px-4 py-2 rounded-xl border border-white/10 text-white/60 text-sm font-medium hover:text-white hover:border-white/20 transition-all disabled:opacity-50"
        >
          {isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : <ArrowUpRight className="w-4 h-4" />}
          Renouveler
        </button>
      </div>
    </div>
  )
}

function FeaturesCard({ isPro, isBusiness }: { readonly isPro: boolean; readonly isBusiness: boolean }) {
  const features = isBusiness ? BUSINESS_FEATURES : isPro ? PRO_FEATURES : null

  return (
    <div className="rounded-2xl border border-white/8 bg-white/3 p-6">
      <p className="text-sm font-semibold text-white/50 uppercase tracking-widest mb-5">
        Ce qui est inclus dans votre plan
      </p>
      {features ? (
        <ul className="space-y-2.5">
          {features.map(f => (
            <li key={f.label} className="flex items-center gap-2.5 text-sm text-white/70">
              <Check className={cn("w-4 h-4 shrink-0", isBusiness ? "text-violet-400" : "text-emerald-400")} />
              {f.label}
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
              <li key={f.label} className="flex items-center gap-2.5 text-sm text-white/20 line-through">
                <Check className="w-4 h-4 text-white/10 shrink-0" />
                {f.label}
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  )
}
