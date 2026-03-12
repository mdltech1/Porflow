"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { Check, Zap } from "lucide-react"
import { cn } from "@/lib/utils"

const PLANS = [
  {
    name: "Gratuit",
    price: "0€",
    period: "pour toujours",
    desc: "Pour démarrer sans risque",
    cta: "Commencer gratuitement",
    ctaHref: "/signup",
    highlight: false,
    features: [
      "1 portfolio publié",
      "5 templates premium",
      "Analytics de base",
      "URL portflow.site/username",
      "Sous-domaine Portflow",
    ],
    missing: ["Domaine custom", "Analytics avancés", "Suppression branding"],
  },
  {
    name: "Pro",
    price: "9€",
    period: "par mois",
    desc: "Pour les professionnels sérieux",
    cta: "Essayer Pro — 14 jours gratuits",
    ctaHref: "/signup",
    highlight: true,
    badge: "Populaire",
    features: [
      "Portfolios illimités",
      "5 templates premium",
      "Analytics avancés",
      "Domaine custom",
      "Sans branding Portflow",
      "Support prioritaire",
    ],
    missing: [],
  },
]

export function Pricing() {
  return (
    <section id="pricing" className="bg-[#0A0A0F] py-28 border-t border-white/5">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-xs font-semibold text-indigo-400 uppercase tracking-widest mb-3">Tarifs</p>
          <h2 className="text-4xl sm:text-5xl font-bold text-white">
            Simple et <span className="text-transparent bg-clip-text bg-linear-to-r from-indigo-400 to-violet-400">transparent</span>
          </h2>
          <p className="mt-4 text-white/40 max-w-md mx-auto">
            Commencez gratuitement. Passez à Pro quand vous êtes prêt.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {PLANS.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={cn(
                "relative rounded-2xl p-7 border flex flex-col",
                plan.highlight
                  ? "bg-indigo-600/10 border-indigo-500/40 shadow-[0_0_40px_rgba(99,102,241,0.15)]"
                  : "bg-white/3 border-white/8"
              )}
            >
              {plan.badge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-indigo-600 text-white text-xs font-semibold shadow-lg">
                    <Zap className="w-3 h-3" /> {plan.badge}
                  </span>
                </div>
              )}

              <div className="mb-6">
                <p className="text-sm font-semibold text-white/60">{plan.name}</p>
                <div className="flex items-end gap-1.5 mt-1.5">
                  <span className="text-4xl font-black text-white">{plan.price}</span>
                  <span className="text-white/30 text-sm mb-1.5">{plan.period}</span>
                </div>
                <p className="text-xs text-white/30 mt-1">{plan.desc}</p>
              </div>

              <ul className="space-y-2.5 mb-8 flex-1">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-white/60">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    {f}
                  </li>
                ))}
                {plan.missing.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-white/20 line-through">
                    <Check className="w-4 h-4 text-white/15 shrink-0 mt-0.5" />
                    {f}
                  </li>
                ))}
              </ul>

              <Link href={plan.ctaHref}
                className={cn(
                  "w-full py-2.5 rounded-xl text-sm font-semibold text-center transition-all",
                  plan.highlight
                    ? "bg-indigo-600 hover:bg-indigo-500 text-white shadow-[0_0_20px_rgba(99,102,241,0.3)]"
                    : "border border-white/10 text-white/60 hover:text-white hover:border-white/20 hover:bg-white/5"
                )}>
                {plan.cta}
              </Link>
            </motion.div>
          ))}
        </div>

        <p className="text-center text-white/20 text-xs mt-8">
          Aucune carte bancaire requise pour le plan gratuit · Résiliable à tout moment
        </p>
      </div>
    </section>
  )
}
