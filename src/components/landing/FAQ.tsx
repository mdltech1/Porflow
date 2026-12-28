"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Plus, Minus } from "lucide-react"

const FAQS = [
  {
    q: "Portflow est-il gratuit ?",
    a: "Oui, Portflow est entièrement gratuit. Créez votre compte, choisissez votre template et publiez votre portfolio — sans carte bancaire, sans limite.",
  },
  {
    q: "Ai-je besoin de compétences techniques pour utiliser Portflow ?",
    a: "Aucune compétence technique n'est requise. Portflow est conçu pour être utilisé par n'importe qui — étudiants, professionnels, créatifs. Si vous savez remplir un formulaire, vous pouvez créer un portfolio.",
  },
  {
    q: "Puis-je changer de template après la création ?",
    a: "Oui, vous pouvez changer de template à tout moment depuis votre tableau de bord, sans perdre vos données. Tous les templates sont disponibles librement.",
  },
  {
    q: "Comment fonctionne l'export CV PDF ?",
    a: "En un clic depuis votre tableau de bord, Portflow génère un CV professionnel en PDF à partir de vos données : expériences, compétences, projets et formation. Il est prêt à être envoyé à un recruteur.",
  },
  {
    q: "Puis-je utiliser mon propre nom de domaine ?",
    a: "Oui, votre portfolio peut être accessible via votre propre domaine (ex: votreprenom.com). Contactez-nous sur WhatsApp pour en savoir plus — nous gérons toute la configuration DNS pour vous.",
  },
  {
    q: "Mes données sont-elles en sécurité ?",
    a: "Oui. Toutes vos données sont chiffrées, hébergées sur des serveurs sécurisés et ne sont jamais vendues à des tiers. Vous pouvez supprimer votre compte et toutes vos données à tout moment depuis les paramètres.",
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
          <p className="mt-4 text-white/55 max-w-md mx-auto">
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
                    <p className="px-6 pb-5 text-sm text-white/55 leading-relaxed border-t border-white/5 pt-4">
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
          className="text-center text-sm text-white/55 mt-10"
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
