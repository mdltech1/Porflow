"use client"

import { motion } from "framer-motion"
import { Lora, Inter } from "next/font/google"
import type { PortfolioData } from "@/db/schema"
import { readableTextOn } from "@/lib/color"
import { ExternalLink, BookOpen, GraduationCap, Microscope } from "lucide-react"
import { ContactForm } from "@/components/portfolio/ContactForm"
import Image from "@/components/ui/SafeImage"

const lora = Lora({ preload: false, subsets: ["latin"], weight: ["400", "500", "600", "700"], style: ["normal", "italic"] })
const inter = Inter({ preload: false, subsets: ["latin"], weight: ["300", "400", "500", "600"] })

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5, delay, ease: "easeOut" as const },
})

export function AcademicTemplate({ user, portfolio, projects, skills, experiences, education, services }: PortfolioData) {
  const primary = portfolio.themeColor || "#1e3a5f"
  const onPrimary = readableTextOn(primary)
  const sections = portfolio.sectionsVisible

  const grouped = skills.reduce<Record<string, typeof skills>>((acc, s) => {
    const cat = s.category ?? "Général"
    if (!acc[cat]) acc[cat] = []
    acc[cat].push(s)
    return acc
  }, {})

  return (
    <div className={`${inter.className} min-h-screen bg-[#FAFAF8]`}>

      {/* ── Header ── */}
      <header className="border-b border-stone-200 bg-white">
        <div className="max-w-5xl mx-auto px-8 py-5 flex items-center justify-between">
          <div className="flex items-center gap-4">
            {user.image ? (
              <div className="relative w-10 h-10 rounded-full overflow-hidden">
                <Image src={user.image} alt={user.name ?? ""} fill className="object-cover" />
              </div>
            ) : (
              <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-white"
                style={{ backgroundColor: primary, color: onPrimary }}>
                {user.name?.charAt(0)}
              </div>
            )}
            <div>
              <p className={`${lora.className} font-semibold text-stone-900`}>{user.name}</p>
              {user.profession && <p className="text-xs text-stone-500">{user.profession}</p>}
            </div>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            {sections.projects && projects.length > 0 && (
              <a href="#publications" className="text-xs font-medium text-stone-500 hover:text-stone-900 transition-colors uppercase tracking-widest">Publications</a>
            )}
            {sections.skills && skills.length > 0 && (
              <a href="#recherche" className="text-xs font-medium text-stone-500 hover:text-stone-900 transition-colors uppercase tracking-widest">Recherche</a>
            )}
            {sections.experience && experiences.length > 0 && (
              <a href="#postes" className="text-xs font-medium text-stone-500 hover:text-stone-900 transition-colors uppercase tracking-widest">Parcours</a>
            )}
            {sections.contact && (
              <a href={`mailto:${user.email}`}
                className="text-xs font-medium uppercase tracking-widest px-4 py-2 border rounded transition-colors hover:text-white"
                style={{ borderColor: primary, color: primary }}
                onMouseEnter={e => { (e.target as HTMLElement).style.backgroundColor = primary }}
                onMouseLeave={e => { (e.target as HTMLElement).style.backgroundColor = "transparent" }}>
                Contact
              </a>
            )}
          </nav>
        </div>
      </header>

      {/* ── Hero ── */}
      <section className="bg-white border-b border-stone-100">
        <div className="max-w-5xl mx-auto px-8 py-20">
          <div className="grid grid-cols-1 md:grid-cols-[1fr_260px] gap-12 items-start">
            <div>
              <motion.p {...fade(0.05)} className="text-xs font-medium uppercase tracking-widest text-stone-500 mb-4">
                Portfolio académique
              </motion.p>
              <motion.h1 {...fade(0.1)} className={`${lora.className} text-5xl md:text-6xl font-bold text-stone-900 leading-tight mb-4`}>
                {user.name}
              </motion.h1>
              {user.profession && (
                <motion.p {...fade(0.15)} className="text-xl text-stone-500 mb-6 font-medium">
                  {user.profession}
                </motion.p>
              )}
              {user.bio && (
                <motion.p {...fade(0.2)} className={`${lora.className} italic text-stone-600 leading-relaxed text-lg max-w-2xl mb-8`}>
                  {user.bio}
                </motion.p>
              )}
              <motion.div {...fade(0.25)} className="flex flex-wrap gap-3">
                {sections.projects && projects.length > 0 && (
                  <div className="flex items-center gap-2 text-sm text-stone-500">
                    <BookOpen className="w-4 h-4" style={{ color: primary }} />
                    <span>{projects.length} publications</span>
                  </div>
                )}
                {experiences.length > 0 && (
                  <div className="flex items-center gap-2 text-sm text-stone-500">
                    <GraduationCap className="w-4 h-4" style={{ color: primary }} />
                    <span>{experiences.length} postes</span>
                  </div>
                )}
                {education.length > 0 && (
                  <div className="flex items-center gap-2 text-sm text-stone-500">
                    <Microscope className="w-4 h-4" style={{ color: primary }} />
                    <span>{education.length} formations</span>
                  </div>
                )}
              </motion.div>
            </div>
            {user.image && (
              <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
                <div className="relative aspect-square rounded-2xl overflow-hidden shadow-lg">
                  <Image src={user.image} alt={user.name ?? ""} fill className="object-cover" />
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </section>

      {/* ── Publications / Projects ── */}
      {sections.projects && projects.length > 0 && (
        <section id="publications" className="py-20">
          <div className="max-w-5xl mx-auto px-8">
            <motion.div {...fade()} className="flex items-center gap-4 mb-12">
              <BookOpen className="w-5 h-5 shrink-0" style={{ color: primary }} />
              <h2 className={`${lora.className} text-3xl font-bold text-stone-900`}>
                {sections.titles?.projects || "Publications"}
              </h2>
              <div className="flex-1 h-px bg-stone-200" />
              <span className="hidden sm:inline text-sm font-medium text-stone-500 shrink-0">{projects.length} entrées</span>
            </motion.div>
            <div className="space-y-0">
              {projects.map((p, idx) => (
                <motion.div key={p.id} {...fade(idx * 0.05)}
                  className="group py-7 border-b border-stone-100 last:border-0">
                  <div className="flex items-start gap-5">
                    <span className="text-stone-500 font-mono text-sm tabular-nums pt-0.5 w-8 shrink-0">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-4 mb-2">
                        <h3 className={`${lora.className} text-lg font-semibold text-stone-900 leading-snug group-hover:text-(--p) transition-colors`}
                          style={{ "--p": primary } as React.CSSProperties}>
                          {p.title}
                        </h3>
                        {p.link && (
                          <a href={p.link} target="_blank" rel="noopener noreferrer"
                            className="shrink-0 flex items-center gap-1 text-xs font-medium transition-colors hover:opacity-80"
                            style={{ color: primary }}>
                            <ExternalLink className="w-3 h-3" />
                            DOI / Lien
                          </a>
                        )}
                      </div>
                      {p.technologies.length > 0 && (
                        <p className="text-sm text-stone-500 italic mb-2">
                          {p.technologies.join(", ")}
                        </p>
                      )}
                      {p.description && (
                        <p className="text-sm text-stone-500 leading-relaxed">{p.description}</p>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Research Areas / Skills ── */}
      {sections.skills && skills.length > 0 && (
        <section id="recherche" className="bg-white border-y border-stone-100 py-20">
          <div className="max-w-5xl mx-auto px-8">
            <motion.div {...fade()} className="flex items-center gap-4 mb-12">
              <Microscope className="w-5 h-5 shrink-0" style={{ color: primary }} />
              <h2 className={`${lora.className} text-3xl font-bold text-stone-900`}>
                {sections.titles?.skills || "Domaines de recherche"}
              </h2>
              <div className="flex-1 h-px bg-stone-200" />
            </motion.div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              {Object.entries(grouped).map(([cat, items], gIdx) => (
                <motion.div key={cat} {...fade(gIdx * 0.08)}>
                  <p className="text-xs font-bold uppercase tracking-widest text-stone-500 mb-4">{cat}</p>
                  <div className="space-y-3">
                    {items.map((s) => (
                      <div key={s.id} className="flex items-center justify-between">
                        <span className="text-stone-700 font-medium text-sm">{s.name}</span>
                        <div className="flex items-center gap-2">
                          <div className="w-24 h-1 bg-stone-100 rounded-full overflow-hidden">
                            <div className="h-full rounded-full" style={{ width: `${s.level}%`, backgroundColor: primary }} />
                          </div>
                          <span className="text-xs text-stone-500 tabular-nums w-8 text-right">{s.level}%</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Services ── */}
      {sections.services && services.length > 0 && (
        <section className="py-20">
          <div className="max-w-5xl mx-auto px-8">
            <motion.div {...fade()} className="flex items-center gap-4 mb-12">
              <h2 className={`${lora.className} text-3xl font-bold text-stone-900`}>
                {sections.titles?.services || "Prestations"}
              </h2>
              <div className="flex-1 h-px bg-stone-200" />
            </motion.div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {services.map((s, idx) => (
                <motion.div key={s.id} {...fade(idx * 0.07)}
                  className="p-7 border border-stone-200 rounded-xl bg-white hover:shadow-md transition-shadow">
                  <h3 className={`${lora.className} font-semibold text-stone-900 text-lg mb-3`}>{s.title}</h3>
                  {s.description && <p className="text-stone-500 text-sm leading-relaxed mb-4">{s.description}</p>}
                  {s.price && (
                    <p className="text-sm font-semibold" style={{ color: primary }}>{s.price}</p>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Academic Positions / Experience ── */}
      {sections.experience && experiences.length > 0 && (
        <section id="postes" className="bg-white border-y border-stone-100 py-20">
          <div className="max-w-5xl mx-auto px-8">
            <motion.div {...fade()} className="flex items-center gap-4 mb-12">
              <GraduationCap className="w-5 h-5 shrink-0" style={{ color: primary }} />
              <h2 className={`${lora.className} text-3xl font-bold text-stone-900`}>
                {sections.titles?.experience || "Postes & Expériences"}
              </h2>
              <div className="flex-1 h-px bg-stone-200" />
            </motion.div>
            <div className="space-y-0">
              {experiences.map((e, idx) => (
                <motion.div key={e.id} {...fade(idx * 0.06)}
                  className="grid grid-cols-1 md:grid-cols-[180px_1fr] gap-2 md:gap-10 py-8 border-b border-stone-100 last:border-0">
                  <div>
                    <p className="text-sm text-stone-500 font-medium tabular-nums">
                      {e.startDate} — {e.endDate ?? "Présent"}
                    </p>
                  </div>
                  <div>
                    <h3 className={`${lora.className} font-semibold text-stone-900 text-lg mb-0.5`}>{e.role}</h3>
                    <p className="font-medium text-sm mb-3" style={{ color: primary }}>{e.company}</p>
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
        <section className="py-20">
          <div className="max-w-5xl mx-auto px-8">
            <motion.div {...fade()} className="flex items-center gap-4 mb-12">
              <h2 className={`${lora.className} text-3xl font-bold text-stone-900`}>
                {sections.titles?.education || "Formation"}
              </h2>
              <div className="flex-1 h-px bg-stone-200" />
            </motion.div>
            <div className="space-y-0">
              {education.map((e, idx) => (
                <motion.div key={e.id} {...fade(idx * 0.06)}
                  className="grid grid-cols-1 md:grid-cols-[180px_1fr] gap-2 md:gap-10 py-8 border-b border-stone-100 last:border-0">
                  <p className="text-sm text-stone-500 font-medium tabular-nums pt-0.5">
                    {e.startDate} — {e.endDate ?? "Présent"}
                  </p>
                  <div>
                    <h3 className={`${lora.className} font-semibold text-stone-900 text-lg mb-0.5`}>{e.degree}</h3>
                    <p className="font-medium text-sm mb-1" style={{ color: primary }}>{e.school}</p>
                    {e.field && <p className="text-stone-500 text-sm">{e.field}</p>}
                    {e.description && <p className="text-stone-500 text-sm leading-relaxed mt-2">{e.description}</p>}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Contact ── */}
      {sections.contact && (
        <section className="bg-white border-t border-stone-100 py-20">
          <div className="max-w-3xl mx-auto px-8">
            <motion.div {...fade()}>
              <h2 className={`${lora.className} text-3xl font-bold text-stone-900 mb-2`}>Contact</h2>
              <p className="text-stone-500 mb-8">Pour toute collaboration ou demande de renseignement.</p>
              <ContactForm portfolioId={portfolio.id} primaryColor={primary} theme="light" />
            </motion.div>
          </div>
        </section>
      )}

      {/* ── Footer ── */}
      <footer className="border-t border-stone-100 py-6 bg-[#FAFAF8]">
        <div className="max-w-5xl mx-auto px-8 flex items-center justify-between">
          <p className="text-stone-500 text-xs">© {new Date().getFullYear()} {user.name}</p>
          <p className="text-stone-500 text-xs">Portflow</p>
        </div>
      </footer>
    </div>
  )
}
