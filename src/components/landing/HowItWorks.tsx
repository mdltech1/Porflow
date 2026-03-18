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
    glow: "rgba(99,102,241,0.15)",
    iconColor: "text-indigo-400",
    iconBg: "bg-indigo-500/10",
  },
  {
    number: "02",
    icon: Palette,
    title: "Choisissez un design",
    desc: "12 templates premium, couleurs personnalisables, polices modernes. Un résultat professionnel garanti.",
    color: "from-violet-500/20 to-pink-500/20",
    border: "border-violet-500/20",
    glow: "rgba(139,92,246,0.15)",
    iconColor: "text-violet-400",
    iconBg: "bg-violet-500/10",
  },
  {
    number: "03",
    icon: Share2,
    title: "Publiez et partagez",
    desc: "Un clic pour publier. Partagez votre URL, mesurez vos visites, impressionnez vos recruteurs.",
    color: "from-emerald-500/20 to-teal-500/20",
    border: "border-emerald-500/20",
    glow: "rgba(16,185,129,0.15)",
    iconColor: "text-emerald-400",
    iconBg: "bg-emerald-500/10",
  },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-[#0A0A0F] py-28 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          animate={{ opacity: [0.05, 0.1, 0.05] }}
          transition={{ duration: 6, repeat: Infinity }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] rounded-full blur-[100px]"
          style={{ background: "radial-gradient(ellipse, #6366f1, transparent)" }}
        />
      </div>

      <div className="max-w-6xl mx-auto px-6 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-16"
        >
          <p className="text-xs font-semibold text-indigo-400 uppercase tracking-widest mb-3">Comment ça marche</p>
          <h2 className="text-4xl sm:text-5xl font-bold text-white leading-tight">
            Prêt en{" "}
            <span className="text-transparent bg-clip-text bg-linear-to-r from-indigo-400 to-violet-400">
              5 minutes
            </span>
          </h2>
          <p className="mt-4 text-white/40 max-w-xl mx-auto">
            Pas de code. Pas de design complexe. Juste votre contenu, sublimé.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 relative">
          {/* Animated connector line */}
          <div className="hidden md:block absolute top-10 left-[33%] right-[33%] h-px overflow-hidden">
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.4, ease: "easeInOut" }}
              style={{ transformOrigin: "left" }}
              className="h-full bg-linear-to-r from-indigo-500/50 via-violet-500/50 to-pink-500/30"
            />
          </div>

          {STEPS.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -6, boxShadow: `0 20px 40px ${step.glow}` }}
              className={`relative p-7 rounded-2xl bg-linear-to-br ${step.color} border ${step.border} transition-all duration-300 cursor-default`}
            >
              {/* Step number watermark */}
              <span className="absolute bottom-4 right-5 text-6xl font-black text-white/4 select-none pointer-events-none">
                {step.number}
              </span>

              <div className="flex items-start justify-between mb-6">
                <motion.div
                  whileHover={{ rotate: [0, -10, 10, 0], scale: 1.1 }}
                  transition={{ duration: 0.4 }}
                  className={`w-12 h-12 rounded-xl ${step.iconBg} flex items-center justify-center border border-white/8`}
                >
                  <step.icon className={`w-6 h-6 ${step.iconColor}`} />
                </motion.div>

                {/* Dot indicator */}
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.15, type: "spring", stiffness: 300 }}
                  className={`w-2.5 h-2.5 rounded-full ${step.iconColor.replace("text-", "bg-")} opacity-60`}
                />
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
