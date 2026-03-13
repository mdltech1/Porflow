"use client"

import type { PortfolioData, SectionsConfig } from "@/db/schema"
import Image from "next/image"
import { ArrowUpRight, Mail } from "lucide-react"
import { ContactForm } from "@/components/portfolio/ContactForm"
import { motion } from "framer-motion"
import { getDesignTokens } from "@/lib/design-tokens"
import { cn } from "@/lib/utils"

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, delay, ease: "easeOut" as const },
})

const inView = (delay = 0) => ({
  initial: { opacity: 0, y: 32 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.55, delay, ease: "easeOut" as const },
})

const DEFAULT_TITLES: Record<string, string> = {
  projects: "Projets",
  skills: "Compétences",
  experience: "Expérience",
  contact: "Contact",
  education: "Formation",
  services: "Services",
}

export function MinimalTemplate({ user, portfolio, projects, skills, experiences, education, services }: PortfolioData) {
  const primary = portfolio.themeColor
  const raw = portfolio.sectionsVisible as Partial<SectionsConfig>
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
  const d = getDesignTokens(portfolio.designOptions as Parameters<typeof getDesignTokens>[0])

  function sectionTitle(id: string) {
    return sc.titles[id] || DEFAULT_TITLES[id] || id
  }

  function renderSection(id: string) {
    switch (id) {
      case "projects":
        if (!sc.projects || !projects.length) return null
        return (
          <section key="projects" id="projects">
            {d.dividers && <div className="h-px bg-gray-100 mb-8" />}
            <motion.p {...inView()} className="text-[11px] font-semibold uppercase tracking-widest text-gray-300 mb-8">{sectionTitle("projects")}</motion.p>
            {d.projectsIsList ? (
              <div className="space-y-1">
                {projects.map((p, i) => (
                  <motion.a key={p.id} href={p.link ?? "#"} target={p.link ? "_blank" : undefined} rel="noopener noreferrer"
                    {...inView(i * 0.08)} whileHover={{ x: 4 }}
                    className={cn("group flex items-start gap-5 p-5 -mx-5 hover:bg-gray-50 transition-colors border border-transparent hover:border-gray-100", d.radius.card)}>
                    {p.imageUrl ? (
                      <div className={cn("w-16 h-16 overflow-hidden shrink-0 relative ring-1 ring-black/5", d.radius.card)}>
                        <Image src={p.imageUrl} alt={p.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                      </div>
                    ) : (
                      <div className={cn("w-16 h-16 shrink-0 flex items-center justify-center text-xl font-black text-white", d.radius.card)}
                        style={{ background: `linear-gradient(135deg, ${primary}99, ${primary})` }}>{p.title[0]}</div>
                    )}
                    <div className="flex-1 min-w-0 pt-1">
                      <div className={cn("flex items-center gap-2 mb-1.5")}>
                        <h3 className={cn("font-semibold text-gray-900", d.fontSizeBase.body)}>{p.title}</h3>
                        {p.link && <ArrowUpRight className="w-3.5 h-3.5 text-gray-300 group-hover:text-gray-600 transition-all" />}
                      </div>
                      {p.description && <p className={cn("text-gray-500 leading-relaxed line-clamp-2 mb-2", d.fontSizeBase.body)}>{p.description}</p>}
                      {p.technologies.length > 0 && (
                        <div className="flex flex-wrap gap-1.5">
                          {p.technologies.map((t) => <span key={t} className={cn("text-xs px-2 py-0.5 bg-gray-100 text-gray-500", d.radius.badge)}>{t}</span>)}
                        </div>
                      )}
                    </div>
                  </motion.a>
                ))}
              </div>
            ) : (
              <div className={cn("grid gap-4", d.projectsGrid)}>
                {projects.map((p, i) => (
                  <motion.a key={p.id} href={p.link ?? "#"} target={p.link ? "_blank" : undefined} rel="noopener noreferrer"
                    {...inView(i * 0.08)} whileHover={{ y: -4 }}
                    className={cn("group block border border-gray-100 hover:border-gray-200 hover:shadow-md transition-all overflow-hidden", d.radius.card)}>
                    {p.imageUrl ? (
                      <div className="relative h-36 overflow-hidden bg-gray-50">
                        <Image src={p.imageUrl} alt={p.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                      </div>
                    ) : (
                      <div className="h-24 flex items-center justify-center text-3xl font-black"
                        style={{ background: `linear-gradient(135deg, ${primary}15, ${primary}08)`, color: `${primary}60` }}>{p.title[0]}</div>
                    )}
                    <div className="p-4">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className={cn("font-semibold text-gray-900", d.fontSizeBase.body)}>{p.title}</h3>
                        {p.link && <ArrowUpRight className="w-3.5 h-3.5 text-gray-300 group-hover:text-gray-600 shrink-0" />}
                      </div>
                      {p.description && <p className="text-xs text-gray-500 line-clamp-2 mb-2">{p.description}</p>}
                      {p.technologies.length > 0 && (
                        <div className="flex flex-wrap gap-1">
                          {p.technologies.map((t) => <span key={t} className={cn("text-xs px-2 py-0.5 bg-gray-100 text-gray-500", d.radius.badge)}>{t}</span>)}
                        </div>
                      )}
                    </div>
                  </motion.a>
                ))}
              </div>
            )}
          </section>
        )

      case "skills":
        if (!sc.skills || !skills.length) return null
        return (
          <section key="skills" id="skills">
            {d.dividers && <div className="h-px bg-gray-100 mb-8" />}
            <motion.p {...inView()} className="text-[11px] font-semibold uppercase tracking-widest text-gray-300 mb-8">{sectionTitle("skills")}</motion.p>
            {d.skillsDisplay === "bars" ? (
              <div className="space-y-4">
                {skills.map((s, i) => (
                  <motion.div key={s.id} {...inView(i * 0.06)}>
                    <div className="flex justify-between items-center mb-1.5">
                      <span className={cn("font-medium text-gray-700", d.fontSizeBase.body)}>{s.name}</span>
                      {s.level != null && <span className="text-xs text-gray-400">{s.level}%</span>}
                    </div>
                    {s.level != null && (
                      <div className={cn("h-1.5 bg-gray-100 overflow-hidden", d.radius.badge)}>
                        <motion.div
                          className="h-full"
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
                  <motion.div key={s.id} {...inView(i * 0.05)}
                    className={cn("flex items-center gap-2.5 px-3 py-2.5 border border-gray-100 bg-gray-50/50", d.radius.card)}>
                    <div className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: primary }} />
                    <span className={cn("font-medium text-gray-700 truncate", d.fontSizeBase.body)}>{s.name}</span>
                  </motion.div>
                ))}
              </div>
            ) : (
              <motion.div
                initial="hidden" whileInView="visible" viewport={{ once: true }}
                variants={{ visible: { transition: { staggerChildren: 0.06 } } }}
                className={cn("flex flex-wrap gap-2", d.align.justify === "justify-center" && "justify-center")}
              >
                {skills.map((s) => (
                  <motion.div
                    key={s.id}
                    variants={{ hidden: { opacity: 0, scale: 0.85 }, visible: { opacity: 1, scale: 1 } }}
                    whileHover={{ scale: 1.05 }}
                    className={cn("flex items-center gap-2 px-3.5 py-2 border border-gray-100 bg-white shadow-[0_1px_3px_rgba(0,0,0,0.04)] hover:shadow-md transition-shadow cursor-default", d.radius.badge)}
                  >
                    <div className="w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: primary }} />
                    <span className={cn("font-medium text-gray-700", d.fontSizeBase.body)}>{s.name}</span>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </section>
        )

      case "experience":
        if (!sc.experience || !experiences.length) return null
        return (
          <section key="experience" id="experience">
            {d.dividers && <div className="h-px bg-gray-100 mb-8" />}
            <motion.p {...inView()} className="text-[11px] font-semibold uppercase tracking-widest text-gray-300 mb-8">{sectionTitle("experience")}</motion.p>
            <div className="space-y-8">
              {experiences.map((e, i) => (
                <motion.div key={e.id} {...inView(i * 0.1)} className="grid grid-cols-[110px_1fr] gap-6">
                  <div className="text-xs text-gray-400 leading-relaxed pt-0.5">
                    <div>{e.startDate}</div>
                    <div className="text-gray-300">— {e.endDate ?? "Présent"}</div>
                  </div>
                  <div className="border-l border-gray-100 pl-6 relative">
                    <div className="absolute -left-1.5 top-1.5 w-3 h-3 rounded-full border-2 border-white" style={{ backgroundColor: primary }} />
                    <p className="font-semibold text-gray-900 text-sm leading-tight">{e.role}</p>
                    <p className="text-sm font-medium mt-0.5" style={{ color: primary }}>{e.company}</p>
                    {e.description && <p className="text-sm text-gray-400 mt-2 leading-relaxed">{e.description}</p>}
                  </div>
                </motion.div>
              ))}
            </div>
          </section>
        )

      case "education":
        if (!sc.education || !education.length) return null
        return (
          <section key="education" id="education">
            {d.dividers && <div className="h-px bg-gray-100 mb-8" />}
            <motion.p {...inView()} className="text-[11px] font-semibold uppercase tracking-widest text-gray-300 mb-8">{sectionTitle("education")}</motion.p>
            <div className="space-y-8">
              {education.map((e, i) => (
                <motion.div key={e.id} {...inView(i * 0.1)} className="grid grid-cols-[110px_1fr] gap-6">
                  <div className="text-xs text-gray-400 leading-relaxed pt-0.5">
                    <div>{e.startDate}</div>
                    <div className="text-gray-300">— {e.endDate ?? "Présent"}</div>
                  </div>
                  <div className="border-l border-gray-100 pl-6 relative">
                    <div className="absolute -left-1.5 top-1.5 w-3 h-3 rounded-full border-2 border-white" style={{ backgroundColor: primary }} />
                    <p className="font-semibold text-gray-900 text-sm">{e.degree}{e.field ? ` — ${e.field}` : ""}</p>
                    <p className="text-sm font-medium mt-0.5" style={{ color: primary }}>{e.school}</p>
                    {e.description && <p className="text-sm text-gray-400 mt-2 leading-relaxed">{e.description}</p>}
                  </div>
                </motion.div>
              ))}
            </div>
          </section>
        )

      case "services":
        if (!sc.services || !services.length) return null
        return (
          <section key="services" id="services">
            {d.dividers && <div className="h-px bg-gray-100 mb-8" />}
            <motion.p {...inView()} className="text-[11px] font-semibold uppercase tracking-widest text-gray-300 mb-8">{sectionTitle("services")}</motion.p>
            <div className="grid gap-4">
              {services.map((s, i) => (
                <motion.div key={s.id} {...inView(i * 0.08)} className={cn("p-5 border border-gray-100 hover:border-gray-200 transition-colors", d.radius.card)}>
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-semibold text-gray-900 text-sm">{s.title}</h3>
                    {s.price && <span className="text-xs font-bold shrink-0 px-2 py-0.5 rounded-lg" style={{ color: primary, backgroundColor: `${primary}15` }}>{s.price}</span>}
                  </div>
                  {s.description && <p className="text-sm text-gray-500 mt-1.5 leading-relaxed">{s.description}</p>}
                </motion.div>
              ))}
            </div>
          </section>
        )

      case "contact":
        if (!sc.contact) return null
        return (
          <section key="contact" id="contact">
            {d.dividers && <div className="h-px bg-gray-100 mb-8" />}
            <motion.p {...inView()} className="text-[11px] font-semibold uppercase tracking-widest text-gray-300 mb-8">{sectionTitle("contact")}</motion.p>
            <motion.div {...inView(0.05)} className="max-w-lg">
              {user.email && (
                <p className="text-sm text-gray-500 mb-6">
                  Envoyez-moi un message directement ou écrivez à{" "}
                  <a href={`mailto:${user.email}`} className="font-medium hover:underline" style={{ color: primary }}>{user.email}</a>.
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
    <div className={cn("min-h-screen bg-white text-gray-900", d.align.text)}
      style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}>
      <div className="max-w-5xl mx-auto px-6 lg:px-12">
        <div className="lg:grid lg:grid-cols-[300px_1fr] lg:gap-24 min-h-screen">

          {/* Sidebar */}
          <aside className="py-16 lg:sticky lg:top-0 lg:h-screen lg:flex lg:flex-col">
            <motion.div {...fadeUp(0)} className="flex items-center gap-4 mb-8">
              {user.image ? (
                <div className="w-14 h-14 rounded-2xl overflow-hidden relative ring-1 ring-black/5 shrink-0">
                  <Image src={user.image} alt={user.name ?? ""} fill className="object-cover" />
                </div>
              ) : (
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-white text-xl font-bold shrink-0" style={{ backgroundColor: primary }}>
                  {user.name?.[0]?.toUpperCase()}
                </div>
              )}
              <div>
                <h1 className="text-base font-bold text-gray-900 leading-tight">{user.name}</h1>
                {user.profession && <p className="text-sm mt-0.5 font-medium" style={{ color: primary }}>{user.profession}</p>}
              </div>
            </motion.div>

            {user.bio && (
              <motion.p {...fadeUp(0.1)} className="text-sm text-gray-500 leading-relaxed mb-8">{user.bio}</motion.p>
            )}

            <motion.nav {...fadeUp(0.2)} className="space-y-0.5 mb-8 hidden lg:block">
              {sc.order.map((id) => {
                const label = sc.titles[id] || DEFAULT_TITLES[id]
                const hasContent =
                  (id === "projects" && sc.projects && projects.length > 0) ||
                  (id === "skills" && sc.skills && skills.length > 0) ||
                  (id === "experience" && sc.experience && experiences.length > 0) ||
                  (id === "education" && sc.education && education.length > 0) ||
                  (id === "services" && sc.services && services.length > 0) ||
                  (id === "contact" && sc.contact && !!user.email)
                if (!hasContent || id === "contact") return null
                return (
                  <a key={id} href={`#${id}`}
                    className="flex items-center gap-3 py-2 text-sm text-gray-400 hover:text-gray-900 transition-colors group">
                    <span className="w-6 h-px bg-gray-200 group-hover:w-10 group-hover:bg-gray-900 transition-all duration-300" />
                    {label}
                  </a>
                )
              })}
            </motion.nav>

            {sc.contact && user.email && (
              <motion.div {...fadeUp(0.3)} className="mt-auto">
                <a href={`mailto:${user.email}`}
                  className="inline-flex items-center gap-2 text-sm font-semibold px-4 py-2.5 rounded-xl border border-gray-200 hover:border-gray-900 hover:bg-gray-50 transition-all text-gray-900">
                  <Mail className="w-4 h-4" />
                  Me contacter
                </a>
              </motion.div>
            )}
          </aside>

          {/* Main content */}
          <main className={cn("space-y-20", d.gap.section)}>
            {sc.order.map((id) => renderSection(id))}
          </main>
        </div>
      </div>

      <footer className="border-t border-gray-50 py-6 text-center text-xs text-gray-300">
        Créé avec <a href="/" className="hover:text-gray-500 transition-colors">Portflow</a>
      </footer>
    </div>
  )
}
