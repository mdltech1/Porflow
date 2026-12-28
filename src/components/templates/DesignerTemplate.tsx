"use client"

import { motion } from "framer-motion"
import { Plus_Jakarta_Sans } from "next/font/google"
import type { PortfolioData } from "@/db/schema"
import { readableTextOn } from "@/lib/color"
import { ExternalLink, ArrowUpRight } from "lucide-react"
import { ContactForm } from "@/components/portfolio/ContactForm"
import Image from "@/components/ui/SafeImage"

const jakarta = Plus_Jakarta_Sans({ preload: false, subsets: ["latin"], weight: ["300", "400", "500", "600", "700", "800"] })

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5, delay, ease: "easeOut" as const },
})

const PROCESS_LABELS = ["Comprendre", "Explorer", "Concevoir", "Livrer"]

export function DesignerTemplate({ user, portfolio, projects, skills, experiences, education, services }: PortfolioData) {
  const primary = portfolio.themeColor || "#8B5CF6"
  const onPrimary = readableTextOn(primary)
  const sections = portfolio.sectionsVisible

  const grouped = skills.reduce<Record<string, typeof skills>>((acc, s) => {
    const cat = s.category ?? "Design"
    if (!acc[cat]) acc[cat] = []
    acc[cat].push(s)
    return acc
  }, {})

  return (
    <div className={`${jakarta.className} min-h-screen bg-[#F7F7F5]`}>

      {/* ── Sticky Nav ── */}
      <nav className="sticky top-0 z-50 bg-[#F7F7F5]/95 backdrop-blur-md border-b border-black/5">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <span className="font-extrabold text-black tracking-tight">{user.name}</span>
          <div className="hidden md:flex items-center gap-8">
            {sections.projects && projects.length > 0 && (
              <a href="#travaux" className="text-sm font-medium text-black/60 hover:text-black transition-colors">Travaux</a>
            )}
            {sections.skills && skills.length > 0 && (
              <a href="#outils" className="text-sm font-medium text-black/60 hover:text-black transition-colors">Outils</a>
            )}
            {sections.experience && experiences.length > 0 && (
              <a href="#parcours" className="text-sm font-medium text-black/60 hover:text-black transition-colors">Parcours</a>
            )}
          </div>
          {sections.contact && (
            <a href="#contact"
              className="px-4 py-2 rounded-xl text-white text-sm font-semibold hover:opacity-90 transition-opacity"
              style={{ backgroundColor: primary, color: onPrimary }}>
              Me contacter
            </a>
          )}
        </div>
      </nav>

      {/* ── Hero ── */}
      <section className="max-w-6xl mx-auto px-6 pt-20 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 items-center">
          <div className="lg:col-span-3">
            <motion.div {...fade(0.05)} className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/5 mb-8">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs font-semibold text-black/60">Disponible</span>
            </motion.div>
            <motion.h1 {...fade(0.1)} className="text-5xl md:text-6xl font-extrabold text-black leading-[1.05] tracking-tight mb-5">
              {user.name}
            </motion.h1>
            {user.profession && (
              <motion.p {...fade(0.15)} className="text-xl font-medium text-black/60 mb-6">{user.profession}</motion.p>
            )}
            {user.bio && (
              <motion.p {...fade(0.2)} className="text-base text-black/55 leading-relaxed max-w-lg mb-10">{user.bio}</motion.p>
            )}
            <motion.div {...fade(0.25)} className="flex flex-wrap gap-3">
              <a href="#travaux"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-white text-sm font-semibold hover:opacity-90 transition-opacity"
                style={{ backgroundColor: primary, color: onPrimary }}>
                Voir mes travaux <ArrowUpRight className="w-4 h-4" />
              </a>
              {sections.contact && (
                <a href="#contact"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-black/6 text-black text-sm font-semibold hover:bg-black/10 transition-colors">
                  Contact
                </a>
              )}
            </motion.div>
          </div>

          {/* Avatar + Process */}
          <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.6, ease: "easeOut" }}
            className="lg:col-span-2">
            {user.image ? (
              <div className="relative aspect-square rounded-3xl overflow-hidden shadow-xl shadow-black/8 mb-6">
                <Image src={user.image} alt={user.name ?? ""} fill className="object-cover" />
              </div>
            ) : (
              <div className="aspect-square rounded-3xl flex items-center justify-center text-6xl font-extrabold text-white mb-6"
                style={{ backgroundColor: primary, color: onPrimary }}>
                {user.name?.charAt(0)}
              </div>
            )}
            {/* Process steps mini */}
            <div className="grid grid-cols-2 gap-2">
              {PROCESS_LABELS.map((label, i) => (
                <div key={label} className="p-4 rounded-2xl bg-white border border-black/5 shadow-sm">
                  <p className="text-[10px] font-bold uppercase tracking-widest mb-1" style={{ color: primary }}>
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <p className="text-xs font-semibold text-black">{label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Bento Projects ── */}
      {sections.projects && projects.length > 0 && (
        <section id="travaux" className="bg-white py-24 border-y border-black/5">
          <div className="max-w-6xl mx-auto px-6">
            <motion.div {...fade()} className="mb-14">
              <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: primary }}>
                {sections.titles?.projects || "Travaux"}
              </p>
              <h2 className="text-4xl font-extrabold text-black">Études de cas</h2>
            </motion.div>

            {/* Bento grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {projects.map((p, idx) => {
                const isFeatured = idx === 0
                return (
                  <motion.div
                    key={p.id}
                    {...fade(idx * 0.06)}
                    className={`group relative rounded-2xl overflow-hidden border border-black/5 bg-[#F7F7F5] hover:shadow-xl hover:shadow-black/6 transition-all duration-300 ${isFeatured ? "lg:col-span-2 lg:row-span-2" : ""}`}>
                    {p.imageUrl ? (
                      <div className={`relative w-full overflow-hidden ${isFeatured ? "h-64" : "h-40"}`}>
                        <Image src={p.imageUrl} alt={p.title} fill className="object-cover group-hover:scale-[1.02] transition-transform duration-500" />
                        <div className="absolute inset-0 bg-linear-to-t from-black/40 to-transparent" />
                      </div>
                    ) : (
                      <div className={`w-full flex items-center justify-center ${isFeatured ? "h-32" : "h-16"}`}
                        style={{ background: `linear-gradient(135deg, ${primary}18, ${primary}08)` }}>
                        <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-extrabold text-xl"
                          style={{ backgroundColor: primary, color: onPrimary }}>
                          {p.title.charAt(0)}
                        </div>
                      </div>
                    )}
                    <div className="p-6">
                      <div className="flex items-start justify-between gap-3 mb-2">
                        <h3 className={`font-extrabold text-black ${isFeatured ? "text-xl" : "text-base"}`}>{p.title}</h3>
                        {p.link && (
                          <a href={p.link} aria-label={`Voir le projet ${p.title}`} target="_blank" rel="noopener noreferrer"
                            className="shrink-0 w-7 h-7 rounded-lg bg-black/6 flex items-center justify-center text-black/60 hover:bg-black/12 hover:text-black transition-all">
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>
                      {p.description && (
                        <p className="text-black/60 text-sm leading-relaxed mb-4">{p.description}</p>
                      )}
                      {p.technologies.length > 0 && (
                        <div className="flex flex-wrap gap-1.5">
                          {p.technologies.map((t) => (
                            <span key={t}
                              className="px-2.5 py-1 rounded-full text-xs font-semibold border"
                              style={{ backgroundColor: `${primary}12`, borderColor: `${primary}25`, color: primary }}>
                              {t}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </section>
      )}

      {/* ── Skills / Tools ── */}
      {sections.skills && skills.length > 0 && (
        <section id="outils" className="py-24">
          <div className="max-w-6xl mx-auto px-6">
            <motion.div {...fade()} className="mb-14">
              <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: primary }}>
                {sections.titles?.skills || "Outils & Compétences"}
              </p>
              <h2 className="text-4xl font-extrabold text-black">Expertise</h2>
            </motion.div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {Object.entries(grouped).map(([cat, items], gIdx) => (
                <motion.div key={cat} {...fade(gIdx * 0.08)}
                  className="bg-white rounded-2xl border border-black/5 p-7 shadow-sm">
                  <p className="text-xs font-bold uppercase tracking-widest mb-5 pb-4 border-b border-black/5"
                    style={{ color: primary }}>{cat}</p>
                  <div className="space-y-4">
                    {items.map((s) => (
                      <div key={s.id}>
                        <div className="flex items-center justify-between mb-1.5">
                          <span className="text-sm font-semibold text-black">{s.name}</span>
                          <span className="text-xs text-black/60 font-medium tabular-nums">{s.level}%</span>
                        </div>
                        <div className="h-1.5 bg-black/6 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${s.level}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: gIdx * 0.1, ease: "easeOut" }}
                            className="h-full rounded-full"
                            style={{ backgroundColor: primary }}
                          />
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
        <section className="bg-white py-24 border-y border-black/5">
          <div className="max-w-6xl mx-auto px-6">
            <motion.div {...fade()} className="mb-14">
              <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: primary }}>
                {sections.titles?.services || "Services"}
              </p>
              <h2 className="text-4xl font-extrabold text-black">Ce que je propose</h2>
            </motion.div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {services.map((s, idx) => (
                <motion.div key={s.id} {...fade(idx * 0.07)}
                  className="p-7 rounded-2xl border border-black/5 bg-[#F7F7F5] hover:bg-white hover:shadow-lg hover:shadow-black/5 transition-all duration-300">
                  <div className="w-10 h-10 rounded-xl mb-5 flex items-center justify-center text-white font-bold"
                    style={{ backgroundColor: primary, color: onPrimary }}>
                    {String(idx + 1).padStart(2, "0")}
                  </div>
                  <h3 className="font-bold text-black text-lg mb-3">{s.title}</h3>
                  {s.description && <p className="text-black/60 text-sm leading-relaxed mb-5">{s.description}</p>}
                  {s.price && (
                    <p className="font-extrabold text-xl" style={{ color: primary }}>{s.price}</p>
                  )}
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
              <h2 className="text-4xl font-extrabold text-black">Parcours</h2>
            </motion.div>
            <div>
              {experiences.map((e, idx) => (
                <motion.div key={e.id} {...fade(idx * 0.06)}
                  className="group grid grid-cols-1 md:grid-cols-[160px_1fr] gap-2 md:gap-10 py-8 border-b border-black/5 last:border-0">
                  <p className="text-sm text-black/60 font-medium tabular-nums pt-1">
                    {e.startDate} — {e.endDate ?? "Présent"}
                  </p>
                  <div>
                    <h3 className="font-extrabold text-black text-lg mb-1">{e.role}</h3>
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
        <section className="bg-white py-24 border-y border-black/5">
          <div className="max-w-6xl mx-auto px-6">
            <motion.div {...fade()} className="mb-14">
              <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: primary }}>
                {sections.titles?.education || "Formation"}
              </p>
              <h2 className="text-4xl font-extrabold text-black">Formation</h2>
            </motion.div>
            <div>
              {education.map((e, idx) => (
                <motion.div key={e.id} {...fade(idx * 0.06)}
                  className="grid grid-cols-1 md:grid-cols-[160px_1fr] gap-2 md:gap-10 py-8 border-b border-black/5 last:border-0">
                  <p className="text-sm text-black/60 font-medium tabular-nums pt-1">
                    {e.startDate} — {e.endDate ?? "Présent"}
                  </p>
                  <div>
                    <h3 className="font-extrabold text-black text-lg mb-1">{e.degree}</h3>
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

      {/* ── Contact ── */}
      {sections.contact && (
        <section className="py-24">
          <div className="max-w-3xl mx-auto px-6">
            <motion.div {...fade()}>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-black/5 text-sm font-medium text-black/60 mb-8">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Disponible pour de nouveaux projets
              </div>
              <h2 className="text-4xl md:text-5xl font-extrabold text-black leading-[1.05] tracking-tight mb-3">
                Créons quelque chose d&apos;exceptionnel
              </h2>
              <p className="text-lg text-black/60 mb-10 leading-relaxed">
                Partagez votre vision, je m&apos;occupe du reste.
              </p>
              <ContactForm portfolioId={portfolio.id} primaryColor={primary} theme="light" />
            </motion.div>
          </div>
        </section>
      )}

      {/* ── Footer ── */}
      <footer className="border-t border-black/5 py-8 bg-white">
        <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
          <p className="text-black/60 text-sm">© {new Date().getFullYear()} {user.name}</p>
          <p className="text-black/60 text-xs">Portflow</p>
        </div>
      </footer>
    </div>
  )
}
