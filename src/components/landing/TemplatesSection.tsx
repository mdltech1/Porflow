"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Link from "next/link"
import { ArrowRight, Maximize2, ExternalLink, ChevronLeft, Lock } from "lucide-react"
import { FREE_TEMPLATES } from "@/lib/plan-limits"
import { PortfolioTemplate } from "@/components/templates"
import { DEMO_DATA } from "@/lib/template-demo-data"

const TEMPLATES = [
  { id: "minimal",      name: "Minimal",      tag: "Épuré",         color: "#7C3AED", tagColor: "bg-violet-500/15 text-violet-300" },
  { id: "creative",     name: "Créatif",      tag: "Tendance",      color: "#DB2777", tagColor: "bg-pink-500/15 text-pink-300" },
  { id: "business",     name: "Business",     tag: "Professionnel", color: "#1D4ED8", tagColor: "bg-blue-500/15 text-blue-300" },
  { id: "developer",    name: "Développeur",  tag: "Technique",     color: "#10B981", tagColor: "bg-emerald-500/15 text-emerald-300" },
  { id: "artist",       name: "Artiste",      tag: "Visuel",        color: "#F59E0B", tagColor: "bg-amber-500/15 text-amber-300" },
  { id: "consultant",   name: "Consultant",   tag: "Services",      color: "#4F46E5", tagColor: "bg-indigo-500/15 text-indigo-300" },
  { id: "founder",      name: "Founder",      tag: "Startup",       color: "#10B981", tagColor: "bg-emerald-500/15 text-emerald-300" },
  { id: "photographer", name: "Photographe",  tag: "Galerie",       color: "#E5E7EB", tagColor: "bg-white/10 text-white/50" },
  { id: "academic",     name: "Académique",   tag: "Recherche",     color: "#1E3A5F", tagColor: "bg-blue-900/30 text-blue-300" },
  { id: "video",        name: "Vidéaste",     tag: "Cinéma",        color: "#EF4444", tagColor: "bg-red-500/15 text-red-300" },
  { id: "designer",     name: "Designer",     tag: "Bento",         color: "#7C3AED", tagColor: "bg-violet-500/15 text-violet-300" },
  { id: "agency",       name: "Agence",       tag: "Éditorial",     color: "#000000", tagColor: "bg-white/8 text-white/40" },
]

function TemplatePreview({ id, scale = 0.4 }: { id: string; scale?: number }) {
  const data = DEMO_DATA[id]
  if (!data) return null
  return (
    <div
      className="absolute top-0 left-0 origin-top-left pointer-events-none"
      style={{ width: `${100 / scale}%`, height: `${100 / scale}%`, transform: `scale(${scale})` }}
    >
      <PortfolioTemplate data={data} />
    </div>
  )
}

export function TemplatesSection() {
  const [active, setActive] = useState("minimal")
  const [fullscreen, setFullscreen] = useState<string | null>(null)

  const activeTemplate = TEMPLATES.find(t => t.id === active)!
  const activeData = DEMO_DATA[active]

  // Fermer avec Escape
  useEffect(() => {
    if (!fullscreen) return
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") setFullscreen(null) }
    window.addEventListener("keydown", handler)
    return () => window.removeEventListener("keydown", handler)
  }, [fullscreen])

  return (
    <section id="templates" className="py-32 bg-[#0A0A0F]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-xs font-bold uppercase tracking-widest text-indigo-400 mb-4">Templates</p>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
            {"12 designs, "}
            <span className="text-transparent bg-clip-text bg-linear-to-r from-indigo-400 to-violet-400">
              choisissez le vôtre
            </span>
          </h2>
          <p className="text-white/40 max-w-lg mx-auto">
            {"Chaque template est entièrement personnalisable. Couleur, police, sections — tout s'adapte à votre identité."}
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-[240px_1fr] gap-8 items-start">
          {/* Template list */}
          <div className="space-y-1 max-h-135 overflow-y-auto pr-1">
            {TEMPLATES.map((t) => {
              const isPro = !FREE_TEMPLATES.includes(t.id)
              return (
                <motion.button
                  key={t.id}
                  onClick={() => setActive(t.id)}
                  whileHover={{ x: 4 }}
                  className={[
                    "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-all",
                    active === t.id ? "bg-white/8 border border-white/10" : "hover:bg-white/4 border border-transparent"
                  ].join(" ")}
                >
                  <div className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: t.color }} />
                  <p className={["flex-1 text-sm font-semibold", active === t.id ? "text-white" : "text-white/50"].join(" ")}>{t.name}</p>
                  {isPro
                    ? <span className="flex items-center gap-1 text-[10px] font-bold px-2 py-1 rounded-lg bg-indigo-500/15 text-indigo-300"><Lock className="w-2.5 h-2.5" />Pro</span>
                    : <span className={["text-[10px] font-bold px-2 py-1 rounded-lg", t.tagColor].join(" ")}>{t.tag}</span>
                  }
                </motion.button>
              )
            })}
            <div className="pt-4">
              <Link href="/signup"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-bold transition-all shadow-[0_0_20px_rgba(99,102,241,0.3)]">
                Commencer gratuitement
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Preview window */}
          <motion.div
            key={active}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
          >
            <div className="bg-[#1a1a2e] border border-white/10 rounded-2xl overflow-hidden shadow-2xl">
              {/* Browser bar */}
              <div className="flex items-center gap-3 px-4 py-3 border-b border-white/8 bg-[#13131f]">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-[#ff5f56]" />
                  <div className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
                  <div className="w-3 h-3 rounded-full bg-[#27c93f]" />
                </div>
                <div className="flex-1 flex justify-center">
                  <div className="bg-white/5 border border-white/8 rounded-lg px-6 py-1.5 text-xs text-white/30 font-mono">
                    portflow.site/demo
                  </div>
                </div>
                <button
                  onClick={() => setFullscreen(active)}
                  className="text-white/20 hover:text-white/60 transition-colors p-1 rounded-lg hover:bg-white/5"
                >
                  <Maximize2 className="w-4 h-4" />
                </button>
              </div>

              {/* Template render at scale */}
              <div className="relative overflow-hidden bg-white" style={{ height: "520px" }}>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active}
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="absolute inset-0"
                  >
                    <TemplatePreview id={active} scale={0.4} />
                  </motion.div>
                </AnimatePresence>

                {/* Overlay flou pour les templates Pro */}
                {!FREE_TEMPLATES.includes(active) && (
                  <motion.div
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                    className="absolute inset-0 flex flex-col items-center justify-center gap-4 z-10"
                    style={{ backdropFilter: "blur(12px)", background: "rgba(10,10,15,0.55)" }}
                  >
                    <div className="w-12 h-12 rounded-2xl bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center">
                      <Lock className="w-6 h-6 text-indigo-300" />
                    </div>
                    <div className="text-center">
                      <p className="text-white font-bold text-lg">Template Pro</p>
                      <p className="text-white/40 text-sm mt-1">Disponible dès 5 900 FCFA/mois</p>
                    </div>
                    <Link href="/signup"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-bold transition-all shadow-[0_0_20px_rgba(99,102,241,0.4)]">
                      Débloquer tous les templates
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </motion.div>
                )}

                {/* Fade bottom */}
                <div
                  className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
                  style={{ background: "linear-gradient(to top, rgba(26,26,46,0.92), transparent)" }}
                />

                {/* Bottom CTA */}
                <div className="absolute bottom-0 left-0 right-0 p-4 flex items-center justify-between">
                  <div>
                    <p className="text-white text-sm font-bold">{activeTemplate.name}</p>
                    <p className="text-white/40 text-xs">{activeData?.user.profession}</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setFullscreen(active)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-medium transition-all backdrop-blur-sm"
                    >
                      <Maximize2 className="w-3.5 h-3.5" />
                      Voir en grand
                    </button>
                    <Link
                      href={`/signup?template=${active}`}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-white text-xs font-bold"
                      style={{ backgroundColor: activeTemplate.color }}
                    >
                      Utiliser
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between mt-3 px-1">
              <div className="flex items-center gap-2">
                <span className={["text-xs font-bold px-2.5 py-1 rounded-lg", activeTemplate.tagColor].join(" ")}>
                  {activeTemplate.tag}
                </span>
                <span className="text-white/30 text-xs">Personnalisable à 100%</span>
              </div>
              <Link
                href={`/signup?template=${active}`}
                className="text-xs text-white/40 hover:text-white/80 flex items-center gap-1 transition-colors"
              >
                <ExternalLink className="w-3 h-3" />
                Commencer avec ce template
              </Link>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Fullscreen modal */}
      <AnimatePresence>
        {fullscreen && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-100 bg-black/90 backdrop-blur-sm flex flex-col"
            onClick={() => setFullscreen(null)}
            role="dialog" aria-modal="true"
          >
            <div
              className="flex items-center justify-between px-6 py-4 border-b border-white/10 shrink-0 bg-[#0A0A0F]"
              onClick={e => e.stopPropagation()}
            >
              {/* Bouton retour bien visible */}
              <button
                onClick={() => setFullscreen(null)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-white/10 text-white/70 hover:text-white hover:border-white/30 hover:bg-white/5 text-sm font-medium transition-all"
              >
                <ChevronLeft className="w-4 h-4" />
                Retour aux templates
              </button>

              <div className="flex items-center gap-2 absolute left-1/2 -translate-x-1/2">
                <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: TEMPLATES.find(t => t.id === fullscreen)?.color }} />
                <span className="text-white/60 text-sm font-mono">portflow.site/demo</span>
                <span className="text-white/20 text-xs ml-1">— Aperçu</span>
              </div>

              <Link
                href={`/signup?template=${fullscreen}`}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-white text-sm font-bold transition-all hover:opacity-90"
                style={{ backgroundColor: TEMPLATES.find(t => t.id === fullscreen)?.color }}
              >
                Utiliser ce template
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="flex-1 overflow-auto" onClick={e => e.stopPropagation()}>
              {DEMO_DATA[fullscreen] && <PortfolioTemplate data={DEMO_DATA[fullscreen]!} />}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
