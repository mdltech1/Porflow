"use client"

import { motion } from "framer-motion"
import { UserCircle, Palette, Share2 } from "lucide-react"

const STEPS = [
  {
    number: "01",
    icon: UserCircle,
    title: "Créez votre profil",
    desc: "Ajoutez vos infos, vos projets, vos compétences. En 5 minutes, votre contenu est prêt.",
    color: "from-indigo-500/20 to-violet-500/20",
    border: "border-indigo-500/20",
    iconColor: "text-indigo-400",
  },
  {
    number: "02",
    icon: Palette,
    title: "Choisissez un design",
    desc: "5 templates premium, couleurs personnalisables, polices modernes. Un résultat professionnel garanti.",
    color: "from-violet-500/20 to-pink-500/20",
    border: "border-violet-500/20",
    iconColor: "text-violet-400",
  },
  {
    number: "03",
    icon: Share2,
    title: "Publiez et partagez",
    desc: "Un clic pour publier. Partagez votre URL, mesurez vos visites, impressionnez vos recruteurs.",
    color: "from-emerald-500/20 to-teal-500/20",
    border: "border-emerald-500/20",
    iconColor: "text-emerald-400",
  },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-[#0A0A0F] py-28">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="text-xs font-semibold text-indigo-400 uppercase tracking-widest mb-3">Comment ça marche</p>
          <h2 className="text-4xl sm:text-5xl font-bold text-white leading-tight">
            Prêt en <span className="text-transparent bg-clip-text bg-linear-to-r from-indigo-400 to-violet-400">5 minutes</span>
          </h2>
          <p className="mt-4 text-white/40 max-w-xl mx-auto">
            Pas de code. Pas de design complexe. Juste votre contenu, sublimé.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 relative">
          {/* Connector lines */}
          <div className="hidden md:block absolute top-10 left-[33%] right-[33%] h-px bg-linear-to-r from-indigo-500/30 via-violet-500/30 to-transparent" />

          {STEPS.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className={`relative p-7 rounded-2xl bg-linear-to-br ${step.color} border ${step.border} group hover:scale-[1.02] transition-transform duration-300`}
            >
              <div className="flex items-start justify-between mb-5">
                <div className="w-11 h-11 rounded-xl bg-white/5 flex items-center justify-center border border-white/8">
                  <step.icon className={`w-5 h-5 ${step.iconColor}`} />
                </div>
                <span className="text-4xl font-black text-white/5 select-none">{step.number}</span>
              </div>
              <h3 className="text-lg font-bold text-white mb-2">{step.title}</h3>
              <p className="text-sm text-white/40 leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
