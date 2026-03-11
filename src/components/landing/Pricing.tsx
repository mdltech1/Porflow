"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"
import { cn } from "@/lib/utils"

const PLANS = [
  {
    name: "Gratuit",
    price: "0€",
    period: "pour toujours",
    description: "Pour démarrer",
    features: [
      "1 portfolio",
      "5 projets maximum",
      "Sous-domaine portflow.site",
      "3 templates",
      "Analytics basiques",
    ],
    cta: "Commencer gratuitement",
    href: "/signup",
    featured: false,
  },
  {
    name: "Pro",
    price: "9€",
    period: "par mois",
    description: "Pour les professionnels",
    features: [
      "1 portfolio",
      "Projets illimités",
      "Domaine personnalisé",
      "5 templates",
      "Analytics avancées",
      "Suppression branding",
    ],
    cta: "Commencer l'essai Pro",
    href: "/signup?plan=pro",
    featured: true,
  },
  {
    name: "Business",
    price: "29€",
    period: "par mois",
    description: "Pour les équipes",
    features: [
      "Portfolios illimités",
      "Projets illimités",
      "Domaines personnalisés",
      "Tous les templates",
      "Analytics avancées",
      "Support prioritaire",
    ],
    cta: "Contacter l'équipe",
    href: "/signup?plan=business",
    featured: false,
  },
]

export function Pricing() {
  return (
    <section className="py-24 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
            Des tarifs simples et transparents
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mt-3 text-lg">
            Commencez gratuitement, évoluez selon vos besoins
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {PLANS.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className={cn(
                "bg-white dark:bg-gray-800 rounded-2xl p-7 border shadow-sm flex flex-col",
                plan.featured && "border-indigo-600 shadow-indigo-100 dark:shadow-none relative"
              )}
            >
              {plan.featured && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-indigo-600 text-white text-xs font-semibold px-4 py-1 rounded-full">
                  Populaire
                </div>
              )}

              <div className="mb-6">
                <h3 className="font-bold text-lg text-gray-900 dark:text-white">{plan.name}</h3>
                <p className="text-muted-foreground text-sm mt-0.5">{plan.description}</p>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-4xl font-bold text-gray-900 dark:text-white">{plan.price}</span>
                  <span className="text-muted-foreground text-sm">/{plan.period}</span>
                </div>
              </div>

              <ul className="space-y-3 flex-1 mb-7">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2.5 text-sm text-gray-700 dark:text-gray-300">
                    <Check className="w-4 h-4 text-indigo-600 shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>

              <Button
                asChild
                className={cn(
                  "w-full rounded-xl",
                  plan.featured
                    ? "bg-indigo-600 hover:bg-indigo-700"
                    : "variant-outline"
                )}
                variant={plan.featured ? "default" : "outline"}
              >
                <Link href={plan.href}>{plan.cta}</Link>
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
