"use client"

import { motion } from "framer-motion"
import { UserCircle, Palette, Globe } from "lucide-react"

const STEPS = [
  {
    icon: UserCircle,
    title: "1. Créez votre compte",
    desc: "Inscrivez-vous en 30 secondes avec votre email, Google ou GitHub.",
  },
  {
    icon: Palette,
    title: "2. Personnalisez",
    desc: "Choisissez un template, ajoutez vos projets et compétences, ajustez les couleurs.",
  },
  {
    icon: Globe,
    title: "3. Publiez",
    desc: "Votre portfolio est en ligne sur portflow.site/votre-nom, prêt à être partagé.",
  },
]

export function HowItWorks() {
  return (
    <section className="py-24 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
            Comment ça marche ?
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mt-3 text-lg">
            De l&apos;inscription à la publication en moins de 5 minutes
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {STEPS.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-sm border text-center"
            >
              <div className="w-16 h-16 rounded-2xl bg-indigo-100 dark:bg-indigo-900 flex items-center justify-center mx-auto mb-5">
                <step.icon className="w-8 h-8 text-indigo-600 dark:text-indigo-400" />
              </div>
              <h3 className="font-bold text-xl text-gray-900 dark:text-white mb-3">{step.title}</h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
