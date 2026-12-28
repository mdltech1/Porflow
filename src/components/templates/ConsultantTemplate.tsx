"use client"

import { motion } from "framer-motion"
import { DM_Sans } from "next/font/google"
import type { PortfolioData } from "@/db/schema"
import { readableTextOn } from "@/lib/color"
import { ExternalLink, ArrowRight, Check, Calendar } from "lucide-react"
import Image from "@/components/ui/SafeImage"
import { ContactForm } from "@/components/portfolio/ContactForm"

const dmSans = DM_Sans({ preload: false, subsets: ["latin"], weight: ["300", "400", "500", "600", "700", "800"] })

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.55, delay, ease: "easeOut" as const },
})

export function ConsultantTemplate({ user, portfolio, projects, skills, experiences, education, services }: PortfolioData) {
  const primary = portfolio.themeColor || "#4F46E5"
  const onPrimary = readableTextOn(primary)
  const sections = portfolio.sectionsVisible

  return (
    <div className={`${dmSans.className} min-h-screen bg-stone-50 text-stone-900`}>

      {/* ── Sticky Nav ── */}
      <nav className="sticky top-0 z-50 bg-white/96 backdrop-blur-md border-b border-stone-100">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <span className="font-bold text-stone-900 tracking-tight">{user.name}</span>
          <div className="hidden md:flex items-center gap-8">
            {sections.services && services.length > 0 && (
              <a href="#services" className="text-sm text-stone-500 hover:text-stone-900 transition-colors font-medium">Services</a>
            )}
            {sections.projects && projects.length > 0 && (
              <a href="#projets" className="text-sm text-stone-500 hover:text-stone-900 transition-colors font-medium">Projets</a>
            )}
            {sections.experience && experiences.length > 0 && (
              <a href="#parcours" className="text-sm text-stone-500 hover:text-stone-900 transition-colors font-medium">Parcours</a>
            )}
            {sections.contact && (
              <a href="#contact" className="text-sm text-stone-500 hover:text-stone-900 transition-colors font-medium">Contact</a>
            )}
          </div>
          <a href="#contact"
            style={{ backgroundColor: primary, color: onPrimary }}
            className="px-4 py-2 rounded-xl text-white text-sm font-semibold hover:opacity-90 transition-opacity shadow-sm">
            Me contacter
          </a>
        </div>
      </nav>

      {/* ── Hero ── */}
      <section className="max-w-6xl mx-auto px-6 pt-20 pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-16 items-center">

          {/* Left — Text */}
          <div className="lg:col-span-3">
            <motion.div {...fade(0.05)} className="flex items-center gap-2.5 mb-8">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-sm font-medium text-stone-500">Disponible pour de nouveaux projets</span>
            </motion.div>
            <motion.h1 {...fade(0.1)} className="text-5xl md:text-[64px] font-extrabold text-stone-900 leading-[1.08] tracking-tight mb-5">
              {user.name}
            </motion.h1>
            {user.profession && (
              <motion.p {...fade(0.15)} className="text-2xl font-medium text-stone-500 mb-6">
                {user.profession}
              </motion.p>
            )}
            {user.bio && (
              <motion.p {...fade(0.2)} className="text-lg text-stone-600 leading-relaxed mb-10 max-w-lg">
                {user.bio}
              </motion.p>
            )}
            <motion.div {...fade(0.25)} className="flex flex-wrap items-center gap-3">
              <a href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-white font-semibold text-sm hover:opacity-90 transition-opacity shadow-md"
                style={{ backgroundColor: primary, color: onPrimary, boxShadow: `0 4px 24px ${primary}40` }}>
                Travaillons ensemble <ArrowRight className="w-4 h-4" />
              </a>
              {sections.projects && projects.length > 0 && (
                <a href="#projets"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-stone-100 text-stone-700 font-semibold text-sm hover:bg-stone-200 transition-colors">
                  Voir mes projets
                </a>
              )}
            </motion.div>

            {/* Stats */}
            {(projects.length > 0 || experiences.length > 0 || skills.length > 0) && (
              <motion.div {...fade(0.3)} className="flex items-center gap-10 mt-12 pt-10 border-t border-stone-200">
                {projects.length > 0 && (
                  <div>
                    <p className="text-3xl font-extrabold text-stone-900">{projects.length}+</p>
                    <p className="text-xs font-medium text-stone-500 mt-1 uppercase tracking-wide">Projets livrés</p>
                  </div>
                )}
                {experiences.length > 0 && (
                  <div>
                    <p className="text-3xl font-extrabold text-stone-900">{experiences.length * 2}+</p>
                    <p className="text-xs font-medium text-stone-500 mt-1 uppercase tracking-wide">Années d&apos;exp.</p>
                  </div>
                )}
                {skills.length > 0 && (
                  <div>
                    <p className="text-3xl font-extrabold text-stone-900">{skills.length}</p>
                    <p className="text-xs font-medium text-stone-500 mt-1 uppercase tracking-wide">Compétences</p>
                  </div>
                )}
              </motion.div>
            )}
          </div>

          {/* Right — Portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-2">
            {user.image ? (
              <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl shadow-stone-200">
                <Image src={user.image} alt={user.name ?? ""} fill className="object-cover" />
                <div className="absolute inset-0 bg-linear-to-t from-black/10 to-transparent" />
              </div>
            ) : (
              <div className="aspect-[4/5] rounded-3xl flex items-center justify-center"
                style={{ background: `linear-gradient(135deg, ${primary}18, ${primary}08)`, border: `1px solid ${primary}20` }}>
                <div className="w-28 h-28 rounded-full flex items-center justify-center text-5xl font-extrabold text-white"
                  style={{ backgroundColor: primary, color: onPrimary }}>
                  {user.name?.charAt(0)}
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </section>

      {/* ── Services ── */}
      {sections.services && services.length > 0 && (
        <section id="services" className="bg-white py-24 border-y border-stone-100">
          <div className="max-w-6xl mx-auto px-6">
            <motion.div {...fade()} className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: primary }}>
                  {sections.titles?.services || "Services"}
                </p>
                <h2 className="text-4xl font-extrabold text-stone-900">Ce que je propose</h2>
              </div>
            </motion.div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {services.map((s, idx) => (
                <motion.div key={s.id} {...fade(idx * 0.07)}
                  className="group p-8 rounded-2xl border border-stone-100 bg-stone-50 hover:bg-white hover:shadow-xl hover:shadow-stone-100/80 hover:border-stone-200 transition-all duration-300 cursor-default">
                  <div className="w-11 h-11 rounded-xl mb-6 flex items-center justify-center"
                    style={{ backgroundColor: `${primary}18` }}>
                    <Check className="w-5 h-5" style={{ color: primary }} />
                  </div>
                  <h3 className="text-lg font-bold text-stone-900 mb-3">{s.title}</h3>
                  {s.description && (
                    <p className="text-stone-500 leading-relaxed text-sm mb-6">{s.description}</p>
                  )}
                  {s.price && (
                    <div className="pt-4 border-t border-stone-100 flex items-center justify-between">
                      <span className="text-xs text-stone-500 uppercase tracking-wide font-medium">À partir de</span>
                      <span className="font-extrabold text-lg" style={{ color: primary }}>{s.price}</span>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Projects / Case Studies ── */}
      {sections.projects && projects.length > 0 && (
        <section id="projets" className="py-24">
          <div className="max-w-6xl mx-auto px-6">
            <motion.div {...fade()} className="mb-14">
              <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: primary }}>
                {sections.titles?.projects || "Projets"}
              </p>
              <h2 className="text-4xl font-extrabold text-stone-900">Études de cas</h2>
            </motion.div>
            <div className="space-y-5">
              {projects.map((p, idx) => (
                <motion.div key={p.id} {...fade(idx * 0.06)}
                  className="group p-8 rounded-2xl border border-stone-100 bg-white hover:shadow-xl hover:shadow-stone-100/80 hover:border-stone-200 transition-all duration-300 flex gap-8 items-start">
                  {p.imageUrl && (
                    <div className="relative w-20 h-20 rounded-xl overflow-hidden shrink-0">
                      <Image src={p.imageUrl} alt={p.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <h3 className="min-w-0 break-words text-lg font-bold text-stone-900">{p.title}</h3>
                      {p.link && (
                        <a href={p.link} aria-label={`Voir le projet ${p.title}`} target="_blank" rel="noopener noreferrer"
                          className="shrink-0 w-8 h-8 rounded-lg bg-stone-100 flex items-center justify-center hover:bg-stone-200 transition-colors text-stone-600 hover:text-stone-600">
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                    {p.description && <p className="text-stone-500 text-sm leading-relaxed mb-4">{p.description}</p>}
                    {p.technologies.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {p.technologies.map((t) => (
                          <span key={t} className="px-2.5 py-1 bg-stone-100 text-stone-600 text-xs font-medium rounded-full">{t}</span>
                        ))}
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Skills ── */}
      {sections.skills && skills.length > 0 && (
        <section className="bg-white py-24 border-y border-stone-100">
          <div className="max-w-6xl mx-auto px-6">
            <motion.div {...fade()} className="mb-14">
              <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: primary }}>
                {sections.titles?.skills || "Compétences"}
              </p>
              <h2 className="text-4xl font-extrabold text-stone-900">Expertise</h2>
            </motion.div>
            <div className="flex flex-wrap gap-3">
              {skills.map((s, idx) => (
                <motion.div key={s.id} {...fade(idx * 0.03)}
                  className="flex items-center gap-2.5 px-5 py-2.5 rounded-xl border border-stone-200 bg-stone-50 hover:border-stone-300 hover:bg-white transition-all duration-200">
                  <div className="w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: primary }} />
                  <span className="font-semibold text-stone-700 text-sm">{s.name}</span>
                  <span className="text-xs text-stone-500 font-medium">{s.level}%</span>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Experience ── */}
      {sections.experience && experiences.length > 0 && (
        <section id="parcours" className="py-24">
          <div className="max-w-6xl mx-auto px-6">
            <motion.div {...fade()} className="mb-14">
              <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: primary }}>
                {sections.titles?.experience || "Expérience"}
              </p>
              <h2 className="text-4xl font-extrabold text-stone-900">Parcours</h2>
            </motion.div>
            <div>
              {experiences.map((e, idx) => (
                <motion.div key={e.id} {...fade(idx * 0.06)}
                  className="grid grid-cols-1 md:grid-cols-[160px_1fr] gap-2 md:gap-10 py-8 border-b border-stone-100 last:border-0">
                  <p className="text-sm text-stone-500 font-medium tabular-nums pt-0.5">
                    {e.startDate} — {e.endDate ?? "Présent"}
                  </p>
                  <div>
                    <h3 className="font-bold text-stone-900 text-lg mb-1">{e.role}</h3>
                    <p className="font-semibold text-sm mb-3" style={{ color: primary }}>{e.company}</p>
                    {e.description && <p className="text-stone-500 text-sm leading-relaxed">{e.description}</p>}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Education ── */}
      {sections.education && education.length > 0 && (
        <section className="bg-white py-24 border-y border-stone-100">
          <div className="max-w-6xl mx-auto px-6">
            <motion.div {...fade()} className="mb-14">
              <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: primary }}>
                {sections.titles?.education || "Formation"}
              </p>
              <h2 className="text-4xl font-extrabold text-stone-900">Formation</h2>
            </motion.div>
            <div>
              {education.map((e, idx) => (
                <motion.div key={e.id} {...fade(idx * 0.06)}
                  className="grid grid-cols-1 md:grid-cols-[160px_1fr] gap-2 md:gap-10 py-8 border-b border-stone-100 last:border-0">
                  <p className="text-sm text-stone-500 font-medium tabular-nums pt-0.5">
                    {e.startDate} — {e.endDate ?? "Présent"}
                  </p>
                  <div>
                    <h3 className="font-bold text-stone-900 text-lg mb-1">{e.degree}</h3>
                    <p className="font-semibold text-sm mb-1" style={{ color: primary }}>{e.school}</p>
                    {e.field && <p className="text-stone-500 text-sm">{e.field}</p>}
                    {e.description && <p className="text-stone-500 text-sm leading-relaxed mt-2">{e.description}</p>}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Contact CTA ── */}
      {sections.contact && (
        <section id="contact" className="py-24">
          <div className="max-w-3xl mx-auto px-6">
            <motion.div {...fade()}>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-stone-200 text-sm text-stone-500 mb-8 font-medium">
                <Calendar className="w-3.5 h-3.5" />
                Disponible pour de nouveaux projets
              </div>
              <h2 className="text-4xl md:text-5xl font-extrabold text-stone-900 leading-[1.1] tracking-tight mb-3">
                Démarrons votre projet ensemble
              </h2>
              <p className="text-lg text-stone-500 mb-10 leading-relaxed">
                Décrivez-moi votre projet et je vous réponds sous 24h.
              </p>
              <ContactForm portfolioId={portfolio.id} primaryColor={primary} theme="light" />
            </motion.div>
          </div>
        </section>
      )}

      {/* ── Footer ── */}
      <footer className="border-t border-stone-100 py-8 bg-white">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-stone-500 text-sm">© {new Date().getFullYear()} {user.name} · Tous droits réservés</p>
          <p className="text-stone-500 text-xs">Propulsé par Portflow</p>
        </div>
      </footer>
    </div>
  )
}
