"use client"

import { readableTextOn } from "@/lib/color"
import type { PortfolioData, SectionsConfig } from "@/db/schema"
import Link from "next/link"
import Image from "@/components/ui/SafeImage"
import { Inter } from "next/font/google"
import { ArrowUpRight, Mail } from "lucide-react"
import { ContactForm } from "@/components/portfolio/ContactForm"
import { motion } from "framer-motion"
import { getDesignTokens } from "@/lib/design-tokens"
import { cn } from "@/lib/utils"

const inter = Inter({ preload: false, subsets: ["latin"], display: "swap" })

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, delay, ease: "easeOut" as const },
})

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

export function MinimalTemplate({ user, portfolio, projects, skills, experiences, education, services }: PortfolioData) {
  const primary = portfolio.themeColor
  const onPrimary = readableTextOn(primary)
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

  function SectionHeader({ id }: { id: string }) {
    return (
      <motion.div {...inView()} className="flex items-center gap-4 mb-10">
        <h2 className="text-[10px] font-bold uppercase tracking-[0.25em] text-gray-500 whitespace-nowrap">
          {sectionTitle(id)}
        </h2>
        <div className="flex-1 h-px bg-gray-100" />
      </motion.div>
    )
  }

  function renderSection(id: string) {
    switch (id) {
      case "projects":
        if (!sc.projects || !projects.length) return null
        return (
          <section key="projects" id="projects">
            {d.dividers && <div className="h-px bg-gray-100 mb-10" />}
            <SectionHeader id="projects" />
            {d.projectsIsList ? (
              <div className="space-y-1">
                {projects.map((p, i) => (
                  <motion.a
                    key={p.id}
                    href={p.link ?? "#"}
                    target={p.link ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    {...inView(i * 0.07)}
                    whileHover={{ x: 3 }}
                    className={cn(
                      "group flex items-start gap-5 p-6 -mx-6 rounded-2xl transition-all",
                      "border-l-4 border-transparent hover:border-l-4 hover:bg-gray-50/80",
                      "shadow-transparent hover:shadow-[0_2px_20px_rgba(0,0,0,0.06)]"
                    )}
                    style={{ borderLeftColor: "transparent" }}
                    onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderLeftColor = primary }}
                    onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderLeftColor = "transparent" }}
                  >
                    {p.imageUrl ? (
                      <div className={cn("w-20 h-20 overflow-hidden shrink-0 relative ring-1 ring-black/5 shadow-sm", d.radius.card)}>
                        <Image src={p.imageUrl} alt={p.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                      </div>
                    ) : (
                      <div
                        className={cn("w-20 h-20 shrink-0 flex items-center justify-center text-2xl font-black text-white shadow-sm", d.radius.card)}
                        style={{ background: `linear-gradient(135deg, ${primary}cc, ${primary})` }}
                      >
                        {p.title[0]}
                      </div>
                    )}
                    <div className="flex-1 min-w-0 pt-1">
                      <div className="flex items-center gap-2 mb-1.5">
                        <h3 className={cn("font-bold text-gray-900", d.fontSizeBase.body)}>{p.title}</h3>
                        {p.link && (
                          <ArrowUpRight className="w-3.5 h-3.5 text-gray-500 group-hover:text-gray-600 transition-all shrink-0" />
                        )}
                      </div>
                      {p.description && (
                        <p className={cn("text-gray-500 leading-relaxed line-clamp-2 mb-3", d.fontSizeBase.body)}>
                          {p.description}
                        </p>
                      )}
                      {p.technologies.length > 0 && (
                        <div className="flex flex-wrap gap-1.5">
                          {p.technologies.map((t) => (
                            <span
                              key={t}
                              className="bg-gray-100 rounded-full px-3 py-1 text-xs font-medium text-gray-600 hover:text-gray-800 hover:bg-gray-200 transition-colors cursor-default"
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
                  <motion.a
                    key={p.id}
                    href={p.link ?? "#"}
                    target={p.link ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    {...inView(i * 0.08)}
                    whileHover={{ y: -4 }}
                    className={cn(
                      "group block border border-gray-100 hover:border-gray-200 hover:shadow-xl transition-all overflow-hidden bg-white",
                      d.radius.card
                    )}
                  >
                    {p.imageUrl ? (
                      <div className="relative h-44 overflow-hidden bg-gray-50">
                        <Image src={p.imageUrl} alt={p.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                      </div>
                    ) : (
                      <div
                        className="h-32 flex items-center justify-center text-4xl font-black"
                        style={{ background: `linear-gradient(135deg, ${primary}12, ${primary}06)`, color: `${primary}50` }}
                      >
                        {p.title[0]}
                      </div>
                    )}
                    <div className="p-5">
                      <div className="flex items-center gap-2 mb-1.5">
                        <h3 className={cn("font-bold text-gray-900", d.fontSizeBase.body)}>{p.title}</h3>
                        {p.link && (
                          <ArrowUpRight className="w-3.5 h-3.5 text-gray-500 group-hover:text-gray-600 shrink-0 transition-colors" />
                        )}
                      </div>
                      {p.description && (
                        <p className="text-xs text-gray-500 line-clamp-2 mb-3 leading-relaxed">{p.description}</p>
                      )}
                      {p.technologies.length > 0 && (
                        <div className="flex flex-wrap gap-1">
                          {p.technologies.map((t) => (
                            <span key={t} className={cn("text-xs px-2.5 py-1 bg-gray-100 text-gray-600 rounded-full font-medium", d.radius.badge)}>
                              {t}
                            </span>
                          ))}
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
            {d.dividers && <div className="h-px bg-gray-100 mb-10" />}
            <SectionHeader id="skills" />
            {d.skillsDisplay === "bars" ? (
              <div className="space-y-5">
                {skills.map((s, i) => (
                  <motion.div key={s.id} {...inView(i * 0.06)}>
                    <div className="flex justify-between items-center mb-2">
                      <span className={cn("font-medium text-gray-700", d.fontSizeBase.body)}>{s.name}</span>
                      {s.level != null && <span className="text-xs font-mono text-gray-500">{s.level}%</span>}
                    </div>
                    {s.level != null && (
                      <div className={cn("h-1 bg-gray-100 overflow-hidden", d.radius.badge)}>
                        <motion.div
                          className="h-full"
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
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {skills.map((s, i) => (
                  <motion.div
                    key={s.id}
                    {...inView(i * 0.05)}
                    className={cn("flex items-center gap-2.5 px-3.5 py-2.5 border border-gray-100 bg-gray-50/50 hover:bg-white hover:border-gray-200 hover:shadow-sm transition-all", d.radius.card)}
                  >
                    <div className="w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: primary }} />
                    <span className={cn("font-medium text-gray-700 truncate", d.fontSizeBase.body)}>{s.name}</span>
                  </motion.div>
                ))}
              </div>
            ) : (
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={{ visible: { transition: { staggerChildren: 0.05 } } }}
                className={cn("flex flex-wrap gap-2", d.align.justify === "justify-center" && "justify-center")}
              >
                {skills.map((s) => (
                  <motion.div
                    key={s.id}
                    variants={{ hidden: { opacity: 0, scale: 0.88 }, visible: { opacity: 1, scale: 1 } }}
                    whileHover={{ scale: 1.04 }}
                    className={cn(
                      "flex items-center gap-2 px-4 py-2 border border-gray-200 bg-white",
                      "shadow-[0_1px_4px_rgba(0,0,0,0.04)] hover:shadow-md transition-all cursor-default",
                      d.radius.badge
                    )}
                    style={{ ["--tw-border-opacity" as string]: 1 }}
                    onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = primary }}
                    onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "" }}
                  >
                    <div className="w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: primary }} />
                    <span className={cn("font-medium text-gray-700 text-sm", d.fontSizeBase.body)}>{s.name}</span>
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
            {d.dividers && <div className="h-px bg-gray-100 mb-10" />}
            <SectionHeader id="experience" />
            <div className="space-y-2">
              {experiences.map((e, i) => (
                <motion.div
                  key={e.id}
                  {...inView(i * 0.09)}
                  className="grid grid-cols-[100px_1fr] gap-6 -mx-4 px-4 py-4 rounded-xl hover:bg-gray-50 transition-colors group"
                >
                  <div className="pt-0.5">
                    <div className="font-mono text-[11px] text-gray-500 leading-relaxed">
                      <div>{e.startDate}</div>
                      <div className="text-gray-500">— {e.endDate ?? "Présent"}</div>
                    </div>
                  </div>
                  <div className="border-l border-gray-100 pl-6 relative">
                    <div
                      className="absolute -left-[5px] top-1.5 w-2.5 h-2.5 rounded-full border-2 border-white shadow-sm transition-transform group-hover:scale-110"
                      style={{ backgroundColor: primary }}
                    />
                    <p className="font-semibold text-gray-900 text-sm leading-tight">{e.role}</p>
                    <p className="text-sm font-medium mt-0.5" style={{ color: primary }}>{e.company}</p>
                    {e.description && (
                      <p className="text-xs text-gray-500 mt-2 leading-relaxed">{e.description}</p>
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
          <section key="education" id="education">
            {d.dividers && <div className="h-px bg-gray-100 mb-10" />}
            <SectionHeader id="education" />
            <div className="space-y-2">
              {education.map((e, i) => (
                <motion.div
                  key={e.id}
                  {...inView(i * 0.09)}
                  className="grid grid-cols-[100px_1fr] gap-6 -mx-4 px-4 py-4 rounded-xl hover:bg-gray-50 transition-colors group"
                >
                  <div className="pt-0.5">
                    <div className="font-mono text-[11px] text-gray-500 leading-relaxed">
                      <div>{e.startDate}</div>
                      <div className="text-gray-500">— {e.endDate ?? "Présent"}</div>
                    </div>
                  </div>
                  <div className="border-l border-gray-100 pl-6 relative">
                    <div
                      className="absolute -left-[5px] top-1.5 w-2.5 h-2.5 rounded-full border-2 border-white shadow-sm transition-transform group-hover:scale-110"
                      style={{ backgroundColor: primary }}
                    />
                    <p className="font-semibold text-gray-900 text-sm leading-tight">
                      {e.degree}{e.field ? ` — ${e.field}` : ""}
                    </p>
                    <p className="text-sm font-medium mt-0.5" style={{ color: primary }}>{e.school}</p>
                    {e.description && (
                      <p className="text-xs text-gray-500 mt-2 leading-relaxed">{e.description}</p>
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
          <section key="services" id="services">
            {d.dividers && <div className="h-px bg-gray-100 mb-10" />}
            <SectionHeader id="services" />
            <div className="grid gap-4">
              {services.map((s, i) => (
                <motion.div
                  key={s.id}
                  {...inView(i * 0.08)}
                  whileHover={{ x: 2 }}
                  className={cn("p-5 border border-gray-100 hover:border-gray-200 hover:shadow-md transition-all bg-white", d.radius.card)}
                >
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-semibold text-gray-900 text-sm">{s.title}</h3>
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
                    <p className="text-sm text-gray-500 mt-2 leading-relaxed">{s.description}</p>
                  )}
                </motion.div>
              ))}
            </div>
          </section>
        )

      case "contact":
        if (!sc.contact) return null
        return (
          <section key="contact" id="contact">
            {d.dividers && <div className="h-px bg-gray-100 mb-10" />}
            <SectionHeader id="contact" />
            <motion.div {...inView(0.05)} className="max-w-lg">
              {user.email && (
                <p className="text-sm text-gray-500 mb-6 leading-relaxed">
                  Envoyez-moi un message directement ou écrivez à{" "}
                  <a href={`mailto:${user.email}`} className="font-medium hover:underline transition-colors" style={{ color: primary }}>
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
    <div className={cn(inter.className, "min-h-screen bg-white text-gray-900", d.align.text)}>
      <div className="max-w-5xl mx-auto px-6 lg:px-12">
        <div className="lg:grid lg:grid-cols-[260px_1fr] lg:gap-24 min-h-screen">

          {/* Sidebar */}
          <aside className="py-16 lg:sticky lg:top-0 lg:h-screen lg:flex lg:flex-col lg:overflow-y-auto">

            {/* Color accent bar at very top */}
            <motion.div
              initial={{ scaleX: 0 }} animate={{ scaleX: 1 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="absolute top-0 left-0 h-[3px] w-[260px] origin-left hidden lg:block"
              style={{ background: `linear-gradient(to right, ${primary}, ${primary}40)` }}
            />

            {/* Avatar */}
            <motion.div {...fadeUp(0)} className="mb-7">
              {user.image ? (
                <div className="w-20 h-20 rounded-2xl overflow-hidden relative shadow-lg" style={{ boxShadow: `0 8px 24px ${primary}20` }}>
                  <Image src={user.image} alt={user.name ?? ""} fill className="object-cover" />
                </div>
              ) : (
                <div
                  className="w-20 h-20 rounded-2xl flex items-center justify-center text-white text-2xl font-black shadow-lg"
                  style={{ backgroundColor: primary, color: onPrimary, boxShadow: `0 8px 24px ${primary}30` }}
                >
                  {user.name?.[0]?.toUpperCase()}
                </div>
              )}
            </motion.div>

            {/* Name + profession */}
            <motion.div {...fadeUp(0.08)} className="mb-5">
              <h1 className="font-black text-2xl text-gray-900 leading-tight tracking-tight">{user.name}</h1>
              {user.profession && (
                <p className="text-sm mt-2 font-semibold flex items-center gap-1.5">
                  <span className="inline-block w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: primary }} />
                  <span style={{ color: primary }}>{user.profession}</span>
                </p>
              )}
            </motion.div>

            {/* Available badge */}
            {sc.contact && user.email && (
              <motion.div {...fadeUp(0.12)} className="mb-5">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-full">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  Disponible
                </span>
              </motion.div>
            )}

            {/* Bio */}
            {user.bio && (
              <motion.p {...fadeUp(0.16)} className="text-sm text-gray-500 leading-relaxed mb-8 line-clamp-4">
                {user.bio}
              </motion.p>
            )}

            {/* Nav */}
            <motion.nav {...fadeUp(0.2)} className="space-y-px mb-8 hidden lg:block">
              {sc.order.map((id) => {
                const label = sc.titles[id] || DEFAULT_TITLES[id]
                const hasContent =
                  (id === "projects" && sc.projects && projects.length > 0) ||
                  (id === "skills" && sc.skills && skills.length > 0) ||
                  (id === "experience" && sc.experience && experiences.length > 0) ||
                  (id === "education" && sc.education && education.length > 0) ||
                  (id === "services" && sc.services && services.length > 0) ||
                  (id === "contact" && sc.contact)
                if (!hasContent || id === "contact") return null
                return (
                  <a
                    key={id}
                    href={`#${id}`}
                    className="flex items-center gap-3 py-2 text-xs font-medium uppercase tracking-widest text-gray-500 hover:text-gray-900 transition-colors group"
                  >
                    <span className="w-6 h-px bg-gray-200 group-hover:w-10 transition-all duration-300 group-hover:bg-gray-900" />
                    {label}
                  </a>
                )
              })}
            </motion.nav>

            {/* Contact CTA */}
            {sc.contact && user.email && (
              <motion.div {...fadeUp(0.28)} className="mt-auto">
                <a
                  href={`mailto:${user.email}`}
                  className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest px-4 py-2.5 rounded-xl border border-gray-200 hover:border-gray-900 hover:bg-gray-50 transition-all text-gray-700 w-full justify-center"
                >
                  <Mail className="w-3.5 h-3.5" />
                  Me contacter
                </a>
              </motion.div>
            )}
          </aside>

          {/* Main content */}
          <div className={cn("py-20 space-y-24", d.gap.section)}>
            {sc.order.map((id) => renderSection(id))}
          </div>
        </div>
      </div>

      <footer className="border-t border-gray-50 py-6 text-center">
        <span className="text-xs text-gray-500">
          {user.name}
          <span className="mx-2">—</span>
          Créé avec <Link href="/" className="hover:text-gray-500 transition-colors">Portflow</Link>
        </span>
      </footer>
    </div>
  )
}
