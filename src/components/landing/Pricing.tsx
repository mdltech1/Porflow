"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import { Check, Zap, Crown } from "lucide-react"
import { cn } from "@/lib/utils"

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

const PRO_FEATURES: { label: string; soon?: boolean }[] = [
  { label: "Portfolios illimités" },
  { label: "Tous les 12 templates premium" },
  { label: "Projets & compétences illimités" },
  { label: "Analytics complets (pays, appareils, sources)" },
  { label: "Export CV PDF" },
  { label: "Domaine custom", soon: true },
  { label: "Sans branding Portflow" },
  { label: "Support prioritaire" },
]

export function Pricing() {
  const [interval, setInterval] = useState<"monthly" | "yearly">("yearly")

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

          {/* Toggle */}
          <div className="inline-flex items-center gap-1 bg-white/5 rounded-xl p-1 mt-8 border border-white/8">
            <button
              onClick={() => setInterval("monthly")}
              className={cn(
                "px-5 py-2 rounded-lg text-sm font-semibold transition-all",
                interval === "monthly" ? "bg-white/10 text-white" : "text-white/40 hover:text-white/70"
              )}>
              Mensuel
            </button>
            <button
              onClick={() => setInterval("yearly")}
              className={cn(
                "px-5 py-2 rounded-lg text-sm font-semibold transition-all flex items-center gap-2",
                interval === "yearly" ? "bg-white/10 text-white" : "text-white/40 hover:text-white/70"
              )}>
              Annuel{" "}
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400">
                -22%
              </span>
            </button>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-5 max-w-3xl mx-auto">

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
                <span className="text-5xl font-black text-white">0 FCFA</span>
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
                  className="text-4xl sm:text-5xl font-black text-white"
                >
                  {interval === "yearly" ? "4 583" : "5 900"} FCFA
                </motion.span>
                <span className="text-white/30 text-sm mb-2 shrink-0">/mois</span>
              </div>
              {interval === "yearly" ? (
                <div className="mt-1 space-y-0.5">
                  <p className="text-xs text-emerald-400 font-semibold">Facturé 55 000 FCFA par an</p>
                  <p className="text-xs text-white/25">Économisez 15 800 FCFA par rapport au mensuel</p>
                </div>
              ) : (
                <div className="mt-1 space-y-0.5">
                  <p className="text-xs text-white/40 font-semibold">Facturé 5 900 FCFA par mois</p>
                  <p className="text-xs text-white/25">Sans engagement · résiliable à tout moment</p>
                </div>
              )}
            </div>

            <ul className="space-y-2.5 mb-8 flex-1">
              {PRO_FEATURES.map((f) => (
                <li key={f.label} className="flex items-center gap-2.5 text-sm text-white/70">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  {f.label}
                  {f.soon && <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-amber-500/15 text-amber-400 ml-1">Bientôt</span>}
                </li>
              ))}
            </ul>

            <Link
              href="/dashboard/billing"
              className="w-full py-3 rounded-xl text-sm font-bold text-center bg-indigo-600 hover:bg-indigo-500 text-white shadow-[0_0_20px_rgba(99,102,241,0.3)] hover:shadow-[0_0_30px_rgba(99,102,241,0.4)] transition-all"
            >
              Passer à Pro
            </Link>
          </motion.div>
        </div>

        <p className="text-center text-white/20 text-xs mt-8">
          Aucune carte requise pour le plan gratuit · Résiliable à tout moment · Paiement sécurisé par PayTech SN (Orange Money, Wave, etc.)
        </p>
      </div>
    </section>
  )
}
