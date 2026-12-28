"use client"

import { motion } from "framer-motion"
import { Outfit } from "next/font/google"
import type { PortfolioData } from "@/db/schema"
import { readableTextOn } from "@/lib/color"
import { ExternalLink, ArrowRight, ArrowUpRight } from "lucide-react"
import Image from "@/components/ui/SafeImage"
import { ContactForm } from "@/components/portfolio/ContactForm"

const outfit = Outfit({ preload: false, subsets: ["latin"], weight: ["300", "400", "500", "600", "700", "800", "900"] })

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5, delay, ease: "easeOut" as const },
})

export function AgencyTemplate({ user, portfolio, projects, skills, experiences, education, services }: PortfolioData) {
  const primary = portfolio.themeColor || "#4F46E5"
  const onPrimary = readableTextOn(primary)
  const sections = portfolio.sectionsVisible

  const featured = projects[0] ?? null
  const rest = projects.slice(1)

  return (
    <div className={`${outfit.className} min-h-screen bg-white text-black`}>

      {/* ── Nav ── */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/96 backdrop-blur-md border-b border-black/8">
        <div className="max-w-7xl mx-auto px-8 h-16 flex items-center justify-between">
          <span className="font-black text-black text-lg tracking-tight">{user.name}</span>
          <div className="hidden md:flex items-center gap-10">
            {featured && sections.projects && (
              <a href="#featured" className="text-sm font-medium text-black/60 hover:text-black transition-colors">Projet vedette</a>
            )}
            {sections.services && services.length > 0 && (
              <a href="#services" className="text-sm font-medium text-black/60 hover:text-black transition-colors">Services</a>
            )}
            {sections.experience && experiences.length > 0 && (
              <a href="#parcours" className="text-sm font-medium text-black/60 hover:text-black transition-colors">Parcours</a>
            )}
            {sections.contact && (
              <a href="#contact" className="text-sm font-medium text-black/60 hover:text-black transition-colors">Contact</a>
            )}
          </div>
          {sections.contact && (
            <a href="#contact"
              className="flex items-center gap-2 px-5 py-2.5 rounded-full text-white text-sm font-semibold hover:opacity-90 transition-opacity"
              style={{ backgroundColor: primary, color: onPrimary }}>
              Démarrer un projet <ArrowRight className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      </nav>

      {/* ── Hero ── */}
      <section className="pt-28 pb-10 border-b border-black/8">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8">
              <motion.div {...fade(0.05)} className="flex items-center gap-2.5 mb-8">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-sm font-medium text-black/60">Actuellement disponible</span>
              </motion.div>
              <motion.h1 {...fade(0.1)}
                className="text-[70px] md:text-[90px] lg:text-[110px] font-black text-black leading-[0.92] tracking-tight mb-8">
                {user.name?.split(" ").map((word, i) => (
                  <span key={i} className={i % 2 === 1 ? "italic font-light" : ""}>{word}{" "}</span>
                ))}
              </motion.h1>
              {user.profession && (
                <motion.p {...fade(0.15)} className="text-2xl font-light text-black/60 mb-8">
                  {user.profession}
                </motion.p>
              )}
            </div>
            <div className="lg:col-span-4 lg:pb-3">
              {user.bio && (
                <motion.p {...fade(0.2)} className="text-base text-black/60 leading-relaxed mb-8">
                  {user.bio}
                </motion.p>
              )}
              <motion.div {...fade(0.25)} className="flex flex-wrap gap-6">
                {projects.length > 0 && (
                  <div>
                    <p className="text-4xl font-black text-black">{projects.length}+</p>
                    <p className="text-xs font-medium uppercase tracking-widest text-black/60 mt-1">Projets</p>
                  </div>
                )}
                {experiences.length > 0 && (
                  <div>
                    <p className="text-4xl font-black text-black">{experiences.length * 2}+</p>
                    <p className="text-xs font-medium uppercase tracking-widest text-black/60 mt-1">Années</p>
                  </div>
                )}
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Featured Project ── */}
      {sections.projects && featured && (
        <section id="featured" className="py-16 border-b border-black/8">
          <div className="max-w-7xl mx-auto px-8">
            <motion.div {...fade()} className="flex items-center justify-between mb-10">
              <div className="flex items-center gap-4">
                <span className="text-xs font-bold uppercase tracking-widest text-black/60">Projet vedette</span>
                <div className="w-20 h-px bg-black/10" />
              </div>
              {featured.link && (
                <a href={featured.link} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm font-medium text-black/60 hover:text-black transition-colors">
                  Voir le projet <ArrowUpRight className="w-4 h-4" />
                </a>
              )}
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease: "easeOut" }}
              className="group grid grid-cols-1 lg:grid-cols-2 gap-0 overflow-hidden rounded-2xl border border-black/8 hover:shadow-2xl hover:shadow-black/8 transition-all duration-500">
              {featured.imageUrl ? (
                <div className="relative h-80 lg:h-auto overflow-hidden">
                  <Image src={featured.imageUrl} alt={featured.title} fill className="object-cover group-hover:scale-[1.02] transition-transform duration-700" />
                </div>
              ) : (
                <div className="h-80 lg:h-auto flex items-center justify-center text-8xl font-black"
                  style={{ background: `linear-gradient(135deg, ${primary}15, ${primary}06)`, color: `${primary}30` }}>
                  {featured.title.charAt(0)}
                </div>
              )}
              <div className="p-12 flex flex-col justify-between bg-[#FAFAFA]">
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest mb-4 text-black/60">Featured Work</p>
                  <h2 className="text-4xl font-black text-black mb-4 leading-tight">{featured.title}</h2>
                  {featured.description && (
                    <p className="text-black/60 leading-relaxed mb-8">{featured.description}</p>
                  )}
                  {featured.technologies.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-8">
                      {featured.technologies.map((t) => (
                        <span key={t}
                          className="px-3 py-1.5 rounded-full text-xs font-semibold"
                          style={{ backgroundColor: `${primary}15`, color: primary }}>
                          {t}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
                {featured.link && (
                  <a href={featured.link} target="_blank" rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-bold text-black hover:opacity-60 transition-opacity">
                    Voir le cas complet <ArrowUpRight className="w-4 h-4" />
                  </a>
                )}
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {/* ── Other Projects (Clients) ── */}
      {sections.projects && rest.length > 0 && (
        <section className="py-16 border-b border-black/8">
          <div className="max-w-7xl mx-auto px-8">
            <motion.div {...fade()} className="flex items-center gap-4 mb-10">
              <span className="text-xs font-bold uppercase tracking-widest text-black/60">Autres projets</span>
              <div className="flex-1 h-px bg-black/8" />
              <span className="text-xs text-black/60">{rest.length} travaux</span>
            </motion.div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {rest.map((p, idx) => (
                <motion.div key={p.id} {...fade(idx * 0.06)}
                  className="group p-7 rounded-2xl border border-black/6 hover:border-black/14 hover:shadow-xl hover:shadow-black/5 transition-all duration-300 flex flex-col">
                  {p.imageUrl && (
                    <div className="relative h-40 rounded-xl overflow-hidden mb-5">
                      <Image src={p.imageUrl} alt={p.title} fill className="object-cover group-hover:scale-[1.03] transition-transform duration-500" />
                    </div>
                  )}
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <h3 className="font-bold text-black text-base">{p.title}</h3>
                    {p.link && (
                      <a href={p.link} aria-label={`Voir le projet ${p.title}`} target="_blank" rel="noopener noreferrer"
                        className="shrink-0 w-7 h-7 rounded-lg bg-black/5 flex items-center justify-center text-black/60 hover:bg-black/10 hover:text-black transition-all">
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                  {p.description && <p className="text-black/60 text-sm leading-relaxed mb-4 flex-1">{p.description}</p>}
                  {p.technologies.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {p.technologies.map((t) => (
                        <span key={t} className="px-2.5 py-1 bg-black/5 text-black/60 text-xs font-medium rounded-full">{t}</span>
                      ))}
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Services with steps ── */}
      {sections.services && services.length > 0 && (
        <section id="services" className="py-20 border-b border-black/8 bg-black text-white">
          <div className="max-w-7xl mx-auto px-8">
            <motion.div {...fade()} className="mb-14">
              <p className="text-xs font-bold uppercase tracking-widest mb-4 text-white/55">
                {sections.titles?.services || "Services"}
              </p>
              <h2 className="text-5xl font-black text-white">Ce que je propose</h2>
            </motion.div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-white/8">
              {services.map((s, idx) => (
                <motion.div key={s.id} {...fade(idx * 0.07)}
                  className="bg-black p-8 hover:bg-white/3 transition-colors duration-300">
                  <p className="text-5xl font-black mb-6 tabular-nums" style={{ color: primary }}>
                    {String(idx + 1).padStart(2, "0")}
                  </p>
                  <h3 className="font-bold text-white text-lg mb-3">{s.title}</h3>
                  {s.description && <p className="text-white/55 text-sm leading-relaxed mb-5">{s.description}</p>}
                  {s.price && <p className="font-black text-xl text-white">{s.price}</p>}
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Skills ── */}
      {sections.skills && skills.length > 0 && (
        <section className="py-20 border-b border-black/8">
          <div className="max-w-7xl mx-auto px-8">
            <motion.div {...fade()} className="mb-14">
              <p className="text-xs font-bold uppercase tracking-widest mb-3 text-black/60">
                {sections.titles?.skills || "Compétences"}
              </p>
              <h2 className="text-4xl font-black text-black">Expertise</h2>
            </motion.div>
            <div className="flex flex-wrap gap-3">
              {skills.map((s, idx) => (
                <motion.div key={s.id} {...fade(idx * 0.03)}
                  className="group flex items-center gap-3 px-5 py-3 rounded-full border border-black/8 hover:border-black/20 hover:bg-black hover:text-white transition-all duration-300 cursor-default">
                  <span className="font-semibold text-sm text-black group-hover:text-white transition-colors">{s.name}</span>
                  <div className="w-1 h-1 rounded-full bg-black/20 group-hover:bg-white/30" />
                  <span className="text-xs font-bold tabular-nums text-black/60 group-hover:text-white/80">{s.level}%</span>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Experience ── */}
      {sections.experience && experiences.length > 0 && (
        <section id="parcours" className="py-20 border-b border-black/8">
          <div className="max-w-7xl mx-auto px-8">
            <motion.div {...fade()} className="mb-14">
              <p className="text-xs font-bold uppercase tracking-widest mb-3 text-black/60">
                {sections.titles?.experience || "Expérience"}
              </p>
              <h2 className="text-4xl font-black text-black">Parcours</h2>
            </motion.div>
            <div>
              {experiences.map((e, idx) => (
                <motion.div key={e.id} {...fade(idx * 0.06)}
                  className="grid grid-cols-1 md:grid-cols-[160px_1fr] gap-2 md:gap-12 py-8 border-b border-black/6 last:border-0">
                  <p className="text-sm text-black/60 font-medium tabular-nums pt-1">
                    {e.startDate} — {e.endDate ?? "Présent"}
                  </p>
                  <div>
                    <h3 className="font-black text-black text-xl mb-1">{e.role}</h3>
                    <p className="font-semibold text-sm mb-3" style={{ color: primary }}>{e.company}</p>
                    {e.description && <p className="text-black/60 text-sm leading-relaxed">{e.description}</p>}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Education ── */}
      {sections.education && education.length > 0 && (
        <section className="py-20 border-b border-black/8 bg-[#FAFAFA]">
          <div className="max-w-7xl mx-auto px-8">
            <motion.div {...fade()} className="mb-14">
              <p className="text-xs font-bold uppercase tracking-widest mb-3 text-black/60">
                {sections.titles?.education || "Formation"}
              </p>
              <h2 className="text-4xl font-black text-black">Formation</h2>
            </motion.div>
            <div>
              {education.map((e, idx) => (
                <motion.div key={e.id} {...fade(idx * 0.06)}
                  className="grid grid-cols-1 md:grid-cols-[160px_1fr] gap-2 md:gap-12 py-8 border-b border-black/6 last:border-0">
                  <p className="text-sm text-black/60 font-medium tabular-nums pt-1">
                    {e.startDate} — {e.endDate ?? "Présent"}
                  </p>
                  <div>
                    <h3 className="font-black text-black text-xl mb-1">{e.degree}</h3>
                    <p className="font-semibold text-sm mb-1" style={{ color: primary }}>{e.school}</p>
                    {e.field && <p className="text-black/60 text-sm">{e.field}</p>}
                    {e.description && <p className="text-black/60 text-sm leading-relaxed mt-2">{e.description}</p>}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Contact CTA ── */}
      {sections.contact && (
        <section id="contact" className="py-24 bg-black text-white">
          <div className="max-w-7xl mx-auto px-8">
            <motion.div {...fade()} className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-white/55 mb-6">Contact</p>
                <h2 className="text-6xl md:text-7xl font-black text-white leading-[0.92] tracking-tight mb-8">
                  Parlons de<br />
                  votre<br />
                  <span className="italic font-light text-white/55">projet.</span>
                </h2>
                <div className="flex gap-8 pt-6 border-t border-white/8">
                  {projects.length > 0 && (
                    <div>
                      <p className="text-3xl font-black text-white">{projects.length}+</p>
                      <p className="text-xs text-white/55 uppercase tracking-widest mt-1">Projets</p>
                    </div>
                  )}
                  {experiences.length > 0 && (
                    <div>
                      <p className="text-3xl font-black text-white">{experiences.length * 2}+</p>
                      <p className="text-xs text-white/55 uppercase tracking-widest mt-1">Années</p>
                    </div>
                  )}
                </div>
              </div>
              <div>
                <p className="text-lg text-white/55 leading-relaxed mb-8">
                  Chaque grande réalisation commence par une conversation. Racontez-moi votre vision.
                </p>
                <ContactForm portfolioId={portfolio.id} primaryColor={primary} theme="dark" />
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {/* ── Footer ── */}
      <footer className="border-t border-white/6 py-7 bg-black">
        <div className="max-w-7xl mx-auto px-8 flex items-center justify-between">
          <span className="text-white/55 font-black tracking-tight">{user.name}</span>
          <span className="text-white/55 text-xs">© {new Date().getFullYear()} · Portflow</span>
        </div>
      </footer>
    </div>
  )
}
