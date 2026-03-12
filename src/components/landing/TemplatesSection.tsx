"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"

const TEMPLATES = [
  {
    id: "minimal",
    name: "Minimal",
    desc: "Épuré, typographique, élégant",
    tag: "Populaire",
    preview: {
      bg: "bg-white",
      accent: "#4F46E5",
      lines: ["bg-gray-900", "bg-gray-300", "bg-gray-200"],
    },
  },
  {
    id: "developer",
    name: "Développeur",
    desc: "Dark mode, terminal, code",
    tag: "Tech",
    preview: {
      bg: "bg-gray-950",
      accent: "#10B981",
      lines: ["bg-emerald-400", "bg-emerald-900", "bg-gray-800"],
    },
  },
  {
    id: "creative",
    name: "Créatif",
    desc: "Couleurs, gradients, animations",
    tag: "Design",
    preview: {
      bg: "bg-linear-to-br from-purple-100 to-pink-100",
      accent: "#8B5CF6",
      lines: ["bg-purple-500", "bg-pink-400", "bg-purple-200"],
    },
  },
  {
    id: "business",
    name: "Business",
    desc: "Professionnel, sérieux, corporate",
    tag: "Pro",
    preview: {
      bg: "bg-slate-50",
      accent: "#1D4ED8",
      lines: ["bg-slate-800", "bg-blue-600", "bg-slate-200"],
    },
  },
  {
    id: "artist",
    name: "Artiste",
    desc: "Galerie, cinématique, visuel",
    tag: "Créatif",
    preview: {
      bg: "bg-amber-50",
      accent: "#D97706",
      lines: ["bg-amber-800", "bg-amber-500", "bg-amber-200"],
    },
  },
]

export function TemplatesSection() {
  const [active, setActive] = useState(0)

  return (
    <section id="templates" className="bg-[#0A0A0F] py-28 border-t border-white/5">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-xs font-semibold text-indigo-400 uppercase tracking-widest mb-3">Templates</p>
          <h2 className="text-4xl sm:text-5xl font-bold text-white">
            5 designs <span className="text-transparent bg-clip-text bg-linear-to-r from-indigo-400 to-violet-400">premium</span>
          </h2>
          <p className="mt-4 text-white/40 max-w-xl mx-auto">
            Chaque template est pensé pour un profil différent. Choisissez celui qui vous ressemble.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-[280px_1fr] gap-8">
          {/* Sidebar */}
          <div className="space-y-2">
            {TEMPLATES.map((t, i) => (
              <button key={t.id} onClick={() => setActive(i)}
                className={cn(
                  "w-full flex items-start gap-3 p-4 rounded-xl border text-left transition-all",
                  active === i
                    ? "bg-white/8 border-white/15 shadow-[0_0_20px_rgba(99,102,241,0.1)]"
                    : "border-transparent hover:bg-white/4"
                )}>
                <div>
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="text-sm font-semibold text-white/80">{t.name}</span>
                    <span className="text-[10px] px-1.5 py-0.5 rounded-md bg-indigo-500/15 text-indigo-400">{t.tag}</span>
                  </div>
                  <p className="text-xs text-white/30">{t.desc}</p>
                </div>
              </button>
            ))}
          </div>

          {/* Preview */}
          <motion.div
            key={active}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.2 }}
            className="rounded-2xl border border-white/10 overflow-hidden shadow-2xl"
          >
            {/* Browser chrome */}
            <div className="bg-white/5 border-b border-white/8 px-4 py-2.5 flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500/60" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
              <div className="w-3 h-3 rounded-full bg-green-500/60" />
              <div className="flex-1 mx-4 bg-white/5 rounded-md px-3 py-1 text-center">
                <span className="text-xs text-white/25 font-mono">portflow.site/jean-dupont</span>
              </div>
            </div>

            {/* Mock portfolio */}
            <div className={cn("h-72 relative overflow-hidden", TEMPLATES[active].preview.bg)}>
              <div className="absolute inset-0 flex flex-col justify-center px-10 gap-3">
                {/* Header */}
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center text-white text-lg font-bold"
                    style={{ backgroundColor: TEMPLATES[active].preview.accent }}>J</div>
                  <div className="space-y-1.5">
                    <div className={cn("h-3 w-28 rounded-full", TEMPLATES[active].preview.lines[0])} />
                    <div className={cn("h-2 w-20 rounded-full opacity-60", TEMPLATES[active].preview.lines[1])} />
                  </div>
                </div>
                {/* Content lines */}
                <div className="space-y-2 mt-2">
                  <div className={cn("h-2 w-3/4 rounded-full opacity-40", TEMPLATES[active].preview.lines[2])} />
                  <div className={cn("h-2 w-1/2 rounded-full opacity-30", TEMPLATES[active].preview.lines[2])} />
                  <div className={cn("h-2 w-2/3 rounded-full opacity-20", TEMPLATES[active].preview.lines[2])} />
                </div>
                {/* Cards row */}
                <div className="flex gap-2 mt-2">
                  {[40, 55, 45].map((w, i) => (
                    <div key={i} className="h-14 rounded-xl border border-current/10 flex-1 opacity-30"
                      style={{ backgroundColor: TEMPLATES[active].preview.accent + "20" }} />
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="text-center mt-10">
          <Link href="/signup"
            className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm transition-all shadow-[0_0_30px_rgba(99,102,241,0.3)]">
            Utiliser ce template
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  )
}
