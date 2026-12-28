"use client"

import { motion } from "framer-motion"
import { Playfair_Display, Inter } from "next/font/google"
import type { PortfolioData } from "@/db/schema"
import { ExternalLink } from "lucide-react"
import Image from "@/components/ui/SafeImage"
import { useState } from "react"
import { ContactForm } from "@/components/portfolio/ContactForm"

const playfair = Playfair_Display({ preload: false, subsets: ["latin"], weight: ["400", "500", "600", "700"], style: ["normal", "italic"] })
const inter = Inter({ preload: false, subsets: ["latin"], weight: ["300", "400", "500"] })

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.7, delay, ease: "easeOut" as const },
})

export function PhotographerTemplate({ user, portfolio, projects, skills, experiences, education }: PortfolioData) {
  const primary = portfolio.themeColor || "#4F46E5"
  const sections = portfolio.sectionsVisible
  const [lightbox, setLightbox] = useState<string | null>(null)

  const projectsWithImages = projects.filter((p) => p.imageUrl)
  const projectsWithoutImages = projects.filter((p) => !p.imageUrl)

  return (
    <div className={`${inter.className} min-h-screen bg-black text-white`}>

      {/* Lightbox */}
      {lightbox && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-6 cursor-zoom-out"
          onClick={() => setLightbox(null)}>
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="relative max-w-5xl max-h-[85vh] w-full h-full">
            <Image src={lightbox} alt="Photo" fill className="object-contain" />
          </motion.div>
          <button
            className="absolute top-6 right-6 w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:text-white hover:border-white/40 transition-all text-xl font-light"
            onClick={() => setLightbox(null)}>
            ×
          </button>
        </motion.div>
      )}

      {/* ── Header ── */}
      <header className="fixed top-0 left-0 right-0 z-50 mix-blend-difference">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-6 flex items-center justify-between gap-4">
          <span className={`${playfair.className} text-white font-semibold tracking-tight`}>{user.name}</span>
          <nav className="flex items-center gap-8">
            {sections.projects && projects.length > 0 && (
              <a href="#galerie" className={`${inter.className} hidden sm:block text-xs font-medium text-white/70 hover:text-white transition-colors uppercase tracking-widest`}>
                Galerie
              </a>
            )}
            {sections.skills && skills.length > 0 && (
              <a href="#specialites" className={`${inter.className} hidden sm:block text-xs font-medium text-white/70 hover:text-white transition-colors uppercase tracking-widest`}>
                Spécialités
              </a>
            )}
            {sections.contact && (
              <a href="#contact" className={`${inter.className} text-xs font-medium text-white/70 hover:text-white transition-colors uppercase tracking-widest`}>
                Contact
              </a>
            )}
          </nav>
        </div>
      </header>

      {/* ── Hero ── */}
      <section className="relative h-screen flex flex-col items-center justify-center overflow-hidden">
        {/* Background: first image or solid */}
        {projectsWithImages.length > 0 ? (
          <>
            <div className="absolute inset-0">
              <Image
                src={projectsWithImages[0].imageUrl!}
                alt="Hero"
                fill
                className="object-cover"
                priority
              />
            </div>
            <div className="absolute inset-0 bg-black/60" />
          </>
        ) : (
          <div className="absolute inset-0 bg-[#0a0a0a]" />
        )}

        {/* Grain texture */}
        <div className="absolute inset-0 opacity-[0.025] pointer-events-none"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E")`,
          }} />

        {/* Hero content */}
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <motion.p
            initial={{ opacity: 0, letterSpacing: "0.5em" }}
            animate={{ opacity: 1, letterSpacing: "0.3em" }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className={`${inter.className} text-[10px] font-medium uppercase tracking-[0.4em] text-white/55 mb-8`}>
            Portfolio · {user.profession ?? "Photographe"}
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className={`${playfair.className} text-6xl md:text-8xl lg:text-9xl font-medium text-white leading-[0.9] tracking-tight mb-8`}>
            {user.name}
          </motion.h1>
          {user.bio && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className={`${inter.className} text-base text-white/55 max-w-md mx-auto leading-relaxed font-light`}>
              {user.bio}
            </motion.p>
          )}
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <span className="text-[9px] font-medium uppercase tracking-[0.3em] text-white/55">Défiler</span>
          <motion.div
            animate={{ scaleY: [1, 0.4, 1], opacity: [0.3, 0.7, 0.3] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="w-px h-10 bg-white/30 origin-top" />
        </motion.div>
      </section>

      {/* ── Gallery ── */}
      {sections.projects && projectsWithImages.length > 0 && (
        <section id="galerie" className="py-6 px-6">
          <div className="max-w-7xl mx-auto">
            <motion.p {...fade()} className={`${inter.className} text-[10px] font-medium uppercase tracking-[0.4em] text-white/55 text-center mb-8`}>
              {sections.titles?.projects || "Galerie"}
            </motion.p>

            {/* Masonry-style grid */}
            <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
              {projectsWithImages.map((p, idx) => {
                const isLarge = idx % 5 === 0 || idx % 5 === 3
                return (
                  <motion.div
                    key={p.id}
                    {...fade(idx * 0.05)}
                    className="break-inside-avoid group relative overflow-hidden rounded-sm cursor-zoom-in"
                    style={{ aspectRatio: isLarge ? "4/5" : "4/3" }}
                    onClick={() => p.imageUrl && setLightbox(p.imageUrl)}>
                    <Image
                      src={p.imageUrl!}
                      alt={p.title}
                      fill
                      className="object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                    />
                    {/* Hover overlay */}
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-500 flex items-end p-5 opacity-0 group-hover:opacity-100 focus-within:opacity-100 [@media(hover:none)]:opacity-100">
                      <div>
                        <p className={`${playfair.className} text-white font-medium text-lg`}>{p.title}</p>
                        {p.technologies.length > 0 && (
                          <p className={`${inter.className} text-white/60 text-xs mt-1`}>{p.technologies.join(" · ")}</p>
                        )}
                        {p.link && (
                          <a href={p.link} target="_blank" rel="noopener noreferrer"
                            onClick={(ev) => ev.stopPropagation()}
                            className="inline-flex items-center gap-1 text-white/60 hover:text-white text-xs mt-2 transition-colors">
                            <ExternalLink className="w-3 h-3" />
                            Voir le projet
                          </a>
                        )}
                      </div>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </section>
      )}

      {/* Projects without images */}
      {sections.projects && projectsWithoutImages.length > 0 && (
        <section className="py-16 px-6">
          <div className="max-w-4xl mx-auto space-y-4">
            {projectsWithoutImages.map((p, idx) => (
              <motion.div key={p.id} {...fade(idx * 0.06)}
                className="group flex items-center justify-between py-6 border-b border-white/8 hover:border-white/20 transition-colors">
                <div>
                  <h3 className={`${playfair.className} text-xl font-medium text-white`}>{p.title}</h3>
                  {p.description && (
                    <p className={`${inter.className} text-white/55 text-sm mt-1`}>{p.description}</p>
                  )}
                </div>
                {p.link && (
                  <a href={p.link} aria-label={`Voir le projet ${p.title}`} target="_blank" rel="noopener noreferrer"
                    className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center text-white/55 hover:text-white hover:border-white/30 transition-all ml-6 shrink-0">
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
              </motion.div>
            ))}
          </div>
        </section>
      )}

      {/* ── About / Bio ── */}
      {user.bio && (
        <section className="py-24 px-6 border-t border-white/8">
          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            {user.image && (
              <motion.div {...fade()} className="relative aspect-[3/4] rounded-sm overflow-hidden">
                <Image src={user.image} alt={user.name ?? ""} fill className="object-cover" />
              </motion.div>
            )}
            <div>
              <motion.p {...fade(0.1)} className={`${inter.className} text-[10px] font-medium uppercase tracking-[0.4em] text-white/55 mb-6`}>
                À propos
              </motion.p>
              <motion.h2 {...fade(0.15)} className={`${playfair.className} text-4xl font-medium text-white mb-6 leading-snug`}>
                {user.name}
              </motion.h2>
              {user.profession && (
                <motion.p {...fade(0.2)} className={`${inter.className} text-sm font-medium uppercase tracking-widest mb-6`} style={{ color: primary }}>
                  {user.profession}
                </motion.p>
              )}
              <motion.p {...fade(0.25)} className={`${inter.className} text-white/55 leading-relaxed font-light`}>
                {user.bio}
              </motion.p>
            </div>
          </div>
        </section>
      )}

      {/* ── Specialties / Skills ── */}
      {sections.skills && skills.length > 0 && (
        <section id="specialites" className="py-24 px-6 border-t border-white/8">
          <div className="max-w-4xl mx-auto">
            <motion.div {...fade()} className="flex items-center gap-6 mb-12">
              <p className={`${inter.className} text-[10px] font-medium uppercase tracking-[0.4em] text-white/55`}>
                {sections.titles?.skills || "Spécialités"}
              </p>
              <div className="flex-1 h-px bg-white/8" />
            </motion.div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-px bg-white/8">
              {skills.map((s, idx) => (
                <motion.div key={s.id} {...fade(idx * 0.04)}
                  className="bg-black p-7 hover:bg-white/3 transition-colors duration-300">
                  <p className={`${playfair.className} text-white font-medium text-lg mb-1`}>{s.name}</p>
                  <div className="w-8 h-0.5 mt-3" style={{ backgroundColor: primary }} />
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Experience ── */}
      {sections.experience && experiences.length > 0 && (
        <section className="py-24 px-6 border-t border-white/8">
          <div className="max-w-4xl mx-auto">
            <motion.div {...fade()} className="flex items-center gap-6 mb-12">
              <p className={`${inter.className} text-[10px] font-medium uppercase tracking-[0.4em] text-white/55`}>
                {sections.titles?.experience || "Expérience"}
              </p>
              <div className="flex-1 h-px bg-white/8" />
            </motion.div>
            <div>
              {experiences.map((e, idx) => (
                <motion.div key={e.id} {...fade(idx * 0.06)}
                  className="flex items-start justify-between py-7 border-b border-white/8 last:border-0 gap-8">
                  <div className="flex-1">
                    <h3 className={`${playfair.className} text-xl font-medium text-white mb-0.5`}>{e.role}</h3>
                    <p className={`${inter.className} text-sm font-medium`} style={{ color: primary }}>{e.company}</p>
                    {e.description && (
                      <p className={`${inter.className} text-white/55 text-sm leading-relaxed mt-3 font-light`}>{e.description}</p>
                    )}
                  </div>
                  <p className={`${inter.className} text-sm text-white/55 font-light tabular-nums shrink-0`}>
                    {e.startDate} — {e.endDate ?? "Présent"}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Education ── */}
      {sections.education && education.length > 0 && (
        <section className="py-24 px-6 border-t border-white/8">
          <div className="max-w-4xl mx-auto">
            <motion.div {...fade()} className="flex items-center gap-6 mb-12">
              <p className={`${inter.className} text-[10px] font-medium uppercase tracking-[0.4em] text-white/55`}>
                {sections.titles?.education || "Formation"}
              </p>
              <div className="flex-1 h-px bg-white/8" />
            </motion.div>
            <div>
              {education.map((e, idx) => (
                <motion.div key={e.id} {...fade(idx * 0.06)}
                  className="flex items-start justify-between py-7 border-b border-white/8 last:border-0 gap-8">
                  <div className="flex-1">
                    <h3 className={`${playfair.className} text-xl font-medium text-white mb-0.5`}>{e.degree}</h3>
                    <p className={`${inter.className} text-sm font-medium`} style={{ color: primary }}>{e.school}</p>
                    {e.field && <p className={`${inter.className} text-white/55 text-xs mt-1 font-light`}>{e.field}</p>}
                  </div>
                  <p className={`${inter.className} text-sm text-white/55 font-light tabular-nums shrink-0`}>
                    {e.startDate} — {e.endDate ?? "Présent"}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Contact ── */}
      {sections.contact && (
        <section id="contact" className="py-32 px-6 border-t border-white/8">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div {...fade()}>
              <p className={`${inter.className} text-[10px] font-medium uppercase tracking-[0.4em] text-white/55 mb-10`}>
                Collaboration
              </p>
              <h2 className={`${playfair.className} text-5xl sm:text-6xl md:text-7xl font-medium text-white leading-[0.95] italic mb-8`}>
                Travaillons<br />ensemble
              </h2>
              <p className={`${inter.className} text-white/55 text-base leading-relaxed mb-12 max-w-md mx-auto font-light`}>
                Chaque projet est une histoire à raconter. Parlons de la vôtre.
              </p>
              <ContactForm portfolioId={portfolio.id} primaryColor={primary} theme="dark" />
            </motion.div>
          </div>
        </section>
      )}

      {/* ── Footer ── */}
      <footer className="border-t border-white/6 py-8 px-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <span className={`${playfair.className} text-white/55 text-sm`}>{user.name}</span>
          <span className={`${inter.className} text-white/55 text-xs`}>© {new Date().getFullYear()}</span>
        </div>
      </footer>
    </div>
  )
}
