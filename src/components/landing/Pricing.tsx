"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import { Check, Zap, Crown, Globe, Mail, Flame, Clock } from "lucide-react"
import { cn } from "@/lib/utils"

const LIFETIME_DEADLINE = new Date("2026-04-30T23:59:59")

const FREE_FEATURES = [
  "1 portfolio publié",
  "2 templates (Minimal + Créatif)",
  "6 projets · 8 compétences max",
  "Vues totales uniquement",
  "URL portflow.app/username",
]

const FREE_MISSING = [
  "Domaine custom",
  "Analytics avancés",
  "Tous les templates",
  "Suppression du branding",
]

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

export function Pricing() {
  const [interval, setInterval] = useState<"monthly" | "yearly" | "lifetime">("yearly")
  const { days, hours, minutes } = useCountdown(LIFETIME_DEADLINE)
  const isLifetimeExpired = Date.now() > LIFETIME_DEADLINE.getTime()

  return (
    <section id="pricing" className="bg-[#0A0A0F] py-28 border-t border-white/5">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="text-xs font-semibold text-indigo-400 uppercase tracking-widest mb-3">Tarifs</p>
          <h2 className="text-4xl sm:text-5xl font-bold text-white">
            Simple et <span className="text-transparent bg-clip-text bg-linear-to-r from-indigo-400 to-violet-400">transparent</span>
          </h2>
          <p className="mt-4 text-white/40 max-w-md mx-auto">
            Commencez gratuitement. Passez à Pro quand vous êtes prêt.
          </p>

          <div className="inline-flex items-center gap-1 bg-white/5 rounded-xl p-1 mt-8 border border-white/8">
            <button
              onClick={() => setInterval("monthly")}
              className={cn(
                "px-4 py-2 rounded-lg text-sm font-semibold transition-all",
                interval === "monthly" ? "bg-white/10 text-white" : "text-white/40 hover:text-white/70"
              )}>
              Mensuel
            </button>
            <button
              onClick={() => setInterval("yearly")}
              className={cn(
                "px-4 py-2 rounded-lg text-sm font-semibold transition-all flex items-center gap-2",
                interval === "yearly" ? "bg-white/10 text-white" : "text-white/40 hover:text-white/70"
              )}>
              Annuel
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400">-22%</span>
            </button>
            {!isLifetimeExpired && (
              <button
                onClick={() => setInterval("lifetime")}
                className={cn(
                  "px-4 py-2 rounded-lg text-sm font-semibold transition-all flex items-center gap-2",
                  interval === "lifetime" ? "bg-amber-500/15 text-amber-300" : "text-white/40 hover:text-white/70"
                )}>
                <Flame className="w-3.5 h-3.5 text-amber-400" />
                À vie
              </button>
            )}
          </div>

          {!isLifetimeExpired && interval === "lifetime" && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 mt-4 px-4 py-2 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-300 text-sm"
            >
              <Clock className="w-4 h-4 shrink-0" />
              Offre Fondateur · expire dans{" "}
              <span className="font-bold">{days}j {hours}h {minutes}m</span>
              {" "}— 30 avril 2026
            </motion.div>
          )}
        </motion.div>

        <div className="grid md:grid-cols-3 gap-5">

          {/* Free */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0 }}
            className="relative rounded-2xl p-7 border border-white/8 bg-white/3 flex flex-col"
          >
            <div className="mb-6">
              <div className="flex items-center gap-2 mb-3">
                <Zap className="w-4 h-4 text-white/30" />
                <p className="text-sm font-semibold text-white/50">Gratuit</p>
              </div>
              <div className="flex items-end gap-1.5">
                <span className="text-4xl font-black text-white">0 FCFA</span>
                <span className="text-white/30 text-sm mb-2">pour toujours</span>
              </div>
              <p className="text-xs text-white/25 mt-1">Pour démarrer sans risque</p>
            </div>

            <ul className="space-y-2.5 mb-4 flex-1">
              {FREE_FEATURES.map((f) => (
                <li key={f} className="flex items-start gap-2.5 text-sm text-white/50">
                  <Check className="w-4 h-4 text-white/25 shrink-0 mt-0.5" />
                  {f}
                </li>
              ))}
            </ul>
            <ul className="space-y-2 mb-8 pt-3 border-t border-white/5">
              {FREE_MISSING.map((f) => (
                <li key={f} className="flex items-start gap-2.5 text-sm text-white/20 line-through">
                  <Check className="w-4 h-4 text-white/10 shrink-0 mt-0.5" />
                  {f}
                </li>
              ))}
            </ul>

            <Link href="/signup"
              className="w-full py-2.5 rounded-xl text-sm font-semibold text-center border border-white/10 text-white/50 hover:text-white hover:border-white/20 hover:bg-white/5 transition-all">
              Commencer gratuitement
            </Link>
          </motion.div>

          {/* Pro */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="relative rounded-2xl p-7 border border-indigo-500/40 bg-indigo-600/8 flex flex-col shadow-[0_0_50px_rgba(99,102,241,0.12)]"
          >
            <div className="absolute -top-3 left-1/2 -translate-x-1/2">
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-indigo-600 text-white text-xs font-bold shadow-lg shadow-indigo-500/30">
                <Crown className="w-3 h-3" /> Populaire
              </span>
            </div>

            <div className="mb-6">
              <div className="flex items-center gap-2 mb-3">
                <Crown className="w-4 h-4 text-indigo-400" />
                <p className="text-sm font-semibold text-indigo-300">Pro</p>
              </div>
              <div className="flex items-end gap-1.5 overflow-hidden">
                <motion.span
                  key={interval}
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-4xl font-black text-white"
                >
                  {interval === "lifetime"
                    ? "25 000"
                    : interval === "yearly"
                      ? "4 583"
                      : "5 900"} FCFA
                </motion.span>
                <span className="text-white/30 text-sm mb-2 shrink-0">
                  {interval === "lifetime" ? "une fois" : "/mois"}
                </span>
              </div>
              {interval === "yearly" && (
                <div className="mt-1 space-y-0.5">
                  <p className="text-xs text-emerald-400 font-semibold">Facturé 55 000 FCFA par an</p>
                  <p className="text-xs text-white/25">Économisez 15 800 FCFA</p>
                </div>
              )}
              {interval === "monthly" && (
                <div className="mt-1 space-y-0.5">
                  <p className="text-xs text-white/40 font-semibold">Facturé 5 900 FCFA/mois</p>
                  <p className="text-xs text-white/25">Sans engagement</p>
                </div>
              )}
              {interval === "lifetime" && (
                <div className="mt-1 space-y-0.5">
                  <p className="text-xs text-amber-400 font-semibold flex items-center gap-1">
                    <Flame className="w-3 h-3" /> Offre Fondateur · accès à vie
                  </p>
                  <p className="text-xs text-white/25">Expire le 30 avril 2026</p>
                </div>
              )}
            </div>

            <ul className="space-y-2.5 mb-8 flex-1">
              {PRO_FEATURES.map((f) => (
                <li key={f.label} className="flex items-center gap-2.5 text-sm text-white/70">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  {f.label}
                </li>
              ))}
            </ul>

            <Link
              href="/dashboard/billing"
              className={cn(
                "w-full py-3 rounded-xl text-sm font-bold text-center text-white transition-all",
                interval === "lifetime"
                  ? "bg-amber-500 hover:bg-amber-400 shadow-[0_0_20px_rgba(245,158,11,0.3)]"
                  : "bg-indigo-600 hover:bg-indigo-500 shadow-[0_0_20px_rgba(99,102,241,0.3)]"
              )}
            >
              {interval === "lifetime" ? "Obtenir l'accès à vie" : "Passer à Pro"}
            </Link>
          </motion.div>

          {/* Business */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="relative rounded-2xl p-7 border border-violet-500/40 bg-violet-600/8 flex flex-col"
          >
            <div className="mb-6">
              <div className="flex items-center gap-2 mb-3">
                <Globe className="w-4 h-4 text-violet-400" />
                <p className="text-sm font-semibold text-violet-300">Business</p>
              </div>
              <div className="flex items-end gap-1.5">
                <span className="text-4xl font-black text-white">Sur devis</span>
              </div>
              <p className="text-xs text-white/25 mt-1">Contactez-nous pour un tarif personnalisé</p>
            </div>

            <ul className="space-y-2.5 mb-8 flex-1">
              {BUSINESS_FEATURES.map((f) => (
                <li key={f.label} className="flex items-center gap-2.5 text-sm text-white/70">
                  <Check className="w-4 h-4 text-violet-400 shrink-0 mt-0.5" />
                  {f.label}
                </li>
              ))}
            </ul>

            <div className="flex flex-col gap-3">
              <a
                href="https://wa.me/221762301483?text=Bonjour%2C+je+suis+int%C3%A9ress%C3%A9+par+le+Plan+Business+Portflow+%28domaine+custom%29"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 rounded-xl text-sm font-bold text-center bg-[#25D366] hover:bg-[#1ebe5d] text-white transition-all flex items-center justify-center gap-2"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                WhatsApp
              </a>
              <a
                href="mailto:contact@portflow.app?subject=Plan Business - Domaine custom"
                className="w-full py-3 rounded-xl text-sm font-semibold text-center border border-white/10 text-white/50 hover:text-white hover:border-white/25 hover:bg-white/5 transition-all flex items-center justify-center gap-2"
              >
                <Mail className="w-4 h-4" />
                contact@portflow.app
              </a>
            </div>
          </motion.div>

        </div>

        <p className="text-center text-white/20 text-xs mt-8">
          Aucune carte requise pour le plan gratuit · Résiliable à tout moment · Paiement sécurisé par PayTech SN (Orange Money, Wave, etc.)
        </p>
      </div>
    </section>
  )
}
