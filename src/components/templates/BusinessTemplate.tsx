"use client"

import { readableTextOn } from "@/lib/color"
import type { PortfolioData, SectionsConfig } from "@/db/schema"
import Link from "next/link"
import Image from "@/components/ui/SafeImage"
import { Plus_Jakarta_Sans } from "next/font/google"
import { ExternalLink, Mail, ArrowUpRight, TrendingUp } from "lucide-react"
import { motion } from "framer-motion"
import { getDesignTokens } from "@/lib/design-tokens"
import { cn } from "@/lib/utils"
import { ContactForm } from "@/components/portfolio/ContactForm"

const jakarta = Plus_Jakarta_Sans({ preload: false, subsets: ["latin"], display: "swap" })

const inView = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5, delay, ease: "easeOut" as const },
})

const DEFAULT_TITLES: Record<string, string> = {
  projects: "Projets",
  skills: "Compétences",
  experience: "Expérience",
  contact: "Contact",
  education: "Formation",
  services: "Services",
}

export function BusinessTemplate({ user, portfolio, projects, skills, experiences, education, services }: PortfolioData) {
  const primary = portfolio.themeColor
  const onPrimary = readableTextOn(primary)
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

  const yearsExp = experiences.length > 0
    ? Math.max(1, new Date().getFullYear() - parseInt(experiences[experiences.length - 1].startDate?.slice(0, 4) ?? String(new Date().getFullYear())))
    : null

  function sectionTitle(id: string) {
    return sc.titles[id] || DEFAULT_TITLES[id] || id
  }

  function renderSection(id: string) {
    switch (id) {
      case "projects":
        if (!sc.projects || !projects.length) return null
        return (
          <section key="projects" id="projects" className="bg-slate-50 py-24">
            <div className="max-w-6xl mx-auto px-8">
              <motion.div {...inView()} className="mb-14">
                <p className="text-xs font-bold uppercase tracking-[0.2em] mb-3" style={{ color: primary }}>
                  Réalisations
                </p>
                <h2 className="text-4xl font-black text-slate-900">{sectionTitle("projects")}</h2>
              </motion.div>
              {d.projectsIsList ? (
                <div className="space-y-1">
                  {projects.map((p, i) => (
                    <motion.a
                      key={p.id}
                      href={p.link ?? "#"}
                      target={p.link ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: i * 0.08 }}
                      whileHover={{ x: 4 }}
                      className="group flex items-start gap-5 p-5 -mx-5 hover:bg-slate-100 transition-all border-l-4 border-transparent rounded-r-2xl"
                      style={{ borderLeftColor: "transparent" }}
                      onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderLeftColor = primary }}
                      onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderLeftColor = "transparent" }}
                    >
                      {p.imageUrl ? (
                        <div className="w-16 h-16 overflow-hidden shrink-0 relative rounded-xl ring-1 ring-black/5">
                          <Image src={p.imageUrl} alt={p.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                        </div>
                      ) : (
                        <div
                          className="w-16 h-16 shrink-0 flex items-center justify-center text-2xl font-black rounded-xl"
                          style={{ background: `${primary}12`, color: primary }}
                        >
                          {p.title[0]}
                        </div>
                      )}
                      <div className="flex-1 min-w-0 pt-1">
                        <div className="flex items-center gap-2 mb-1.5">
                          <h3 className="font-bold text-slate-900 text-sm">{p.title}</h3>
                          {p.link && <ArrowUpRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-slate-700 transition-all" />}
                        </div>
                        {p.description && (
                          <p className="text-sm text-slate-500 leading-relaxed line-clamp-2 mb-2">{p.description}</p>
                        )}
                        {p.technologies.length > 0 && (
                          <div className="flex flex-wrap gap-1.5">
                            {p.technologies.map((t) => (
                              <span key={t} className="text-xs px-2.5 py-0.5 rounded-md font-medium text-slate-500 bg-slate-200/70">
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
                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={{ visible: { transition: { staggerChildren: 0.09 } } }}
                  className={cn("grid gap-6", d.projectsGrid)}
                >
                  {projects.map((p, idx) => (
                    <motion.div
                      key={p.id}
                      variants={{ hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0 } }}
                      whileHover={{ y: -6, boxShadow: "0 24px 48px rgba(0,0,0,0.10)" }}
                      transition={{ duration: 0.3 }}
                      className="bg-white rounded-2xl overflow-hidden border border-slate-100 group cursor-pointer shadow-sm"
                    >
                      <div className="relative h-48 bg-slate-50 overflow-hidden">
                        {idx === 0 && (
                          <div
                            className="absolute top-3 left-3 z-10 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md text-white"
                            style={{ backgroundColor: primary, color: onPrimary }}
                          >
                            Featured
                          </div>
                        )}
                        {p.imageUrl ? (
                          <Image src={p.imageUrl} alt={p.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                        ) : (
                          <div className="absolute inset-0 flex items-center justify-center">
                            <span className="text-6xl font-black" style={{ color: `${primary}18` }}>{p.title[0]}</span>
                          </div>
                        )}
                      </div>
                      <div className="p-5">
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <h3 className="font-bold text-slate-900">{p.title}</h3>
                          {p.link && (
                            <a
                              href={p.link} aria-label={`Voir le projet ${p.title}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-slate-500 hover:text-slate-700 transition-colors shrink-0"
                            >
                              <ExternalLink className="w-4 h-4" />
                            </a>
                          )}
                        </div>
                        {p.description && (
                          <p className="text-sm text-slate-500 leading-relaxed line-clamp-2 mb-3">{p.description}</p>
                        )}
                        {p.technologies.length > 0 && (
                          <div className="flex flex-wrap gap-1.5">
                            {p.technologies.map((t) => (
                              <span key={t} className="text-xs px-2.5 py-0.5 rounded-md font-medium text-slate-600 bg-slate-100">
                                {t}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              )}
            </div>
          </section>
        )

      case "skills":
        if (!sc.skills || !skills.length) return null
        return (
          <section key="skills" id="skills" className="py-24 max-w-6xl mx-auto px-8">
            <motion.div {...inView()}>
              <p className="text-xs font-bold uppercase tracking-[0.2em] mb-3" style={{ color: primary }}>Expertise</p>
              <h2 className="text-4xl font-black text-slate-900 mb-14">{sectionTitle("skills")}</h2>
            </motion.div>
            {d.skillsDisplay === "bars" ? (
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
                      <span className="font-semibold text-slate-800 text-sm">{s.name}</span>
                      {s.level != null && <span className="text-xs text-slate-500 font-medium">{s.level}%</span>}
                    </div>
                    {s.level != null && (
                      <div className="h-1.5 bg-slate-200 rounded-full overflow-hidden">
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
            ) : d.skillsDisplay === "grid" ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {skills.map((s, i) => (
                  <motion.div
                    key={s.id}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.05 }}
                    className="flex items-center gap-2.5 px-3.5 py-3 border border-slate-100 bg-slate-50 rounded-2xl hover:bg-white hover:border-slate-200 hover:shadow-sm transition-all"
                  >
                    <div className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: primary }} />
                    <span className="font-medium text-slate-800 text-sm truncate">{s.name}</span>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="grid md:grid-cols-2 gap-3">
                {skills.map((s, i) => (
                  <motion.div
                    key={s.id}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.07 }}
                    className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50 hover:bg-slate-100 border border-transparent hover:border-slate-200 transition-all"
                  >
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                      style={{ backgroundColor: `${primary}12` }}
                    >
                      <div className="w-2 h-2 rounded-full" style={{ backgroundColor: primary }} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between mb-1.5">
                        <span className="font-semibold text-slate-800 text-sm">{s.name}</span>
                        {s.level != null && <span className="text-xs text-slate-500 font-medium">{s.level}%</span>}
                      </div>
                      {s.level != null && (
                        <div className="h-1 bg-slate-200 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${s.level}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.9, delay: i * 0.05, ease: "easeOut" }}
                            className="h-full rounded-full"
                            style={{ backgroundColor: primary }}
                          />
                        </div>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </section>
        )

      case "experience":
        if (!sc.experience || !experiences.length) return null
        return (
          <section key="experience" id="experience" className="bg-slate-50 py-24">
            <div className="max-w-6xl mx-auto px-8">
              <motion.div {...inView()}>
                <p className="text-xs font-bold uppercase tracking-[0.2em] mb-3" style={{ color: primary }}>Parcours</p>
                <h2 className="text-4xl font-black text-slate-900 mb-14">{sectionTitle("experience")}</h2>
              </motion.div>
              <div className="space-y-4">
                {experiences.map((e, i) => (
                  <motion.div
                    key={e.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.1 }}
                    whileHover={{ x: 4 }}
                    className="bg-white rounded-2xl p-6 border border-slate-100 hover:border-slate-200 hover:shadow-md transition-all flex gap-5 items-start"
                  >
                    <div
                      className="w-2 h-2 rounded-full mt-2 shrink-0"
                      style={{ backgroundColor: primary }}
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-start justify-between gap-2 mb-1">
                        <div>
                          <h3 className="font-bold text-slate-900">{e.role}</h3>
                          <p className="font-semibold text-sm mt-0.5" style={{ color: primary }}>{e.company}</p>
                        </div>
                        <span className="text-xs text-slate-600 bg-slate-100 px-3 py-1.5 rounded-full font-medium whitespace-nowrap">
                          {e.startDate} — {e.endDate ?? "Présent"}
                        </span>
                      </div>
                      {e.description && (
                        <p className="text-sm text-slate-500 mt-2 leading-relaxed">{e.description}</p>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        )

      case "education":
        if (!sc.education || !education.length) return null
        return (
          <section key="education" id="education" className="py-24 max-w-6xl mx-auto px-8">
            <motion.div {...inView()}>
              <p className="text-xs font-bold uppercase tracking-[0.2em] mb-3" style={{ color: primary }}>Académique</p>
              <h2 className="text-4xl font-black text-slate-900 mb-14">{sectionTitle("education")}</h2>
            </motion.div>
            <div className="space-y-4">
              {education.map((e, i) => (
                <motion.div
                  key={e.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  whileHover={{ x: 4 }}
                  className="bg-slate-50 rounded-2xl p-6 border border-slate-100 hover:border-slate-200 hover:bg-white hover:shadow-sm transition-all flex gap-5 items-start"
                >
                  <div className="w-2 h-2 rounded-full mt-2 shrink-0" style={{ backgroundColor: primary }} />
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-start justify-between gap-2 mb-1">
                      <div>
                        <h3 className="font-bold text-slate-900">{e.degree}{e.field ? ` — ${e.field}` : ""}</h3>
                        <p className="font-semibold text-sm mt-0.5" style={{ color: primary }}>{e.school}</p>
                      </div>
                      <span className="text-xs text-slate-500 bg-slate-200/70 px-3 py-1.5 rounded-full font-medium whitespace-nowrap">
                        {e.startDate} — {e.endDate ?? "Présent"}
                      </span>
                    </div>
                    {e.description && (
                      <p className="text-sm text-slate-500 mt-2 leading-relaxed">{e.description}</p>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </section>
        )

      case "services":
        if (!sc.services || !services.length) return null
        return (
          <section key="services" id="services" className="bg-slate-50 py-24">
            <div className="max-w-6xl mx-auto px-8">
              <motion.div {...inView()}>
                <p className="text-xs font-bold uppercase tracking-[0.2em] mb-3" style={{ color: primary }}>Prestations</p>
                <h2 className="text-4xl font-black text-slate-900 mb-14">{sectionTitle("services")}</h2>
              </motion.div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
                {services.map((s, i) => (
                  <motion.div
                    key={s.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.1 }}
                    whileHover={{ y: -4, boxShadow: "0 12px 32px rgba(0,0,0,0.08)" }}
                    className="bg-white rounded-2xl p-6 border border-slate-100 transition-all"
                  >
                    <div className="flex items-start justify-between gap-2 mb-3">
                      <h3 className="font-bold text-slate-900">{s.title}</h3>
                      {s.price && (
                        <span
                          className="text-xs font-bold shrink-0 px-2.5 py-1 rounded-lg"
                          style={{ color: primary, backgroundColor: `${primary}12` }}
                        >
                          {s.price}
                        </span>
                      )}
                    </div>
                    {s.description && (
                      <p className="text-sm text-slate-500 leading-relaxed">{s.description}</p>
                    )}
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        )

      case "contact":
        if (!sc.contact) return null
        return (
          <section key="contact" id="contact" className="py-24 max-w-6xl mx-auto px-8">
            <motion.div {...inView()}>
              <p className="text-xs font-bold uppercase tracking-[0.2em] mb-3" style={{ color: primary }}>Contact</p>
              <h2 className="text-4xl font-black text-slate-900 mb-14">{sectionTitle("contact")}</h2>
            </motion.div>
            <motion.div {...inView(0.05)} className="max-w-lg">
              {user.email && (
                <p className="text-sm text-slate-500 mb-6 leading-relaxed">
                  Envoyez-moi un message directement ou écrivez à{" "}
                  <a href={`mailto:${user.email}`} className="font-medium hover:underline" style={{ color: primary }}>
                    {user.email}
                  </a>.
                </p>
              )}
              <ContactForm portfolioId={portfolio.id} primaryColor={primary} theme="light" />
            </motion.div>
          </section>
        )

      default:
        return null
    }
  }

  return (
    <div className={cn(jakarta.className, "min-h-screen bg-white text-slate-900")}>

      {/* Sticky Nav */}
      <motion.nav
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="sticky top-0 z-20 bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-[0_1px_0_rgba(0,0,0,0.04)]"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-8 py-3.5 flex items-center justify-between gap-4 lg:gap-8">
          {/* Left: avatar + name */}
          <div className="flex items-center gap-3 min-w-0">
            {user.image ? (
              <div className="w-8 h-8 shrink-0 rounded-full overflow-hidden relative ring-1 ring-black/5">
                <Image src={user.image} alt={user.name ?? ""} fill className="object-cover" />
              </div>
            ) : (
              <div
                className="w-8 h-8 shrink-0 rounded-full flex items-center justify-center text-white text-xs font-bold"
                style={{ backgroundColor: primary, color: onPrimary }}
              >
                {user.name?.[0]?.toUpperCase()}
              </div>
            )}
            <span className="font-bold text-slate-900 text-sm truncate">{user.name}</span>
          </div>

          {/* Center: nav links */}
          <div className="hidden lg:flex items-center gap-8 text-sm font-medium text-slate-500 whitespace-nowrap">
            {sc.order.filter(id => id !== "contact").map(id => {
              const hasContent =
                (id === "projects" && sc.projects && projects.length > 0) ||
                (id === "skills" && sc.skills && skills.length > 0) ||
                (id === "experience" && sc.experience && experiences.length > 0) ||
                (id === "education" && sc.education && education.length > 0) ||
                (id === "services" && sc.services && services.length > 0)
              if (!hasContent) return null
              return (
                <a key={id} href={`#${id}`} className="hover:text-slate-900 transition-colors">
                  {sectionTitle(id)}
                </a>
              )
            })}
          </div>

          {/* Right: CTA */}
          {sc.contact && user.email && (
            <a
              href={`mailto:${user.email}`}
              className="shrink-0 text-sm font-bold text-white px-4 sm:px-5 py-2.5 rounded-xl hover:opacity-90 transition-all shadow-md"
              style={{ backgroundColor: primary, color: onPrimary, boxShadow: `0 4px 14px ${primary}35` }}
            >
              Me contacter
            </a>
          )}
        </div>
      </motion.nav>

      {/* Hero — split layout */}
      <section className="relative max-w-6xl mx-auto px-8 py-20 lg:py-32 overflow-hidden">
        {/* Subtle ambient glow */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full blur-[120px] pointer-events-none"
          style={{ background: `radial-gradient(circle, ${primary}0c, transparent)` }} />
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] rounded-full blur-[100px] pointer-events-none"
          style={{ background: `radial-gradient(circle, ${primary}06, transparent)` }} />
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div>
            {user.profession && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1, duration: 0.5 }}
                className="flex items-center gap-3 mb-8"
              >
                <div className="w-10 h-px" style={{ backgroundColor: primary }} />
                <span className="text-sm font-bold uppercase tracking-[0.2em]" style={{ color: primary }}>
                  {user.profession}
                </span>
              </motion.div>
            )}
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-5xl lg:text-6xl font-black leading-none tracking-tight text-slate-900 mb-6"
            >
              {user.name}
            </motion.h1>
            {user.bio && (
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35, duration: 0.5 }}
                className="text-lg text-slate-500 leading-relaxed max-w-lg mb-10"
              >
                {user.bio}
              </motion.p>
            )}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="flex flex-wrap items-center gap-4"
            >
              {sc.contact && user.email && (
                <motion.a
                  href={`mailto:${user.email}`}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl font-bold text-sm text-white hover:opacity-90 transition-all"
                  style={{ backgroundColor: primary, color: onPrimary, boxShadow: `0 8px 24px ${primary}30` }}
                >
                  <Mail className="w-4 h-4" />
                  Me contacter
                </motion.a>
              )}
              {sc.projects && projects.length > 0 && (
                <a
                  href="#projects"
                  className="text-sm font-semibold text-slate-500 hover:text-slate-900 transition-colors underline-offset-4 hover:underline"
                >
                  Voir mes projets →
                </a>
              )}
            </motion.div>
          </div>

          {/* Right: photo or gradient */}
          {user.image ? (
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="relative flex justify-center lg:justify-end"
            >
              <div className="relative w-72 h-80">
                {/* Tilted accent bg */}
                <div
                  className="absolute inset-0 rounded-3xl rotate-2 opacity-25"
                  style={{ backgroundColor: primary }}
                />
                {/* Photo */}
                <div className="relative rounded-3xl overflow-hidden shadow-2xl w-72 h-80 -rotate-1">
                  <Image src={user.image} alt={user.name ?? ""} fill className="object-cover" />
                </div>
                {/* Stats chip */}
                {projects.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.85, duration: 0.5 }}
                    className="absolute -bottom-5 -left-5 bg-white rounded-2xl px-5 py-4 shadow-xl border border-slate-100"
                  >
                    <div className="flex items-center gap-3">
                      <TrendingUp className="w-5 h-5 shrink-0" style={{ color: primary }} />
                      <div>
                        <p className="text-2xl font-black leading-none" style={{ color: primary }}>
                          {projects.length}
                        </p>
                        <p className="text-xs text-slate-500 font-medium mt-0.5">Projets réalisés</p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="hidden lg:flex items-center justify-center h-72 rounded-3xl overflow-hidden"
              style={{ background: `radial-gradient(ellipse at 60% 40%, ${primary}22 0%, ${primary}08 60%, transparent 100%)` }}
            >
              <span className="text-8xl font-black opacity-10 select-none" style={{ color: primary }}>
                {user.name?.[0]?.toUpperCase()}
              </span>
            </motion.div>
          )}
        </div>
      </section>

      {/* Stats bar */}
      {(projects.length > 0 || yearsExp || sc.contact) && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.5 }}
          className="border-y border-slate-100"
        >
          <div className="max-w-6xl mx-auto px-8 py-8 flex flex-wrap items-center gap-8 md:gap-0 md:divide-x divide-slate-100">
            {projects.length > 0 && (
              <div className="md:pr-10 lg:pr-16">
                <p className="text-2xl font-black text-slate-900">{projects.length}</p>
                <p className="text-xs text-slate-500 font-medium mt-0.5 uppercase tracking-wider">Projets réalisés</p>
              </div>
            )}
            {yearsExp && (
              <div className="md:px-10 lg:px-16">
                <p className="text-2xl font-black text-slate-900">{yearsExp}+</p>
                <p className="text-xs text-slate-500 font-medium mt-0.5 uppercase tracking-wider">Ans d&apos;expérience</p>
              </div>
            )}
            {sc.contact && user.email && (
              <div className="md:pl-10 lg:pl-16">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <p className="text-sm font-bold text-emerald-700">Disponible</p>
                </div>
                <p className="text-xs text-slate-500 font-medium mt-0.5 uppercase tracking-wider">Pour de nouveaux projets</p>
              </div>
            )}
          </div>
        </motion.div>
      )}

      {sc.order.map((id) => renderSection(id))}

      <footer className="py-10 text-center text-sm text-slate-500 border-t border-slate-100">
        {user.name} © {new Date().getFullYear()} ·{" "}
        <Link href="/" className="hover:text-slate-500 transition-colors">Portflow</Link>
      </footer>
    </div>
  )
}
