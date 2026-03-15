"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight, Star } from "lucide-react"

const AVATARS = [
  "https://i.pravatar.cc/40?img=1",
  "https://i.pravatar.cc/40?img=2",
  "https://i.pravatar.cc/40?img=3",
  "https://i.pravatar.cc/40?img=4",
  "https://i.pravatar.cc/40?img=5",
]

const FLOATING_CARDS = [
  { label: "Thomas Bernard", role: "Lead Designer · Figma", views: "2.4k vues", color: "from-violet-500 to-purple-600", delay: 0 },
  { label: "Camille Roy", role: "Full-Stack Dev · React", views: "1.8k vues", color: "from-blue-500 to-cyan-500", delay: 0.15 },
  { label: "Marc Leblanc", role: "Product Manager", views: "3.1k vues", color: "from-emerald-500 to-teal-500", delay: 0.3 },
]

export function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-[#0A0A0F]">
      {/* Grid background */}
      <div className="absolute inset-0"
        style={{
          backgroundImage: `linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px),
                            linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Glow orbs */}
      <div className="absolute top-1/4 left-1/4 w-125 h-125 rounded-full opacity-20 blur-[120px]"
        style={{ background: "radial-gradient(circle, #6366f1, transparent)" }} />
      <div className="absolute bottom-1/4 right-1/4 w-100 h-100 rounded-full opacity-15 blur-[100px]"
        style={{ background: "radial-gradient(circle, #8b5cf6, transparent)" }} />

      <div className="relative max-w-7xl mx-auto px-6 py-24 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-sm text-white/70 mb-8"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Nouveau · Templates IA disponibles
              <ArrowRight className="w-3.5 h-3.5" />
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-5xl sm:text-6xl xl:text-7xl font-bold text-white leading-[1.05] tracking-tight"
            >
              Votre portfolio,{" "}
              <span className="text-transparent bg-clip-text bg-linear-to-r from-indigo-400 via-violet-400 to-purple-400">
                inoubliable
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-8 text-lg text-white/50 leading-relaxed max-w-lg"
            >
              Créez un portfolio qui se démarque en 5 minutes.
              Design premium, animations fluides, analytics intégrés.
              Sans une ligne de code.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-10 flex flex-wrap gap-4"
            >
              <Link href="/signup"
                className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm transition-all shadow-[0_0_30px_rgba(99,102,241,0.4)] hover:shadow-[0_0_45px_rgba(99,102,241,0.65)]"
              >
                Créer mon portfolio — gratuit
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>
              <Link href="#templates"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl border border-white/10 text-white/70 hover:text-white hover:border-white/20 hover:bg-white/5 font-medium text-sm transition-all"
              >
                Voir les templates
              </Link>
            </motion.div>

            {/* Social proof */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-10 flex items-center gap-4"
            >
              <div className="flex -space-x-2">
                {AVATARS.map((src, i) => (
                  <img key={`${src}-${i}`} src={src} alt="" className="w-8 h-8 rounded-full border-2 border-[#0A0A0F] object-cover" />
                ))}
              </div>
              <div>
                <div className="flex items-center gap-0.5">
                  {[1, 2, 3, 4, 5].map((num) => <Star key={`hero-star-${num}`} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />)}
                </div>
                <p className="text-xs text-white/40 mt-0.5">+2 400 portfolios créés ce mois</p>
              </div>
            </motion.div>
          </div>

          {/* Right — Floating portfolio cards */}
          <div className="relative h-120 hidden lg:block">
            {FLOATING_CARDS.map((card, i) => (
              <motion.div
                key={`${card.label}-${i}`}
                initial={{ opacity: 0, x: 60 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.4 + card.delay }}
                className="absolute w-72"
                style={{ top: `${i * 145}px`, right: i % 2 === 0 ? "0" : "70px" }}
              >
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 5 + i * 0.8, repeat: Infinity, ease: "easeInOut" }}
                  className="bg-white/6 backdrop-blur-xl border border-white/10 rounded-2xl p-4 shadow-2xl"
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-xl bg-linear-to-br ${card.color} flex items-center justify-center text-white font-bold shrink-0`}>
                      {card.label[0]}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-white text-sm font-semibold truncate">{card.label}</p>
                      <p className="text-white/40 text-xs truncate">{card.role}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-emerald-400 text-xs font-semibold">{card.views}</p>
                      <p className="text-white/30 text-xs">ce mois</p>
                    </div>
                  </div>
                  <div className="mt-3 space-y-1.5">
                    <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                      <div className={`h-full bg-linear-to-r ${card.color} rounded-full`} style={{ width: `${65 + i * 12}%` }} />
                    </div>
                    <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                      <div className={`h-full bg-linear-to-r ${card.color} rounded-full opacity-50`} style={{ width: `${42 + i * 10}%` }} />
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-px bg-white/5 rounded-2xl overflow-hidden border border-white/5"
        >
          {[
            { value: "2 400+", label: "Portfolios actifs" },
            { value: "5 min", label: "Temps de création" },
            { value: "5", label: "Templates premium" },
            { value: "100%", label: "Sans code" },
          ].map((s) => (
            <div key={s.label} className="bg-white/2 px-6 py-5 text-center hover:bg-white/4 transition-colors">
              <p className="text-2xl font-bold text-white">{s.value}</p>
              <p className="text-xs text-white/40 mt-1">{s.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
