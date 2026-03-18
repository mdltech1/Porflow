"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Plus, Minus } from "lucide-react"

const FAQS = [
  {
    q: "Portflow est-il vraiment gratuit ?",
    a: "Oui, le plan gratuit est disponible pour toujours sans carte bancaire. Il inclut 1 portfolio publié, 2 templates et jusqu'à 6 projets. Vous pouvez passer à Pro quand vous en avez besoin.",
  },
  {
    q: "Quels moyens de paiement acceptez-vous ?",
    a: "Nous acceptons Orange Money, Wave, Free Money, et les cartes bancaires via PayTech SN. Le paiement est 100% sécurisé et vous recevez une confirmation instantanée.",
  },
  {
    q: "Puis-je annuler mon abonnement Pro à tout moment ?",
    a: "Oui, vous pouvez résilier à tout moment depuis votre tableau de bord. Vous continuez à profiter du plan Pro jusqu'à la fin de la période payée, sans frais supplémentaires.",
  },
  {
    q: "Qu'est-ce que l'offre Lifetime Fondateur ?",
    a: "C'est une offre unique à 25 000 FCFA qui vous donne accès au plan Pro pour toujours — sans abonnement mensuel ou annuel. Elle expire le 30 avril 2026 et ne sera plus disponible après cette date.",
  },
  {
    q: "Ai-je besoin de compétences techniques pour utiliser Portflow ?",
    a: "Aucune compétence technique n'est requise. Portflow est conçu pour être utilisé par n'importe qui — étudiants, professionnels, créatifs. Si vous savez remplir un formulaire, vous pouvez créer un portfolio.",
  },
  {
    q: "Puis-je utiliser mon propre nom de domaine ?",
    a: "Oui, avec le plan Business. Votre portfolio sera accessible via votre propre domaine (ex: votreprenom.com). Contactez-nous sur WhatsApp pour en savoir plus — nous gérons toute la configuration DNS pour vous.",
  },
  {
    q: "Mes données sont-elles en sécurité ?",
    a: "Oui. Toutes vos données sont chiffrées, hébergées sur des serveurs sécurisés et ne sont jamais vendues à des tiers. Vous pouvez supprimer votre compte et toutes vos données à tout moment depuis les paramètres.",
  },
  {
    q: "Comment fonctionne l'export CV PDF ?",
    a: "En un clic depuis votre tableau de bord (plan Pro uniquement), Portflow génère un CV professionnel en PDF à partir de vos données : expériences, compétences, projets et formation. Il est prêt à être envoyé à un recruteur.",
  },
]

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section className="bg-[#0A0A0F] py-28 border-t border-white/5">
      <div className="max-w-3xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <p className="text-xs font-semibold text-indigo-400 uppercase tracking-widest mb-3">FAQ</p>
          <h2 className="text-4xl sm:text-5xl font-bold text-white">
            Questions{" "}
            <span className="text-transparent bg-clip-text bg-linear-to-r from-indigo-400 to-violet-400">fréquentes</span>
          </h2>
          <p className="mt-4 text-white/40 max-w-md mx-auto">
            Tout ce que vous devez savoir avant de commencer.
          </p>
        </motion.div>

        <div className="space-y-2">
          {FAQS.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="rounded-2xl border border-white/8 overflow-hidden"
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left hover:bg-white/3 transition-colors"
              >
                <span className="text-sm font-semibold text-white">{faq.q}</span>
                <span className="shrink-0 w-6 h-6 rounded-full bg-white/6 flex items-center justify-center">
                  {open === i
                    ? <Minus className="w-3 h-3 text-indigo-400" />
                    : <Plus className="w-3 h-3 text-white/40" />
                  }
                </span>
              </button>

              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <p className="px-6 pb-5 text-sm text-white/50 leading-relaxed border-t border-white/5 pt-4">
                      {faq.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-sm text-white/30 mt-10"
        >
          Vous avez une autre question ?{" "}
          <a
            href="https://wa.me/221762301483"
            target="_blank"
            rel="noopener noreferrer"
            className="text-indigo-400 hover:text-indigo-300 transition-colors"
          >
            Contactez-nous sur WhatsApp
          </a>
        </motion.p>
      </div>
    </section>
  )
}
