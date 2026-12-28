"use client"

import type { PortfolioData, SectionsConfig } from "@/db/schema"
import Image from "@/components/ui/SafeImage"
import Link from "next/link"
import { Syne, Inter } from "next/font/google"
import { ArrowRight, ArrowUpRight, ExternalLink } from "lucide-react"
import { motion } from "framer-motion"
import { getDesignTokens } from "@/lib/design-tokens"
import { cn } from "@/lib/utils"
import { ContactForm } from "@/components/portfolio/ContactForm"

const syne = Syne({ preload: false, subsets: ["latin"], weight: ["700", "800"], display: "swap" })
const inter = Inter({ preload: false, subsets: ["latin"], display: "swap" })

const DEFAULT_TITLES: Record<string, string> = {
  projects: "Projets",
  skills: "Compétences",
  experience: "Expérience",
  contact: "Contact",
  education: "Formation",
  services: "Services",
}

export function CreativeTemplate({ user, portfolio, projects, skills, experiences, education, services }: Readonly<PortfolioData>) {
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

  function renderProjectsSection() {
    if (!sc.projects || !projects.length) return null
    return (
      <section key="projects" id="projects" className="py-24 px-8 md:px-16">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-end justify-between mb-16"
        >
          <div>
            <p className="text-xs text-white/55 uppercase tracking-[0.3em] mb-4">Projets sélectionnés</p>
            <h2 className={cn(syne.className, "text-3xl md:text-6xl font-extrabold tracking-tight text-white")}>
              {sectionTitle("projects")}
            </h2>
          </div>
          <span className={cn(syne.className, "text-7xl font-extrabold text-white/4 hidden md:block select-none")}>
            {String(projects.length).padStart(2, "0")}
          </span>
        </motion.div>
        {d.projectsIsList ? (
          <div className="space-y-1">
            {projects.map((p, i) => (
              <motion.a
                key={p.id}
                href={p.link ?? "#"}
                target={p.link ? "_blank" : undefined}
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                whileHover={{ x: 5 }}
                className="group flex items-start gap-5 p-5 -mx-5 hover:bg-white/4 transition-colors border border-transparent hover:border-white/6 rounded-2xl"
              >
                <div className="relative shrink-0">
                  <span className="absolute -top-2 -left-1 font-mono text-[10px] text-white/18 select-none">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {p.imageUrl ? (
                    <div className="w-16 h-16 overflow-hidden rounded-xl ring-1 ring-white/10 relative">
                      <Image src={p.imageUrl} alt={p.title} fill className="object-cover opacity-70 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500" />
                    </div>
                  ) : (
                    <div
                      className="w-16 h-16 flex items-center justify-center text-xl font-black rounded-xl border border-white/6"
                      style={{ background: `linear-gradient(135deg, ${primary}30, ${primary}15)`, color: primary }}
                    >
                      {p.title[0]}
                    </div>
                  )}
                </div>
                <div className="flex-1 min-w-0 pt-1">
                  <div className="flex items-center gap-2 mb-1.5">
                    <h3 className={cn(syne.className, "font-bold text-white text-lg leading-tight")}>{p.title}</h3>
                    {p.link && <ArrowUpRight className="w-4 h-4 text-white/20 group-hover:text-white/60 transition-all shrink-0" />}
                  </div>
                  {p.description && (
                    <p className="text-sm text-white/55 leading-relaxed line-clamp-2 mb-2">{p.description}</p>
                  )}
                  {p.technologies.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {p.technologies.map((t) => (
                        <span
                          key={t}
                          className="text-xs px-3 py-1 rounded-full border"
                          style={{ borderColor: `${primary}30`, color: `${primary}90` }}
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </motion.a>
            ))}
          </div>
        ) : (
          <div className={cn("grid gap-5", d.projectsGrid)}>
            {projects.map((p, i) => (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ scale: 1.015 }}
                className="group relative overflow-hidden rounded-3xl border border-white/6 hover:border-white/12 transition-all duration-500 cursor-pointer bg-[#0f0f0f]"
              >
                {/* Project number overlay */}
                <span className="absolute top-4 left-4 z-10 font-mono text-xs text-white/18 select-none">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {p.imageUrl ? (
                  <div className="relative h-72 overflow-hidden">
                    <Image
                      src={p.imageUrl}
                      alt={p.title}
                      fill
                      className="object-cover opacity-60 group-hover:opacity-90 group-hover:scale-105 transition-all duration-700"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-[#0f0f0f] via-transparent to-transparent" />
                  </div>
                ) : (
                  <div
                    className="h-40 flex items-center justify-center"
                    style={{ background: `linear-gradient(135deg, ${primary}18, ${primary}08)` }}
                  >
                    <span className={cn(syne.className, "text-5xl font-extrabold")} style={{ color: `${primary}50` }}>
                      {p.title[0]}
                    </span>
                  </div>
                )}
                <div className="p-7">
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <h3 className={cn(syne.className, "text-2xl font-extrabold text-white leading-tight")}>{p.title}</h3>
                    {p.link && (
                      <a
                        href={p.link} aria-label={`Voir le projet ${p.title}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center text-white/55 hover:text-white hover:border-white/30 transition-all shrink-0"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                  {p.description && (
                    <p className="text-white/55 text-sm leading-relaxed mb-5 line-clamp-2">{p.description}</p>
                  )}
                  {p.technologies.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {p.technologies.map((t) => (
                        <span
                          key={t}
                          className="text-xs px-3 py-1.5 rounded-full border"
                          style={{ borderColor: `${primary}25`, color: primary }}
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </section>
    )
  }

  function renderSkillsSection() {
    if (!sc.skills || !skills.length) return null

    let skillsContent
    if (d.skillsDisplay === "bars") {
      skillsContent = (
        <div className="space-y-5">
          {skills.map((s, i) => (
            <motion.div
              key={s.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
            >
              <div className="flex justify-between items-center mb-2">
                <span className="font-semibold text-white/80 text-sm">{s.name}</span>
                {s.level != null && <span className="text-xs text-white/55 font-mono">{s.level}%</span>}
              </div>
              {s.level != null && (
                <div className="h-0.75 bg-white/6 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full rounded-full"
                    style={{ backgroundColor: primary }}
                    initial={{ width: 0 }}
                    whileInView={{ width: `${s.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: i * 0.05, ease: "easeOut" }}
                  />
                </div>
              )}
            </motion.div>
          ))}
        </div>
      )
    } else if (d.skillsDisplay === "grid") {
      skillsContent = (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {skills.map((s, i) => (
            <motion.div
              key={s.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              whileHover={{ borderColor: `${primary}40`, backgroundColor: `${primary}08` }}
              className="flex items-center gap-2.5 px-4 py-3 border border-white/6 bg-white/2 rounded-2xl transition-all"
            >
              <div className="w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: primary }} />
              <span className="font-semibold text-white/70 text-sm truncate">{s.name}</span>
            </motion.div>
          ))}
        </div>
      )
    } else {
      skillsContent = (
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{ visible: { transition: { staggerChildren: 0.05 } } }}
          className="flex flex-wrap gap-3"
        >
          {skills.map((s) => (
            <motion.div
              key={s.id}
              variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0 } }}
              whileHover={{ scale: 1.04 }}
              className="px-5 py-3 rounded-2xl border border-white/8 bg-white/3 font-semibold text-sm text-white/60 hover:text-white transition-all cursor-default"
              style={{ ["--hover-border" as string]: `${primary}40` }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLElement
                el.style.borderColor = `${primary}40`
                el.style.backgroundColor = `${primary}08`
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLElement
                el.style.borderColor = ""
                el.style.backgroundColor = ""
              }}
            >
              {s.name}
            </motion.div>
          ))}
        </motion.div>
      )
    }

    return (
      <section key="skills" id="skills" className="py-24 px-8 md:px-16 border-t border-white/6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-xs text-white/55 uppercase tracking-[0.3em] mb-4">Expertise</p>
          <h2 className={cn(syne.className, "text-3xl md:text-5xl font-extrabold text-white mb-14")}>
            {sectionTitle("skills")}
          </h2>
        </motion.div>
        {skillsContent}
      </section>
    )
  }

  function renderExperienceSection() {
    if (!sc.experience || !experiences.length) return null
    return (
      <section key="experience" id="experience" className="py-24 px-8 md:px-16 border-t border-white/6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-xs text-white/55 uppercase tracking-[0.3em] mb-4">Parcours</p>
          <h2 className={cn(syne.className, "text-3xl md:text-5xl font-extrabold text-white mb-14")}>
            {sectionTitle("experience")}
          </h2>
        </motion.div>
        <div className="space-y-0">
          {experiences.map((e, i) => (
            <motion.div
              key={e.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative flex flex-col md:flex-row gap-4 md:gap-12 py-10 border-b border-white/6 last:border-0 group"
            >
              {/* Large faded number */}
              <span
                className={cn(syne.className, "absolute right-0 top-6 text-8xl font-extrabold text-white/3 select-none hidden md:block leading-none")}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="shrink-0 md:w-36 pt-1">
                <span className="font-mono text-xs text-white/55">{e.startDate} — {e.endDate ?? "Présent"}</span>
              </div>
              <div className="flex-1">
                <h3 className={cn(syne.className, "font-bold text-white text-2xl leading-tight")}>{e.role}</h3>
                <p className="text-sm font-semibold mt-1" style={{ color: primary }}>{e.company}</p>
                {e.description && (
                  <p className="text-sm text-white/55 mt-4 leading-relaxed max-w-xl">{e.description}</p>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    )
  }

  function renderEducationSection() {
    if (!sc.education || !education.length) return null
    return (
      <section key="education" id="education" className="py-24 px-8 md:px-16 border-t border-white/6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-xs text-white/55 uppercase tracking-[0.3em] mb-4">Académique</p>
          <h2 className={cn(syne.className, "text-3xl md:text-5xl font-extrabold text-white mb-14")}>
            {sectionTitle("education")}
          </h2>
        </motion.div>
        <div className="space-y-0">
          {education.map((e, i) => (
            <motion.div
              key={e.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative flex flex-col md:flex-row gap-4 md:gap-12 py-10 border-b border-white/6 last:border-0"
            >
              <span className={cn(syne.className, "absolute right-0 top-6 text-8xl font-extrabold text-white/3 select-none hidden md:block leading-none")}>
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="shrink-0 md:w-36 pt-1">
                <span className="font-mono text-xs text-white/55">{e.startDate} — {e.endDate ?? "Présent"}</span>
              </div>
              <div className="flex-1">
                <h3 className={cn(syne.className, "font-bold text-white text-2xl leading-tight")}>
                  {e.degree}{e.field ? ` — ${e.field}` : ""}
                </h3>
                <p className="text-sm font-semibold mt-1" style={{ color: primary }}>{e.school}</p>
                {e.description && (
                  <p className="text-sm text-white/55 mt-4 leading-relaxed max-w-xl">{e.description}</p>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    )
  }

  function renderServicesSection() {
    if (!sc.services || !services.length) return null
    return (
      <section key="services" id="services" className="py-24 px-8 md:px-16 border-t border-white/6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-xs text-white/55 uppercase tracking-[0.3em] mb-4">Prestations</p>
          <h2 className={cn(syne.className, "text-3xl md:text-5xl font-extrabold text-white mb-14")}>
            {sectionTitle("services")}
          </h2>
        </motion.div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {services.map((s, i) => (
            <motion.div
              key={s.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -4, borderColor: `${primary}30` }}
              className="p-6 rounded-3xl border border-white/6 bg-white/2 hover:bg-white/4 transition-all"
            >
              <div className="flex items-start justify-between gap-2 mb-3">
                <h3 className={cn(syne.className, "font-bold text-white text-lg leading-tight")}>{s.title}</h3>
                {s.price && (
                  <span
                    className="text-xs font-bold shrink-0 px-2 py-1 rounded-lg"
                    style={{ color: primary, backgroundColor: `${primary}20` }}
                  >
                    {s.price}
                  </span>
                )}
              </div>
              {s.description && (
                <p className="text-sm text-white/55 leading-relaxed">{s.description}</p>
              )}
            </motion.div>
          ))}
        </div>
      </section>
    )
  }

  function renderContactSection() {
    if (!sc.contact) return null
    return (
      <section key="contact" id="contact" className="py-24 px-8 md:px-16 border-t border-white/6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-xs text-white/55 uppercase tracking-[0.3em] mb-4">Contact</p>
          <h2 className={cn(syne.className, "text-3xl md:text-5xl font-extrabold text-white mb-14")}>
            Travaillons <span style={{ color: primary }}>ensemble</span>
          </h2>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="max-w-lg"
        >
          {user.email && (
            <p className="text-sm text-white/55 mb-6 leading-relaxed">
              Envoyez-moi un message directement ou écrivez à{" "}
              <a href={`mailto:${user.email}`} className="font-medium hover:underline" style={{ color: primary }}>
                {user.email}
              </a>.
            </p>
          )}
          <ContactForm portfolioId={portfolio.id} primaryColor={primary} theme="dark" />
        </motion.div>
      </section>
    )
  }

  function renderSection(sectionId: string) {
    switch (sectionId) {
      case "projects": return renderProjectsSection()
      case "skills": return renderSkillsSection()
      case "experience": return renderExperienceSection()
      case "education": return renderEducationSection()
      case "services": return renderServicesSection()
      case "contact": return renderContactSection()
      default: return null
    }
  }

  return (
    <div className={cn(inter.className, "min-h-screen bg-[#070709] text-white relative overflow-x-hidden")}>

      {/* Animated dot-grid background */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.035) 1px, transparent 1px)`,
          backgroundSize: "32px 32px",
        }}
      />

      {/* Hero */}
      <section className="relative min-h-screen flex flex-col justify-between px-8 md:px-16 pt-16 pb-12 overflow-hidden">
        {/* Radial glows — top-right + bottom-left */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <motion.div
            animate={{ scale: [1, 1.12, 1], opacity: [0.07, 0.11, 0.07] }}
            transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
            className="absolute top-0 right-0 w-175 h-175 rounded-full blur-3xl"
            style={{ background: `radial-gradient(circle, ${primary}, transparent)` }}
          />
          <motion.div
            animate={{ scale: [1, 1.08, 1], opacity: [0.03, 0.06, 0.03] }}
            transition={{ repeat: Infinity, duration: 12, ease: "easeInOut", delay: 3 }}
            className="absolute bottom-0 left-0 w-125 h-125 rounded-full blur-3xl"
            style={{ background: `radial-gradient(circle, ${primary}, transparent)` }}
          />
        </div>

        {/* Year decorative label */}
        <span
          className={cn(syne.className, "absolute top-8 right-16 text-[7rem] font-extrabold text-white/2.5 select-none leading-none hidden lg:block")}
        >
          {new Date().getFullYear()}
        </span>

        {/* Nav */}
        <motion.nav
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center justify-between relative z-10"
        >
          <div className={cn(syne.className, "text-sm font-bold text-white/55 uppercase tracking-[0.2em]")}>
            {words[0]}
          </div>
          {sc.contact && user.email && (
            <a
              href={`mailto:${user.email}`}
              className="text-sm font-semibold px-5 py-2.5 rounded-full border border-white/10 hover:border-white/25 hover:bg-white/5 transition-all text-white/55 hover:text-white"
            >
              Disponible
            </a>
          )}
        </motion.nav>

        {/* Hero content */}
        <div className="relative z-10 py-12">
          <motion.p
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="text-sm font-medium uppercase tracking-[0.3em] mb-10 text-white/55"
          >
            {user.profession}
          </motion.p>

          {/* Masked text reveal */}
          <h1 className="overflow-hidden">
            {words.map((word, i) => (
              <span key={`${word}-${i}`} className="block overflow-hidden">
                <motion.span className="block"
                  initial={{ y: "105%" }}
                  animate={{ y: 0 }}
                  transition={{ delay: 0.3 + i * 0.13, duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
                >
                  <span
                    className={cn(
                      syne.className,
                      "block text-[clamp(1.75rem,7vw,8rem)] font-extrabold leading-[0.92] tracking-tighter break-words"
                    )}
                  >
                    {i === 0 ? (
                      <span className="text-white">{word}</span>
                    ) : (
                      <span style={{ color: primary }}>{word}</span>
                    )}
                  </span>
                </motion.span>
              </span>
            ))}
          </h1>

          {user.bio && (
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.75, duration: 0.55 }}
              className="mt-10 text-lg text-white/55 max-w-lg leading-relaxed"
            >
              {user.bio}
            </motion.p>
          )}

          {/* Post-name row: availability + social */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.5 }}
            className="flex items-center gap-6 mt-10"
          >
            {sc.contact && user.email && (
              <a
                href={`mailto:${user.email}`}
                className="inline-flex items-center gap-3 text-sm font-bold uppercase tracking-widest group"
              >
                <span style={{ color: primary }}>Me contacter</span>
                <motion.div
                  whileHover={{ scale: 1.15, rotate: 45 }}
                  className="w-8 h-8 rounded-full flex items-center justify-center shrink-0"
                  style={{ backgroundColor: primary }}
                >
                  <ArrowRight className="w-4 h-4 text-black" />
                </motion.div>
              </a>
            )}
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="flex items-center gap-4 text-white/55 text-[10px] uppercase tracking-widest relative z-10"
        >
          <div className="w-12 h-px bg-white/10" />
          Scroll
        </motion.div>
      </section>

      {sc.order.map((id) => renderSection(id))}

      <footer className="py-10 text-center border-t border-white/6">
        <span className="text-xs text-white/55">
          {user.name} · <Link href="/" className="hover:text-white/80 transition-colors">Portflow</Link>
        </span>
      </footer>
    </div>
  )
}
