"use client"

import type { PortfolioData, SectionsConfig } from "@/db/schema"
import Image from "next/image"
import { ExternalLink, Mail, ArrowUpRight } from "lucide-react"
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

export function ArtistTemplate({ user, portfolio, projects, skills, experiences, education, services }: PortfolioData) {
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

  function sectionTitle(id: string) {
    return sc.titles[id] || DEFAULT_TITLES[id] || id
  }

  function renderSection(id: string) {
    switch (id) {
      case "projects":
        if (!sc.projects || !projects.length) return null
        return (
          <section key="projects" id="projects" className="py-16 px-8 md:px-16">
            <motion.div
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex items-end justify-between mb-14"
            >
              <div>
                <p className="text-xs text-white/30 tracking-[0.3em] uppercase mb-3">Portfolio</p>
                <h2 className="text-4xl md:text-5xl font-black">Mes <span style={{ color: primary }}>{sectionTitle("projects").toLowerCase()}</span></h2>
              </div>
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
                        <Image src={p.imageUrl} alt={p.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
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
                      {p.description && <p className="text-sm text-white/50 leading-relaxed line-clamp-2 mb-2">{p.description}</p>}
                      {p.technologies.length > 0 && (
                        <div className="flex flex-wrap gap-1.5">
                          {p.technologies.map((t) => (
                            <span key={t} className="text-[11px] px-2 py-1 rounded-lg bg-white/10 text-white/70">{t}</span>
                          ))}
                        </div>
                      )}
                    </div>
                  </motion.a>
                ))}
              </div>
            ) : (
              <div className={cn("grid gap-4", d.projectsGrid === "grid-cols-1" ? "grid-cols-1" : "grid-cols-1 md:grid-cols-12")}>
                {projects.map((p, i) => {
                  const large = i === 0 || i === 3
                  const cols = d.projectsGrid === "grid-cols-1" ? "" : large ? "md:col-span-8" : "md:col-span-4"
                  const height = large ? "h-[400px]" : "h-[280px]"
                  return (
                    <motion.div
                      key={p.id}
                      initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: i * 0.1 }}
                      className={`${cols} group relative overflow-hidden rounded-2xl ${height} bg-white/5`}
                    >
                      {p.imageUrl && (
                        <Image src={p.imageUrl} alt={p.title} fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
                      <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-400">
                        <h3 className="font-bold text-white text-lg mb-1">{p.title}</h3>
                        {p.description && <p className="text-white/60 text-sm line-clamp-2 mb-3">{p.description}</p>}
                        <div className="flex items-center gap-3">
                          {p.technologies.slice(0, 3).map((t) => (
                            <span key={t} className="text-[11px] px-2 py-1 rounded-lg bg-white/10 text-white/70">{t}</span>
                          ))}
                          {p.link && (
                            <a href={p.link} target="_blank" rel="noopener noreferrer"
                              className="ml-auto w-8 h-8 rounded-full bg-white flex items-center justify-center hover:bg-gray-100 transition-colors"
                              style={{ color: "#080808" }}>
                              <ExternalLink className="w-3.5 h-3.5" />
                            </a>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  )
                })}
              </div>
            )}
          </section>
        )

      case "skills":
        if (!sc.skills || !skills.length) return null
        return (
          <section key="skills" id="skills" className="py-16 px-8 md:px-16 border-t border-white/5">
            <motion.p
              initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
              className="text-xs text-white/30 tracking-[0.3em] uppercase mb-12"
            >{sectionTitle("skills")}</motion.p>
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
                    className="flex items-center gap-2.5 px-3 py-2.5 border border-white/8 bg-white/[0.02] rounded-2xl">
                    <div className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: primary }} />
                    <span className="font-medium text-white/70 text-sm truncate">{s.name}</span>
                  </motion.div>
                ))}
              </div>
            ) : (
              <motion.div
                initial="hidden" whileInView="visible" viewport={{ once: true }}
                variants={{ visible: { transition: { staggerChildren: 0.05 } } }}
                className="flex flex-wrap gap-3"
              >
                {skills.map((s) => (
                  <motion.div
                    key={s.id}
                    variants={{ hidden: { opacity: 0, scale: 0.85 }, visible: { opacity: 1, scale: 1 } }}
                    whileHover={{ scale: 1.08, borderColor: "rgba(255,255,255,0.3)" }}
                    className="px-5 py-2.5 rounded-full border border-white/10 text-sm font-medium text-white/60 hover:text-white transition-colors cursor-default"
                  >
                    {s.name}
                  </motion.div>
                ))}
              </motion.div>
            )}
          </section>
        )

      case "experience":
        if (!sc.experience || !experiences.length) return null
        return (
          <section key="experience" id="experience" className="py-16 px-8 md:px-16 border-t border-white/5">
            <motion.p
              initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
              className="text-xs text-white/30 tracking-[0.3em] uppercase mb-12"
            >{sectionTitle("experience")}</motion.p>
            <div className="grid md:grid-cols-2 gap-4">
              {experiences.map((e, i) => (
                <motion.div
                  key={e.id}
                  initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  whileHover={{ scale: 1.02 }}
                  className="p-6 rounded-2xl border border-white/8 hover:border-white/15 transition-colors"
                >
                  <span className="text-xs text-white/25 font-medium">{e.startDate} — {e.endDate ?? "Présent"}</span>
                  <h3 className="font-bold text-lg mt-3">{e.role}</h3>
                  <p className="font-semibold text-sm mt-1" style={{ color: primary }}>{e.company}</p>
                  {e.description && <p className="text-sm text-white/40 mt-3 leading-relaxed">{e.description}</p>}
                </motion.div>
              ))}
            </div>
          </section>
        )

      case "education":
        if (!sc.education || !education.length) return null
        return (
          <section key="education" id="education" className="py-16 px-8 md:px-16 border-t border-white/5">
            <motion.p
              initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
              className="text-xs text-white/30 tracking-[0.3em] uppercase mb-12"
            >{sectionTitle("education")}</motion.p>
            <div className="grid md:grid-cols-2 gap-4">
              {education.map((e, i) => (
                <motion.div
                  key={e.id}
                  initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  whileHover={{ scale: 1.02 }}
                  className="p-6 rounded-2xl border border-white/8 hover:border-white/15 transition-colors"
                >
                  <span className="text-xs text-white/25 font-medium">{e.startDate} — {e.endDate ?? "Présent"}</span>
                  <h3 className="font-bold text-lg mt-3">{e.degree}{e.field ? ` — ${e.field}` : ""}</h3>
                  <p className="font-semibold text-sm mt-1" style={{ color: primary }}>{e.school}</p>
                  {e.description && <p className="text-sm text-white/40 mt-3 leading-relaxed">{e.description}</p>}
                </motion.div>
              ))}
            </div>
          </section>
        )

      case "services":
        if (!sc.services || !services.length) return null
        return (
          <section key="services" id="services" className="py-16 px-8 md:px-16 border-t border-white/5">
            <motion.p
              initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
              className="text-xs text-white/30 tracking-[0.3em] uppercase mb-12"
            >{sectionTitle("services")}</motion.p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {services.map((s, i) => (
                <motion.div
                  key={s.id}
                  initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  whileHover={{ scale: 1.02 }}
                  className="p-6 rounded-2xl border border-white/8 hover:border-white/15 transition-colors"
                >
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="font-bold text-white">{s.title}</h3>
                    {s.price && <span className="text-xs font-bold shrink-0 px-2 py-1 rounded-lg" style={{ color: primary, backgroundColor: `${primary}20` }}>{s.price}</span>}
                  </div>
                  {s.description && <p className="text-sm text-white/40 mt-2 leading-relaxed">{s.description}</p>}
                </motion.div>
              ))}
            </div>
          </section>
        )

      case "contact":
        if (!sc.contact) return null
        return (
          <section key="contact" id="contact" className="py-16 px-8 md:px-16 border-t border-white/5">
            <motion.p
              initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
              className="text-xs text-white/30 tracking-[0.3em] uppercase mb-12"
            >{sectionTitle("contact")}</motion.p>
            <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.05 }} className="max-w-lg">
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
    <div className="min-h-screen bg-[#080808] text-white" style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}>

      {/* Cinematic hero */}
      <section className="relative h-screen flex items-end overflow-hidden">
        {projects[0]?.imageUrl ? (
          <div className="absolute inset-0">
            <Image src={projects[0].imageUrl} alt="" fill className="object-cover" />
          </div>
        ) : (
          <div className="absolute inset-0" style={{ background: `radial-gradient(ellipse at 40% 60%, ${primary}50 0%, transparent 70%)` }} />
        )}
        <div className="absolute inset-0" style={{ background: "linear-gradient(to top, #080808 30%, rgba(8,8,8,0.5) 70%, rgba(8,8,8,0.2) 100%)" }} />

        {/* Nav */}
        <motion.div
          initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
          className="absolute top-0 left-0 right-0 px-8 md:px-16 py-8 flex items-center justify-between z-10"
        >
          {user.image ? (
            <div className="w-10 h-10 rounded-full overflow-hidden relative border border-white/20">
              <Image src={user.image} alt={user.name ?? ""} fill className="object-cover" />
            </div>
          ) : (
            <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold border border-white/20"
              style={{ backgroundColor: primary, color: "#000" }}>
              {user.name?.[0]?.toUpperCase()}
            </div>
          )}
          {sc.contact && user.email && (
            <a href={`mailto:${user.email}`}
              className="text-sm font-medium px-5 py-2.5 rounded-full border border-white/20 backdrop-blur-sm bg-white/5 hover:bg-white/10 transition-all">
              Disponible
            </a>
          )}
        </motion.div>

        {/* Hero text */}
        <div className="relative z-10 px-8 md:px-16 pb-20 w-full">
          <motion.p
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.6 }}
            className="text-xs font-semibold uppercase tracking-[0.3em] text-white/40 mb-6"
          >{user.profession}</motion.p>

          <div className="overflow-hidden mb-6">
            {(user.name ?? "").split(" ").map((word, i) => (
              <motion.div key={i}
                initial={{ y: "100%" }} animate={{ y: 0 }}
                transition={{ delay: 0.4 + i * 0.15, duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
              >
                <span className="block text-[clamp(3.5rem,9vw,8rem)] font-black leading-[0.9] tracking-tight">{word}</span>
              </motion.div>
            ))}
          </div>

          {user.bio && (
            <motion.p
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8, duration: 0.6 }}
              className="text-white/50 text-lg max-w-lg leading-relaxed"
            >{user.bio}</motion.p>
          )}
        </div>

        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }}
          className="absolute bottom-8 right-8 z-10 flex flex-col items-center gap-2"
        >
          <div className="w-px h-16 bg-gradient-to-b from-transparent to-white/20" />
          <span className="text-[10px] text-white/25 tracking-widest uppercase">Scroll</span>
        </motion.div>
      </section>

      {sc.order.map((id) => renderSection(id))}

      <footer className="py-8 text-center text-xs text-white/15 border-t border-white/5">
        {user.name} · <a href="/" className="hover:text-white/40 transition-colors">Portflow</a>
      </footer>
    </div>
  )
}
