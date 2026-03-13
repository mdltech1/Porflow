"use client"

import type { PortfolioData, SectionsConfig } from "@/db/schema"
import Image from "next/image"
import { ExternalLink, Mail, Terminal, ArrowRight, ArrowUpRight } from "lucide-react"
import { motion } from "framer-motion"
import { getDesignTokens } from "@/lib/design-tokens"
import { cn } from "@/lib/utils"
import { ContactForm } from "@/components/portfolio/ContactForm"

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

export function DeveloperTemplate({ user, portfolio, projects, skills, experiences, education, services }: PortfolioData) {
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
          <section key="projects" id="projects" className="mb-24">
            <motion.div {...inView()} className="flex items-center gap-4 mb-10">
              <h2 className="text-2xl font-black">{sectionTitle("projects")}</h2>
              <div className="flex-1 h-px bg-[#21262d]" />
            </motion.div>
            {d.projectsIsList ? (
              <div className="space-y-1">
                {projects.map((p, i) => (
                  <motion.a key={p.id} href={p.link ?? "#"} target={p.link ? "_blank" : undefined} rel="noopener noreferrer"
                    initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.08 }}
                    whileHover={{ x: 4 }}
                    className="group flex items-start gap-5 p-5 -mx-5 hover:bg-[#161b22] transition-colors border border-transparent hover:border-[#21262d] rounded-2xl">
                    {p.imageUrl ? (
                      <div className="w-16 h-16 overflow-hidden shrink-0 relative rounded-xl ring-1 ring-white/5">
                        <Image src={p.imageUrl} alt={p.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                      </div>
                    ) : (
                      <div className="w-16 h-16 shrink-0 flex items-center justify-center text-xl font-black rounded-xl"
                        style={{ background: `linear-gradient(135deg, ${primary}99, ${primary})`, color: "#0d1117" }}>{p.title[0]}</div>
                    )}
                    <div className="flex-1 min-w-0 pt-1">
                      <div className="flex items-center gap-2 mb-1.5">
                        <h3 className="font-bold text-[#e6edf3]">{p.title}</h3>
                        {p.link && <ArrowUpRight className="w-3.5 h-3.5 text-[#7d8590] group-hover:text-[#e6edf3] transition-all" />}
                      </div>
                      {p.description && <p className="text-sm text-[#7d8590] leading-relaxed line-clamp-2 mb-2">{p.description}</p>}
                      {p.technologies.length > 0 && (
                        <div className="flex flex-wrap gap-1.5">
                          {p.technologies.map((t) => (
                            <span key={t} className="text-xs px-2 py-1 rounded-md font-medium" style={{ color: primary, backgroundColor: `${primary}12` }}>{t}</span>
                          ))}
                        </div>
                      )}
                    </div>
                  </motion.a>
                ))}
              </div>
            ) : (
              <motion.div
                initial="hidden" whileInView="visible" viewport={{ once: true }}
                variants={{ visible: { transition: { staggerChildren: 0.12 } } }}
                className={cn("grid gap-5", d.projectsGrid)}
              >
                {projects.map((p) => (
                  <motion.div
                    key={p.id}
                    variants={{ hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0 } }}
                    whileHover={{ y: -6 }}
                    transition={{ duration: 0.3 }}
                    className="group bg-[#161b22] border border-[#21262d] rounded-2xl overflow-hidden hover:border-[#30363d]"
                  >
                    {p.imageUrl && (
                      <div className="h-44 relative overflow-hidden">
                        <Image src={p.imageUrl} alt={p.title} fill className="object-cover opacity-70 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500" />
                        <div className="absolute inset-0" style={{ background: "linear-gradient(to top, #161b22 0%, transparent 60%)" }} />
                      </div>
                    )}
                    <div className="p-5">
                      <div className="flex items-start justify-between gap-3 mb-3">
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 rounded-full" style={{ backgroundColor: primary }} />
                          <h3 className="font-bold text-[#e6edf3]">{p.title}</h3>
                        </div>
                        {p.link && (
                          <a href={p.link} target="_blank" rel="noopener noreferrer" className="text-[#7d8590] hover:text-[#e6edf3] transition-colors">
                            <ExternalLink className="w-4 h-4" />
                          </a>
                        )}
                      </div>
                      {p.description && <p className="text-sm text-[#7d8590] leading-relaxed mb-4 line-clamp-2">{p.description}</p>}
                      {p.technologies.length > 0 && (
                        <div className="flex flex-wrap gap-1.5">
                          {p.technologies.map((t) => (
                            <span key={t} className="text-xs px-2 py-1 rounded-md font-medium" style={{ color: primary, backgroundColor: `${primary}12` }}>{t}</span>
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
            <motion.div {...inView()} className="flex items-center gap-4 mb-10">
              <h2 className="text-2xl font-black">{sectionTitle("skills")}</h2>
              <div className="flex-1 h-px bg-[#21262d]" />
            </motion.div>
            {d.skillsDisplay === "bars" ? (
              <div className="space-y-4">
                {skills.map((s, i) => (
                  <motion.div key={s.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.06 }}>
                    <div className="flex justify-between items-center mb-1.5">
                      <span className="font-medium text-[#e6edf3] text-sm">{s.name}</span>
                      {s.level != null && <span className="text-xs text-[#7d8590]">{s.level}%</span>}
                    </div>
                    {s.level != null && (
                      <div className="h-1.5 bg-[#21262d] rounded-full overflow-hidden">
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
                    className="flex items-center gap-2.5 px-3 py-2.5 border border-[#21262d] bg-[#161b22] rounded-xl">
                    <div className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: primary }} />
                    <span className="font-medium text-[#e6edf3] text-sm truncate">{s.name}</span>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 gap-3">
                {skills.map((s, i) => (
                  <motion.div
                    key={s.id}
                    initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.06 }}
                    className="flex items-center gap-4 bg-[#161b22] border border-[#21262d] p-4 rounded-xl"
                  >
                    <span className="text-sm font-semibold text-[#e6edf3] w-28 shrink-0">{s.name}</span>
                    <div className="flex-1 h-1.5 bg-[#21262d] rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }} whileInView={{ width: `${s.level}%` }} viewport={{ once: true }}
                        transition={{ duration: 0.9, delay: i * 0.05, ease: "easeOut" }}
                        className="h-full rounded-full" style={{ backgroundColor: primary }}
                      />
                    </div>
                    <span className="text-xs text-[#7d8590] w-8 text-right">{s.level}%</span>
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
            <motion.div {...inView()} className="flex items-center gap-4 mb-10">
              <h2 className="text-2xl font-black">{sectionTitle("experience")}</h2>
              <div className="flex-1 h-px bg-[#21262d]" />
            </motion.div>
            <div className="space-y-4">
              {experiences.map((e, i) => (
                <motion.div
                  key={e.id}
                  initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  whileHover={{ x: 4 }}
                  className="bg-[#161b22] border border-[#21262d] rounded-2xl p-6 hover:border-[#30363d] transition-colors"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                    <div>
                      <h3 className="font-bold text-[#e6edf3] text-lg">{e.role}</h3>
                      <p className="font-semibold text-sm" style={{ color: primary }}>{e.company}</p>
                    </div>
                    <span className="text-xs text-[#7d8590] bg-[#21262d] px-3 py-1.5 rounded-full font-medium whitespace-nowrap">
                      {e.startDate} → {e.endDate ?? "Présent"}
                    </span>
                  </div>
                  {e.description && <p className="text-sm text-[#7d8590] leading-relaxed mt-3">{e.description}</p>}
                </motion.div>
              ))}
            </div>
          </section>
        )

      case "education":
        if (!sc.education || !education.length) return null
        return (
          <section key="education" id="education" className="mb-24">
            <motion.div {...inView()} className="flex items-center gap-4 mb-10">
              <h2 className="text-2xl font-black">{sectionTitle("education")}</h2>
              <div className="flex-1 h-px bg-[#21262d]" />
            </motion.div>
            <div className="space-y-4">
              {education.map((e, i) => (
                <motion.div
                  key={e.id}
                  initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  whileHover={{ x: 4 }}
                  className="bg-[#161b22] border border-[#21262d] rounded-2xl p-6 hover:border-[#30363d] transition-colors"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                    <div>
                      <h3 className="font-bold text-[#e6edf3] text-lg">{e.degree}{e.field ? ` — ${e.field}` : ""}</h3>
                      <p className="font-semibold text-sm" style={{ color: primary }}>{e.school}</p>
                    </div>
                    <span className="text-xs text-[#7d8590] bg-[#21262d] px-3 py-1.5 rounded-full font-medium whitespace-nowrap">
                      {e.startDate} → {e.endDate ?? "Présent"}
                    </span>
                  </div>
                  {e.description && <p className="text-sm text-[#7d8590] leading-relaxed mt-3">{e.description}</p>}
                </motion.div>
              ))}
            </div>
          </section>
        )

      case "services":
        if (!sc.services || !services.length) return null
        return (
          <section key="services" id="services" className="mb-24">
            <motion.div {...inView()} className="flex items-center gap-4 mb-10">
              <h2 className="text-2xl font-black">{sectionTitle("services")}</h2>
              <div className="flex-1 h-px bg-[#21262d]" />
            </motion.div>
            <div className="grid sm:grid-cols-2 gap-4">
              {services.map((s, i) => (
                <motion.div
                  key={s.id}
                  initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="bg-[#161b22] border border-[#21262d] rounded-2xl p-6 hover:border-[#30363d] transition-colors"
                >
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <h3 className="font-bold text-[#e6edf3]">{s.title}</h3>
                    {s.price && <span className="text-xs font-bold shrink-0 px-2 py-1 rounded-lg" style={{ color: primary, backgroundColor: `${primary}15` }}>{s.price}</span>}
                  </div>
                  {s.description && <p className="text-sm text-[#7d8590] leading-relaxed">{s.description}</p>}
                </motion.div>
              ))}
            </div>
          </section>
        )

      case "contact":
        if (!sc.contact) return null
        return (
          <section key="contact" id="contact" className="mb-24">
            <motion.div {...inView()} className="flex items-center gap-4 mb-10">
              <h2 className="text-2xl font-black">{sectionTitle("contact")}</h2>
              <div className="flex-1 h-px bg-[#21262d]" />
            </motion.div>
            <motion.div {...inView(0.05)} className="max-w-lg">
              {user.email && (
                <p className="text-sm text-[#7d8590] mb-6">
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
    <div className="min-h-screen bg-[#0d1117] text-[#e6edf3]" style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}>

      {/* Nav */}
      <motion.nav
        initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
        className="sticky top-0 z-20 bg-[#0d1117]/90 backdrop-blur border-b border-[#21262d] px-8 py-4 flex items-center justify-between"
      >
        <div className="flex items-center gap-2 text-sm font-semibold" style={{ color: primary }}>
          <Terminal className="w-4 h-4" />
          {user.name?.split(" ")[0].toLowerCase()}.dev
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
            return <a key={id} href={`#${id}`} className="hover:text-white transition-colors">{sectionTitle(id)}</a>
          })}
        </div>
        {sc.contact && user.email && (
          <a href={`mailto:${user.email}`}
            className="text-sm font-semibold px-4 py-2 rounded-lg border hover:opacity-80 transition-all"
            style={{ color: primary, borderColor: `${primary}40`, backgroundColor: `${primary}10` }}>
            Contact
          </a>
        )}
      </motion.nav>

      <div className="max-w-5xl mx-auto px-8 py-20">

        {/* Hero */}
        <section className="py-12 mb-24">
          <div className="flex flex-col md:flex-row gap-12 items-start md:items-center">
            <div className="flex-1">
              {user.image && (
                <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }}
                  className="w-20 h-20 rounded-2xl overflow-hidden relative mb-8 ring-2 ring-[#30363d]">
                  <Image src={user.image} alt={user.name ?? ""} fill className="object-cover" />
                </motion.div>
              )}
              <motion.div initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1, duration: 0.5 }}
                className="flex items-center gap-2 mb-4">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-sm text-[#7d8590]">Disponible pour de nouveaux projets</span>
              </motion.div>
              <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.6 }}
                className="text-5xl md:text-6xl font-black leading-tight tracking-tight mb-4">
                {user.name}
              </motion.h1>
              {user.profession && (
                <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.5 }}
                  className="text-xl font-semibold mb-6" style={{ color: primary }}>
                  {user.profession}
                </motion.p>
              )}
              {user.bio && (
                <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 0.5 }}
                  className="text-[#7d8590] text-lg leading-relaxed max-w-lg mb-8">
                  {user.bio}
                </motion.p>
              )}
              <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.5 }}
                className="flex flex-wrap gap-3">
                {sc.contact && user.email && (
                  <motion.a href={`mailto:${user.email}`} whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm text-black hover:opacity-90 transition-all"
                    style={{ backgroundColor: primary }}>
                    <Mail className="w-4 h-4" />
                    Me contacter
                  </motion.a>
                )}
                <a href="#projects"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm border border-[#30363d] text-[#7d8590] hover:text-white hover:border-[#7d8590] transition-all">
                  Voir mes projets <ArrowRight className="w-4 h-4" />
                </a>
              </motion.div>
            </div>

            {skills.length > 0 && (
              <motion.div
                initial={{ opacity: 0, x: 32 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4, duration: 0.6 }}
                className="md:w-64 bg-[#161b22] border border-[#21262d] rounded-2xl p-5 shrink-0"
              >
                <p className="text-xs text-[#7d8590] font-semibold uppercase tracking-widest mb-4">Stack technique</p>
                <div className="flex flex-wrap gap-2">
                  {skills.slice(0, 10).map((s, i) => (
                    <motion.span
                      key={s.id}
                      initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.6 + i * 0.05 }}
                      className="text-xs px-2.5 py-1.5 rounded-lg font-medium border"
                      style={{ color: primary, borderColor: `${primary}30`, backgroundColor: `${primary}10` }}
                    >
                      {s.name}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            )}
          </div>
        </section>

        {sc.order.map((id) => renderSection(id))}

      </div>

      <footer className="border-t border-[#21262d] py-8 text-center text-xs text-[#7d8590]">
        {user.name} · <a href="/" className="hover:text-white transition-colors">Portflow</a>
      </footer>
    </div>
  )
}
