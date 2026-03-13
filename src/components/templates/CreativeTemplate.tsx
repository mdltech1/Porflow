"use client"

import type { PortfolioData, SectionsConfig } from "@/db/schema"
import Image from "next/image"
import { ArrowRight, ArrowUpRight, ExternalLink, Mail } from "lucide-react"
import { motion } from "framer-motion"
import { getDesignTokens } from "@/lib/design-tokens"
import { cn } from "@/lib/utils"
import { ContactForm } from "@/components/portfolio/ContactForm"

const DEFAULT_TITLES: Record<string, string> = {
  projects: "Projets",
  skills: "Compétences",
  experience: "Expérience",
  contact: "Contact",
  education: "Formation",
  services: "Services",
}

export function CreativeTemplate({ user, portfolio, projects, skills, experiences, education, services }: PortfolioData) {
  const primary = portfolio.themeColor
  const raw = portfolio.sectionsVisible as Partial<SectionsConfig>
  const d = getDesignTokens(portfolio.designOptions as Parameters<typeof getDesignTokens>[0])
  const sc: SectionsConfig = {
    projects: raw.projects ?? true,
    skills: raw.skills ?? true,
    experience: raw.experience ?? true,
    contact: raw.contact ?? true,
    education: raw.education ?? false,
    services: raw.services ?? false,
    order: raw.order ?? ["projects", "skills", "experience", "contact"],
    titles: raw.titles ?? {},
  }
  const words = user.name?.split(" ") ?? []

  function sectionTitle(id: string) {
    return sc.titles[id] || DEFAULT_TITLES[id] || id
  }

  function renderSection(id: string) {
    switch (id) {
      case "projects":
        if (!sc.projects || !projects.length) return null
        return (
          <section key="projects" id="projects" className="py-24 px-8 md:px-16">
            <motion.div
              initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex items-end justify-between mb-16"
            >
              <div>
                <p className="text-xs text-white/30 uppercase tracking-[0.3em] mb-4">Projets sélectionnés</p>
                <h2 className="text-5xl md:text-6xl font-black tracking-tight">
                  {sectionTitle("projects").split(" ")[0]} <span style={{ color: primary }}>{sectionTitle("projects").split(" ").slice(1).join(" ") || "travaux"}</span>
                </h2>
              </div>
              <span className="text-6xl font-black text-white/5">{String(projects.length).padStart(2, "0")}</span>
            </motion.div>
            {d.projectsIsList ? (
              <div className="space-y-1">
                {projects.map((p, i) => (
                  <motion.a key={p.id} href={p.link ?? "#"} target={p.link ? "_blank" : undefined} rel="noopener noreferrer"
                    initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.08 }}
                    whileHover={{ x: 4 }}
                    className="group flex items-start gap-5 p-5 -mx-5 hover:bg-white/[0.03] transition-colors border border-transparent hover:border-white/5 rounded-2xl">
                    {p.imageUrl ? (
                      <div className="w-16 h-16 overflow-hidden shrink-0 relative rounded-xl ring-1 ring-white/10">
                        <Image src={p.imageUrl} alt={p.title} fill className="object-cover opacity-70 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500" />
                      </div>
                    ) : (
                      <div className="w-16 h-16 shrink-0 flex items-center justify-center text-xl font-black rounded-xl border border-white/5"
                        style={{ background: `linear-gradient(135deg, ${primary}30, ${primary}15)`, color: primary }}>{p.title[0]}</div>
                    )}
                    <div className="flex-1 min-w-0 pt-1">
                      <div className="flex items-center gap-2 mb-1.5">
                        <h3 className="font-bold text-white">{p.title}</h3>
                        {p.link && <ArrowUpRight className="w-3.5 h-3.5 text-white/20 group-hover:text-white/60 transition-all" />}
                      </div>
                      {p.description && <p className="text-sm text-white/40 leading-relaxed line-clamp-2 mb-2">{p.description}</p>}
                      {p.technologies.length > 0 && (
                        <div className="flex flex-wrap gap-1.5">
                          {p.technologies.map((t) => (
                            <span key={t} className="text-xs px-3 py-1 rounded-full border border-white/8 text-white/40">{t}</span>
                          ))}
                        </div>
                      )}
                    </div>
                  </motion.a>
                ))}
              </div>
            ) : (
              <div className={cn("grid gap-4", d.projectsGrid)}>
                {projects.map((p, i) => (
                  <motion.div
                    key={p.id}
                    initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                    whileHover={{ scale: 1.01 }}
                    className="group relative overflow-hidden rounded-3xl border border-white/5 hover:border-white/10 transition-colors duration-500 cursor-pointer"
                    style={{ background: "linear-gradient(135deg, #111, #0a0a0a)" }}
                  >
                    <div className="flex flex-col md:flex-row gap-0">
                      {p.imageUrl && (
                        <div className="md:w-80 h-56 md:h-auto relative overflow-hidden shrink-0">
                          <Image src={p.imageUrl} alt={p.title} fill className="object-cover opacity-60 group-hover:opacity-90 group-hover:scale-105 transition-all duration-700" />
                        </div>
                      )}
                      <div className="flex-1 p-8 flex flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-4 mb-4">
                            <div>
                              <span className="text-xs text-white/20 font-mono mb-2 block">0{i + 1}</span>
                              <h3 className="text-2xl md:text-3xl font-black text-white">{p.title}</h3>
                            </div>
                            {p.link && (
                              <a href={p.link} target="_blank" rel="noopener noreferrer"
                                onClick={(e) => e.stopPropagation()}
                                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/30 hover:text-white hover:border-white/30 transition-all shrink-0">
                                <ExternalLink className="w-4 h-4" />
                              </a>
                            )}
                          </div>
                          {p.description && <p className="text-white/40 text-sm leading-relaxed max-w-lg mb-6">{p.description}</p>}
                        </div>
                        {p.technologies.length > 0 && (
                          <div className="flex flex-wrap gap-2">
                            {p.technologies.map((t) => (
                              <span key={t} className="text-xs px-3 py-1.5 rounded-full border border-white/8 text-white/40">{t}</span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </section>
        )

      case "skills":
        if (!sc.skills || !skills.length) return null
        return (
          <section key="skills" id="skills" className="py-24 px-8 md:px-16 border-t border-white/5">
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
              <p className="text-xs text-white/30 uppercase tracking-[0.3em] mb-4">Expertise</p>
              <h2 className="text-4xl font-black mb-14">Ce que je <span style={{ color: primary }}>{sectionTitle("skills").toLowerCase()}</span></h2>
            </motion.div>
            {d.skillsDisplay === "bars" ? (
              <div className="space-y-4">
                {skills.map((s, i) => (
                  <motion.div key={s.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.06 }}>
                    <div className="flex justify-between items-center mb-1.5">
                      <span className="font-medium text-white/80 text-sm">{s.name}</span>
                      {s.level != null && <span className="text-xs text-white/30">{s.level}%</span>}
                    </div>
                    {s.level != null && (
                      <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                        <motion.div
                          className="h-full rounded-full"
                          style={{ backgroundColor: primary }}
                          initial={{ width: 0 }}
                          whileInView={{ width: `${s.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.7, delay: i * 0.05, ease: "easeOut" }}
                        />
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>
            ) : d.skillsDisplay === "grid" ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {skills.map((s, i) => (
                  <motion.div key={s.id} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.05 }}
                    className="flex items-center gap-2.5 px-3 py-2.5 border border-white/5 bg-white/[0.02] rounded-2xl">
                    <div className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: primary }} />
                    <span className="font-medium text-white/70 text-sm truncate">{s.name}</span>
                  </motion.div>
                ))}
              </div>
            ) : (
              <motion.div
                initial="hidden" whileInView="visible" viewport={{ once: true }}
                variants={{ visible: { transition: { staggerChildren: 0.05 } } }}
                className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3"
              >
                {skills.map((s) => (
                  <motion.div
                    key={s.id}
                    variants={{ hidden: { opacity: 0, x: -16 }, visible: { opacity: 1, x: 0 } }}
                    whileHover={{ x: 6 }}
                    className="flex items-center justify-between p-4 rounded-2xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] hover:border-white/10 transition-all group"
                  >
                    <span className="text-sm font-semibold text-white/70 group-hover:text-white transition-colors">{s.name}</span>
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-1 bg-white/5 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }} whileInView={{ width: `${s.level}%` }} viewport={{ once: true }}
                          transition={{ duration: 0.8, ease: "easeOut" }}
                          className="h-full rounded-full" style={{ backgroundColor: primary }}
                        />
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </section>
        )

      case "experience":
        if (!sc.experience || !experiences.length) return null
        return (
          <section key="experience" id="experience" className="py-24 px-8 md:px-16 border-t border-white/5">
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
              <p className="text-xs text-white/30 uppercase tracking-[0.3em] mb-4">Parcours</p>
              <h2 className="text-4xl font-black mb-14">Mon <span style={{ color: primary }}>{sectionTitle("experience").toLowerCase()}</span></h2>
            </motion.div>
            <div className="space-y-0">
              {experiences.map((e, i) => (
                <motion.div
                  key={e.id}
                  initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="flex flex-col md:flex-row gap-4 md:gap-12 py-8 border-b border-white/5 last:border-0 hover:bg-white/[0.01] px-2 -mx-2 rounded-xl transition-colors"
                >
                  <div className="shrink-0 md:w-32">
                    <span className="text-xs text-white/25 font-mono">{e.startDate} — {e.endDate ?? "Présent"}</span>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-white text-lg">{e.role}</h3>
                    <p className="text-sm font-semibold mt-0.5" style={{ color: primary }}>{e.company}</p>
                    {e.description && <p className="text-sm text-white/35 mt-3 leading-relaxed">{e.description}</p>}
                  </div>
                </motion.div>
              ))}
            </div>
          </section>
        )

      case "education":
        if (!sc.education || !education.length) return null
        return (
          <section key="education" id="education" className="py-24 px-8 md:px-16 border-t border-white/5">
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
              <p className="text-xs text-white/30 uppercase tracking-[0.3em] mb-4">Académique</p>
              <h2 className="text-4xl font-black mb-14">Ma <span style={{ color: primary }}>{sectionTitle("education").toLowerCase()}</span></h2>
            </motion.div>
            <div className="space-y-0">
              {education.map((e, i) => (
                <motion.div
                  key={e.id}
                  initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="flex flex-col md:flex-row gap-4 md:gap-12 py-8 border-b border-white/5 last:border-0 hover:bg-white/[0.01] px-2 -mx-2 rounded-xl transition-colors"
                >
                  <div className="shrink-0 md:w-32">
                    <span className="text-xs text-white/25 font-mono">{e.startDate} — {e.endDate ?? "Présent"}</span>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-white text-lg">{e.degree}{e.field ? ` — ${e.field}` : ""}</h3>
                    <p className="text-sm font-semibold mt-0.5" style={{ color: primary }}>{e.school}</p>
                    {e.description && <p className="text-sm text-white/35 mt-3 leading-relaxed">{e.description}</p>}
                  </div>
                </motion.div>
              ))}
            </div>
          </section>
        )

      case "services":
        if (!sc.services || !services.length) return null
        return (
          <section key="services" id="services" className="py-24 px-8 md:px-16 border-t border-white/5">
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
              <p className="text-xs text-white/30 uppercase tracking-[0.3em] mb-4">Prestations</p>
              <h2 className="text-4xl font-black mb-14">Mes <span style={{ color: primary }}>{sectionTitle("services").toLowerCase()}</span></h2>
            </motion.div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {services.map((s, i) => (
                <motion.div
                  key={s.id}
                  initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  whileHover={{ y: -4 }}
                  className="p-6 rounded-3xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] hover:border-white/10 transition-all"
                >
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <h3 className="font-bold text-white">{s.title}</h3>
                    {s.price && <span className="text-xs font-bold shrink-0 px-2 py-1 rounded-lg" style={{ color: primary, backgroundColor: `${primary}20` }}>{s.price}</span>}
                  </div>
                  {s.description && <p className="text-sm text-white/40 leading-relaxed">{s.description}</p>}
                </motion.div>
              ))}
            </div>
          </section>
        )

      case "contact":
        if (!sc.contact) return null
        return (
          <section key="contact" id="contact" className="py-24 px-8 md:px-16 border-t border-white/5">
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
              <p className="text-xs text-white/30 uppercase tracking-[0.3em] mb-4">Contact</p>
              <h2 className="text-4xl font-black mb-14">Travaillons <span style={{ color: primary }}>{sectionTitle("contact").toLowerCase()}</span></h2>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.05 }} className="max-w-lg">
              {user.email && (
                <p className="text-sm text-white/40 mb-6">
                  Envoyez-moi un message directement ou écrivez à{" "}
                  <a href={`mailto:${user.email}`} className="font-medium hover:underline" style={{ color: primary }}>{user.email}</a>.
                </p>
              )}
              <ContactForm portfolioId={portfolio.id} primaryColor={primary} theme="dark" />
            </motion.div>
          </section>
        )

      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white" style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}>

      {/* Hero */}
      <section className="min-h-screen flex flex-col justify-between px-8 md:px-16 pt-16 pb-12 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full opacity-[0.07] blur-3xl"
            style={{ background: `radial-gradient(circle, ${primary}, transparent)` }} />
        </div>

        <motion.nav
          initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
          className="flex items-center justify-between relative z-10"
        >
          <div className="text-sm font-semibold text-white/40 uppercase tracking-widest">{words[0]}</div>
          {sc.contact && user.email && (
            <a href={`mailto:${user.email}`}
              className="text-sm font-semibold px-5 py-2.5 rounded-full border border-white/10 hover:border-white/30 hover:bg-white/5 transition-all text-white/60 hover:text-white">
              Disponible
            </a>
          )}
        </motion.nav>

        <div className="relative z-10 py-16">
          <motion.p
            initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2, duration: 0.5 }}
            className="text-sm font-medium uppercase tracking-[0.3em] mb-8 text-white/30"
          >{user.profession}</motion.p>

          <div className="overflow-hidden">
            {words.map((word, i) => (
              <motion.div
                key={i}
                initial={{ y: "100%" }} animate={{ y: 0 }}
                transition={{ delay: 0.3 + i * 0.12, duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
                className="overflow-hidden"
              >
                <span className="block text-[clamp(3rem,10vw,8rem)] font-black leading-[0.9] tracking-tighter">
                  {i === 0 ? word : <span style={{ color: primary }}>{word}</span>}
                </span>
              </motion.div>
            ))}
          </div>

          {user.bio && (
            <motion.p
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7, duration: 0.5 }}
              className="mt-10 text-lg text-white/40 max-w-lg leading-relaxed"
            >{user.bio}</motion.p>
          )}

          {sc.contact && user.email && (
            <motion.a
              href={`mailto:${user.email}`}
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, duration: 0.5 }}
              className="inline-flex items-center gap-3 mt-10 text-sm font-bold uppercase tracking-widest group"
            >
              <span style={{ color: primary }}>Me contacter</span>
              <motion.div
                whileHover={{ scale: 1.2, rotate: 45 }}
                className="w-8 h-8 rounded-full flex items-center justify-center"
                style={{ backgroundColor: primary }}
              >
                <ArrowRight className="w-4 h-4 text-black" />
              </motion.div>
            </motion.a>
          )}
        </div>

        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1 }}
          className="flex items-center gap-4 text-white/20 text-xs uppercase tracking-widest relative z-10"
        >
          <div className="w-12 h-px bg-white/10" />
          Scroll
        </motion.div>
      </section>

      {sc.order.map((id) => renderSection(id))}

      <footer className="py-8 text-center text-xs text-white/10 border-t border-white/5">
        {user.name} · <a href="/" className="hover:text-white/30 transition-colors">Portflow</a>
      </footer>
    </div>
  )
}
