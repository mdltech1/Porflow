"use client"

import { readableTextOn } from "@/lib/color"
import type { PortfolioData, SectionsConfig } from "@/db/schema"
import Link from "next/link"
import Image from "@/components/ui/SafeImage"
import { JetBrains_Mono } from "next/font/google"
import { Inter } from "next/font/google"
import { ExternalLink, Mail, ArrowRight, ArrowUpRight, Terminal } from "lucide-react"
import { motion } from "framer-motion"
import { getDesignTokens } from "@/lib/design-tokens"
import { cn } from "@/lib/utils"
import { ContactForm } from "@/components/portfolio/ContactForm"

const mono = JetBrains_Mono({ preload: false, subsets: ["latin"], display: "swap" })
const inter = Inter({ preload: false, subsets: ["latin"], display: "swap" })

const inView = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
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

export function DeveloperTemplate({ user, portfolio, projects, skills, experiences, education, services }: PortfolioData) {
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

  /* Skill bar rendered as terminal-style block characters */
  function SkillBar({ level }: { level: number | null }) {
    if (level == null) return null
    const filled = Math.round((level / 100) * 10)
    const empty = 10 - filled
    return (
      <span className={cn(mono.className, "text-xs")}>
        <span style={{ color: primary }}>{"█".repeat(filled)}</span>
        <span className="text-[#21262d]">{"░".repeat(empty)}</span>
        <span className="text-[#7d8590] ml-1">{level}%</span>
      </span>
    )
  }

  function renderSection(id: string) {
    switch (id) {
      case "projects":
        if (!sc.projects || !projects.length) return null
        return (
          <section key="projects" id="projects" className="mb-24">
            {/* // projects — code comment style header */}
            <motion.div {...inView()} className="flex items-center gap-3 mb-10">
              <h2 className={cn(mono.className, "text-sm text-[#7d8590]")}>
                <span style={{ color: primary }}>{"//"}</span> {sectionTitle("projects").toLowerCase()}
              </h2>
              <div className="flex-1 h-px bg-[#21262d]" />
              <span className={cn(mono.className, "text-xs text-[#7d8590]")}>{projects.length} items</span>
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
                    className="group flex items-start gap-5 p-5 -mx-5 hover:bg-[#161b22] transition-colors border border-transparent hover:border-[#21262d] rounded-2xl"
                  >
                    {p.imageUrl ? (
                      <div className="w-16 h-16 overflow-hidden shrink-0 relative rounded-xl ring-1 ring-white/5">
                        <Image src={p.imageUrl} alt={p.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                      </div>
                    ) : (
                      <div
                        className="w-16 h-16 shrink-0 flex items-center justify-center text-xl font-black rounded-xl"
                        style={{ background: `linear-gradient(135deg, ${primary}99, ${primary})`, color: "#0d1117" }}
                      >
                        {p.title[0]}
                      </div>
                    )}
                    <div className="flex-1 min-w-0 pt-1">
                      <div className="flex items-center gap-2 mb-1.5">
                        <h3 className="font-bold text-[#e6edf3]">{p.title}</h3>
                        {p.link && <ArrowUpRight className="w-3.5 h-3.5 text-[#7d8590] group-hover:text-[#e6edf3] transition-all" />}
                      </div>
                      {p.description && (
                        <p className="text-sm text-[#7d8590] leading-relaxed line-clamp-2 mb-2">{p.description}</p>
                      )}
                      {p.technologies.length > 0 && (
                        <div className="flex flex-wrap gap-1.5">
                          {p.technologies.map((t) => (
                            <span
                              key={t}
                              className={cn(mono.className, "text-xs px-2 py-1 rounded-md font-medium")}
                              style={{ color: primary, backgroundColor: `${primary}14` }}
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
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
                className={cn("grid gap-5", d.projectsGrid)}
              >
                {projects.map((p) => (
                  <motion.div
                    key={p.id}
                    variants={{ hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0 } }}
                    whileHover={{ y: -6 }}
                    transition={{ duration: 0.3 }}
                    className="group bg-[#161b22] border border-[#21262d] rounded-2xl overflow-hidden hover:border-[#30363d] transition-colors"
                  >
                    {p.imageUrl ? (
                      <div className="h-44 relative overflow-hidden">
                        <Image
                          src={p.imageUrl}
                          alt={p.title}
                          fill
                          className="object-cover opacity-70 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                        />
                        <div className="absolute inset-0" style={{ background: "linear-gradient(to top, #161b22 0%, transparent 60%)" }} />
                        {/* Decorative stars */}
                        <div className={cn(mono.className, "absolute top-3 right-3 text-[10px] text-yellow-400/60 flex items-center gap-1")}>
                          ★ {(p.technologies.length * 137 + p.title.length * 31 + 42) % 900 + 100}
                        </div>
                      </div>
                    ) : (
                      /* Code block preview for projects without image */
                      <div className="h-36 bg-[#0d1117] flex flex-col justify-center px-5 overflow-hidden">
                        <div className={cn(mono.className, "text-xs space-y-1 select-none")}>
                          <div>
                            <span className="text-[#7d8590]">const </span>
                            <span style={{ color: primary }}>{p.title.toLowerCase().replace(/\s+/g, "_")}</span>
                            <span className="text-[#e6edf3]"> = {"{"}</span>
                          </div>
                          {p.technologies.slice(0, 2).map((t, ti) => (
                            <div key={ti} className="pl-4">
                              <span className="text-[#79c0ff]">{ti === 0 ? "stack" : "lang"}</span>
                              <span className="text-[#e6edf3]">: </span>
                              <span className="text-[#a5d6ff]">&quot;{t}&quot;</span>
                              <span className="text-[#e6edf3]">,</span>
                            </div>
                          ))}
                          <div><span className="text-[#e6edf3]">{"}"}</span></div>
                        </div>
                      </div>
                    )}
                    <div className="p-5">
                      <div className="flex items-start justify-between gap-3 mb-2">
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 rounded-full" style={{ backgroundColor: primary }} />
                          <h3 className="font-bold text-[#e6edf3]">{p.title}</h3>
                        </div>
                        {p.link && (
                          <a
                            href={p.link} aria-label={`Voir le projet ${p.title}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#7d8590] hover:text-[#e6edf3] transition-colors shrink-0"
                          >
                            <ExternalLink className="w-4 h-4" />
                          </a>
                        )}
                      </div>
                      {p.description && (
                        <p className="text-sm text-[#7d8590] leading-relaxed mb-4 line-clamp-2">{p.description}</p>
                      )}
                      {p.technologies.length > 0 && (
                        <div className="flex flex-wrap gap-1.5">
                          {p.technologies.map((t) => (
                            <span
                              key={t}
                              className={cn(mono.className, "text-xs px-2 py-1 rounded-md font-medium")}
                              style={{ color: primary, backgroundColor: `${primary}14` }}
                            >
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
          </section>
        )

      case "skills":
        if (!sc.skills || !skills.length) return null
        return (
          <section key="skills" id="skills" className="mb-24">
            {/* # competences — markdown heading style */}
            <motion.div {...inView()} className="flex items-center gap-3 mb-10">
              <h2 className={cn(mono.className, "text-sm")}>
                <span style={{ color: primary }}>#</span>{" "}
                <span className="text-[#e6edf3]">{sectionTitle("skills").toLowerCase()}</span>
              </h2>
              <div className="flex-1 h-px bg-[#21262d]" />
            </motion.div>

            {d.skillsDisplay === "bars" ? (
              <div className="space-y-4">
                {skills.map((s, i) => (
                  <motion.div
                    key={s.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.06 }}
                  >
                    <div className="flex justify-between items-center mb-1.5">
                      <span className={cn(mono.className, "font-medium text-[#e6edf3] text-sm")}>{s.name}</span>
                      {s.level != null && <span className={cn(mono.className, "text-xs text-[#7d8590]")}>{s.level}%</span>}
                    </div>
                    {s.level != null && (
                      <div className="h-1.5 bg-[#21262d] rounded-full overflow-hidden">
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
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {skills.map((s, i) => (
                  <motion.div
                    key={s.id}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.05 }}
                    className="flex items-center gap-2.5 px-3 py-2.5 border border-[#21262d] bg-[#161b22] rounded-xl hover:border-[#30363d] transition-colors"
                  >
                    <div className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: primary }} />
                    <span className={cn(mono.className, "font-medium text-[#e6edf3] text-xs truncate")}>{s.name}</span>
                  </motion.div>
                ))}
              </div>
            ) : (
              /* Default: two-column terminal/config style */
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {skills.map((s, i) => (
                  <motion.div
                    key={s.id}
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.05 }}
                    className="flex items-center gap-3 bg-[#161b22] border border-[#21262d] px-4 py-3 rounded-xl hover:border-[#30363d] transition-colors group"
                  >
                    <span
                      className={cn(mono.className, "text-xs w-28 shrink-0 truncate")}
                      style={{ color: `${primary}cc` }}
                    >
                      {s.name.toLowerCase().replace(/\s+/g, "_")}
                    </span>
                    <span className={cn(mono.className, "text-[#7d8590] text-xs shrink-0")}>:</span>
                    <div className="flex-1 min-w-0">
                      <SkillBar level={s.level} />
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
          <section key="experience" id="experience" className="mb-24">
            {/* > git log --experience */}
            <motion.div {...inView()} className="flex items-center gap-3 mb-10">
              <h2 className={cn(mono.className, "text-sm text-[#7d8590]")}>
                <span style={{ color: primary }}>&gt;</span> git log --{sectionTitle("experience").toLowerCase()}
              </h2>
              <div className="flex-1 h-px bg-[#21262d]" />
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
                  className="bg-[#161b22] border border-[#21262d] rounded-2xl p-6 hover:border-[#30363d] transition-all flex gap-5 items-start group"
                >
                  {/* Commit hash on side */}
                  <div className="shrink-0 pt-0.5">
                    <span
                      className={cn(mono.className, "text-[10px] font-medium px-2 py-1 rounded bg-[#21262d] group-hover:bg-[#30363d] transition-colors")}
                      style={{ color: primary }}
                    >
                      {e.id.slice(0, 7)}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-start justify-between gap-2 mb-1">
                      <div>
                        <h3 className="font-bold text-[#e6edf3]">{e.role}</h3>
                        <p className="font-semibold text-sm mt-0.5" style={{ color: primary }}>{e.company}</p>
                      </div>
                      <span
                        className={cn(mono.className, "text-xs text-[#7d8590] bg-[#21262d] px-3 py-1.5 rounded-full whitespace-nowrap")}
                      >
                        {e.startDate} → {e.endDate ?? "HEAD"}
                      </span>
                    </div>
                    {e.description && (
                      <p className="text-sm text-[#7d8590] leading-relaxed mt-3">{e.description}</p>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </section>
        )

      case "education":
        if (!sc.education || !education.length) return null
        return (
          <section key="education" id="education" className="mb-24">
            <motion.div {...inView()} className="flex items-center gap-3 mb-10">
              <h2 className={cn(mono.className, "text-sm text-[#7d8590]")}>
                <span style={{ color: primary }}>&gt;</span> git log --{sectionTitle("education").toLowerCase()}
              </h2>
              <div className="flex-1 h-px bg-[#21262d]" />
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
                  className="bg-[#161b22] border border-[#21262d] rounded-2xl p-6 hover:border-[#30363d] transition-all flex gap-5 items-start group"
                >
                  <div className="shrink-0 pt-0.5">
                    <span
                      className={cn(mono.className, "text-[10px] font-medium px-2 py-1 rounded bg-[#21262d] group-hover:bg-[#30363d] transition-colors")}
                      style={{ color: primary }}
                    >
                      {e.id.slice(0, 7)}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-start justify-between gap-2 mb-1">
                      <div>
                        <h3 className="font-bold text-[#e6edf3]">{e.degree}{e.field ? ` — ${e.field}` : ""}</h3>
                        <p className="font-semibold text-sm mt-0.5" style={{ color: primary }}>{e.school}</p>
                      </div>
                      <span className={cn(mono.className, "text-xs text-[#7d8590] bg-[#21262d] px-3 py-1.5 rounded-full whitespace-nowrap")}>
                        {e.startDate} → {e.endDate ?? "HEAD"}
                      </span>
                    </div>
                    {e.description && (
                      <p className="text-sm text-[#7d8590] leading-relaxed mt-3">{e.description}</p>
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
          <section key="services" id="services" className="mb-24">
            <motion.div {...inView()} className="flex items-center gap-3 mb-10">
              <h2 className={cn(mono.className, "text-sm")}>
                <span style={{ color: primary }}>#</span>{" "}
                <span className="text-[#e6edf3]">{sectionTitle("services").toLowerCase()}</span>
              </h2>
              <div className="flex-1 h-px bg-[#21262d]" />
            </motion.div>
            <div className="grid sm:grid-cols-2 gap-4">
              {services.map((s, i) => (
                <motion.div
                  key={s.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="bg-[#161b22] border border-[#21262d] rounded-2xl p-6 hover:border-[#30363d] transition-colors"
                >
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <h3 className="font-bold text-[#e6edf3]">{s.title}</h3>
                    {s.price && (
                      <span
                        className={cn(mono.className, "text-xs font-bold shrink-0 px-2 py-1 rounded-lg")}
                        style={{ color: primary, backgroundColor: `${primary}15` }}
                      >
                        {s.price}
                      </span>
                    )}
                  </div>
                  {s.description && (
                    <p className="text-sm text-[#7d8590] leading-relaxed">{s.description}</p>
                  )}
                </motion.div>
              ))}
            </div>
          </section>
        )

      case "contact":
        if (!sc.contact) return null
        return (
          <section key="contact" id="contact" className="mb-24">
            <motion.div {...inView()} className="flex items-center gap-3 mb-10">
              <h2 className={cn(mono.className, "text-sm text-[#7d8590]")}>
                <span style={{ color: primary }}>{"//"}</span> {sectionTitle("contact").toLowerCase()}
              </h2>
              <div className="flex-1 h-px bg-[#21262d]" />
            </motion.div>
            <motion.div {...inView(0.05)} className="max-w-lg">
              {user.email && (
                <p className="text-sm text-[#7d8590] mb-6 leading-relaxed">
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

      default:
        return null
    }
  }

  return (
    <div className={cn(inter.className, "min-h-screen bg-[#0d1117] text-[#e6edf3]")}>

      {/* Sticky nav */}
      <motion.nav
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="sticky top-0 z-20 bg-[#0d1117]/95 backdrop-blur border-b border-[#21262d] px-8 py-3.5 flex items-center justify-between"
      >
        <div className="flex items-center gap-2 text-sm font-semibold" style={{ color: primary }}>
          <Terminal className="w-4 h-4" />
          <span className={cn(mono.className)}>
            {user.name?.split(" ")[0].toLowerCase()}.dev
          </span>
        </div>
        <div className="hidden md:flex items-center gap-6 text-sm text-[#7d8590]">
          {sc.order.filter(id => id !== "contact").map(id => {
            const hasContent =
              (id === "projects" && sc.projects && projects.length > 0) ||
              (id === "skills" && sc.skills && skills.length > 0) ||
              (id === "experience" && sc.experience && experiences.length > 0) ||
              (id === "education" && sc.education && education.length > 0) ||
              (id === "services" && sc.services && services.length > 0)
            if (!hasContent) return null
            return (
              <a key={id} href={`#${id}`} className={cn(mono.className, "hover:text-[#e6edf3] transition-colors text-xs")}>
                {sectionTitle(id).toLowerCase()}
              </a>
            )
          })}
        </div>
        {sc.contact && user.email && (
          <a
            href={`mailto:${user.email}`}
            className={cn(mono.className, "text-xs font-semibold px-4 py-2 rounded-lg border hover:opacity-80 transition-all")}
            style={{ color: primary, borderColor: `${primary}40`, backgroundColor: `${primary}10` }}
          >
            contact
          </a>
        )}
      </motion.nav>

      <div className="max-w-5xl mx-auto px-8 py-20">

        {/* Hero */}
        <section className="py-12 mb-24">
          <div className="flex flex-col md:flex-row gap-12 items-start md:items-start">
            <div className="flex-1">
              {user.image && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                  className="w-20 h-20 rounded-2xl overflow-hidden relative mb-8 ring-2 ring-[#30363d]"
                >
                  <Image src={user.image} alt={user.name ?? ""} fill className="object-cover" />
                </motion.div>
              )}

              {/* Git status badge */}
              <motion.div
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1, duration: 0.5 }}
                className="flex items-center gap-2 mb-5"
              >
                <span className={cn(mono.className, "text-xs px-3 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 flex items-center gap-2")}>
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  ● main — disponible pour de nouveaux projets
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="text-5xl md:text-6xl font-black leading-tight tracking-tight mb-3"
              >
                {user.name}
              </motion.h1>

              {user.profession && (
                <motion.p
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.5 }}
                  className="text-xl font-semibold mb-1 flex items-center gap-2"
                  style={{ color: primary }}
                >
                  {user.profession}
                  {/* Blinking cursor */}
                  <span className="inline-block w-0.5 h-5 animate-pulse" style={{ backgroundColor: primary }} />
                </motion.p>
              )}

              {user.bio && (
                <motion.p
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.5 }}
                  className="text-[#7d8590] text-base leading-relaxed max-w-lg mb-6 mt-4"
                >
                  {user.bio}
                </motion.p>
              )}

              {/* Stats row */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45, duration: 0.5 }}
                className={cn(mono.className, "flex flex-wrap items-center gap-6 mb-8 text-xs text-[#7d8590]")}
              >
                {projects.length > 0 && (
                  <span>
                    <span style={{ color: primary }}>{projects.length}</span> projets
                  </span>
                )}
                {yearsExp && (
                  <span>
                    <span style={{ color: primary }}>{yearsExp}+</span> ans
                  </span>
                )}
                {skills.length > 0 && (
                  <span>
                    <span style={{ color: primary }}>{skills.length}</span> technos
                  </span>
                )}
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.55, duration: 0.5 }}
                className="flex flex-wrap gap-3"
              >
                {sc.contact && user.email && (
                  <motion.a
                    href={`mailto:${user.email}`}
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.97 }}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm text-black hover:opacity-90 transition-all"
                    style={{ backgroundColor: primary, color: onPrimary }}
                  >
                    <Mail className="w-4 h-4" />
                    Me contacter
                  </motion.a>
                )}
                {sc.projects && projects.length > 0 && (
                  <a
                    href="#projects"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm border border-[#30363d] text-[#7d8590] hover:text-[#e6edf3] hover:border-[#7d8590] transition-all"
                  >
                    <span className={mono.className}>./projects</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                )}
              </motion.div>
            </div>

            {/* Terminal skills panel */}
            {skills.length > 0 && (
              <motion.div
                initial={{ opacity: 0, x: 32 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="md:w-64 bg-[#161b22] border border-[#21262d] rounded-2xl overflow-hidden shrink-0"
                style={{ boxShadow: `0 0 40px ${primary}18, 0 0 80px ${primary}08` }}
              >
                {/* Terminal bar */}
                <div className="flex items-center gap-2 px-4 py-3 border-b border-[#21262d] bg-[#0d1117]">
                  <div className="w-3 h-3 rounded-full bg-[#ff5f57]" />
                  <div className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
                  <div className="w-3 h-3 rounded-full bg-[#28c840]" />
                  <span className={cn(mono.className, "text-[10px] text-[#7d8590] ml-2")}>~/skills.json</span>
                </div>
                <div className="p-4">
                  <div className={cn(mono.className, "text-[10px] text-[#7d8590] mb-3")}>
                    <span style={{ color: primary }}>$</span> cat skills.json
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {skills.slice(0, 12).map((s, i) => (
                      <motion.span
                        key={s.id}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.6 + i * 0.04 }}
                        className={cn(mono.className, "text-[10px] px-2 py-1 rounded border")}
                        style={{ color: primary, borderColor: `${primary}30`, backgroundColor: `${primary}10` }}
                      >
                        {s.name}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </section>

        {sc.order.map((id) => renderSection(id))}
      </div>

      <footer className="border-t border-[#21262d] py-8 text-center">
        <span className={cn(mono.className, "text-xs text-[#7d8590]")}>
          {user.name} ·{" "}
          <Link href="/" className="hover:text-[#e6edf3] transition-colors">Portflow</Link>
        </span>
      </footer>
    </div>
  )
}
