"use client"

import type { PortfolioData, SectionsConfig } from "@/db/schema"
import Image from "@/components/ui/SafeImage"
import Link from "next/link"
import { ExternalLink, ArrowUpRight } from "lucide-react"
import { motion } from "framer-motion"
import { getDesignTokens } from "@/lib/design-tokens"
import { cn } from "@/lib/utils"
import { ContactForm } from "@/components/portfolio/ContactForm"
import { Cormorant_Garamond } from "next/font/google"

const cormorant = Cormorant_Garamond({
  preload: false, subsets: ["latin"],
  weight: ["400", "600", "700"],
  display: "swap",
})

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
          <section key="projects" id="projects" className="py-20 px-8 md:px-16">
            {/* Section header */}
            <motion.div
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="mb-16"
            >
              <p className="text-xs text-white/55 tracking-[0.35em] uppercase mb-4 font-medium">Portfolio</p>
              <h2
                className={cn(cormorant.className, "text-5xl md:text-6xl font-semibold italic leading-tight")}
              >
                {sectionTitle("projects")}
              </h2>
              <div className="mt-4 w-12 h-px" style={{ backgroundColor: primary }} />
            </motion.div>

            {/* List mode */}
            {d.projectsIsList ? (
              <div className="space-y-px">
                {projects.map((p, i) => (
                  <motion.div
                    key={p.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.07 }}
                    className="group"
                  >
                    <a
                      href={p.link ?? "#"}
                      target={p.link ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      className="flex items-start gap-6 py-6 border-b border-white/6 hover:bg-white/2.5 transition-colors -mx-4 px-4 rounded-lg"
                    >
                      {p.imageUrl ? (
                        <div className="w-20 h-14 overflow-hidden shrink-0 relative rounded-xl ring-1 ring-white/10">
                          <Image
                            src={p.imageUrl}
                            alt={p.title}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        </div>
                      ) : (
                        <div
                          className="w-20 h-14 shrink-0 flex items-center justify-center text-2xl font-semibold rounded-xl border border-white/8"
                          style={{ background: `linear-gradient(135deg, ${primary}25, ${primary}10)`, color: primary }}
                        >
                          {p.title[0]}
                        </div>
                      )}
                      <div className="flex-1 min-w-0 pt-0.5">
                        <div className="flex items-center gap-2.5 mb-2">
                          <h3 className={cn(cormorant.className, "text-xl font-semibold text-white leading-tight")}>
                            {p.title}
                          </h3>
                          {p.link && (
                            <ArrowUpRight className="w-4 h-4 text-white/20 group-hover:text-white/60 transition-all shrink-0" />
                          )}
                        </div>
                        {p.description && (
                          <p className="text-sm text-white/55 leading-relaxed line-clamp-2 mb-3">{p.description}</p>
                        )}
                        {p.technologies.length > 0 && (
                          <div className="flex flex-wrap gap-1.5">
                            {p.technologies.map((t) => (
                              <span
                                key={t}
                                className="text-[11px] px-2.5 py-1 rounded-full bg-white/6 text-white/55 border border-white/6"
                              >
                                {t}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </a>
                  </motion.div>
                ))}
              </div>
            ) : (
              /* Asymmetric masonry grid mode */
              <div className="space-y-4">
                {Array.from({ length: Math.ceil(projects.length / 2) }, (_, pairIndex) => {
                  const first = projects[pairIndex * 2]
                  const second = projects[pairIndex * 2 + 1]
                  const isEvenPair = pairIndex % 2 === 0

                  return (
                    <div key={pairIndex} className="grid grid-cols-1 md:grid-cols-12 gap-4">
                      {first && (
                        <motion.div
                          initial={{ opacity: 0, y: 40 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.7, delay: 0, ease: [0.22, 1, 0.36, 1] }}
                          className={cn(
                            "group relative overflow-hidden bg-white/4 cursor-pointer",
                            isEvenPair ? "md:col-span-7" : "md:col-span-5",
                            isEvenPair ? "h-100" : "h-70",
                            d.radius.card
                          )}
                        >
                          {first.imageUrl && (
                            <Image
                              src={first.imageUrl}
                              alt={first.title}
                              fill
                              className="object-cover scale-100 group-hover:scale-105 transition-transform duration-700"
                            />
                          )}
                          {!first.imageUrl && (
                            <div
                              className="absolute inset-0"
                              style={{
                                background: `radial-gradient(ellipse at 30% 50%, ${primary}30 0%, transparent 70%)`,
                              }}
                            />
                          )}
                          {/* Always-on subtle vignette */}
                          <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent" />
                          {/* Hover overlay */}
                          <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/30 to-transparent opacity-0 group-hover:opacity-100 focus-within:opacity-100 [@media(hover:none)]:opacity-100 transition-opacity duration-400" />
                          {/* Content slides up */}
                          <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 group-hover:translate-y-0 [@media(hover:none)]:translate-y-0 opacity-0 group-hover:opacity-100 focus-within:opacity-100 [@media(hover:none)]:opacity-100 transition-all duration-400">
                            <h3 className={cn(cormorant.className, "text-xl font-semibold text-white mb-2 leading-tight")}>
                              {first.title}
                            </h3>
                            {first.description && (
                              <p className="text-white/55 text-sm line-clamp-2 mb-3 leading-relaxed">{first.description}</p>
                            )}
                            <div className="flex items-center gap-2 flex-wrap">
                              {first.technologies.slice(0, 3).map((t) => (
                                <span
                                  key={t}
                                  className="text-[11px] px-2.5 py-1 rounded-full bg-white/10 text-white/70 border border-white/8"
                                >
                                  {t}
                                </span>
                              ))}
                              {first.link && (
                                <a
                                  href={first.link} aria-label={`Voir le projet ${first.title}`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  onClick={(e) => e.stopPropagation()}
                                  className="ml-auto w-9 h-9 rounded-full bg-white flex items-center justify-center hover:bg-gray-100 transition-colors shrink-0"
                                  style={{ color: "#080808" }}
                                >
                                  <ExternalLink className="w-3.5 h-3.5" />
                                </a>
                              )}
                            </div>
                          </div>
                        </motion.div>
                      )}
                      {second && (
                        <motion.div
                          initial={{ opacity: 0, y: 40 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                          className={cn(
                            "group relative overflow-hidden bg-white/4 cursor-pointer",
                            isEvenPair ? "md:col-span-5" : "md:col-span-7",
                            isEvenPair ? "h-70" : "h-100",
                            d.radius.card
                          )}
                        >
                          {second.imageUrl && (
                            <Image
                              src={second.imageUrl}
                              alt={second.title}
                              fill
                              className="object-cover scale-100 group-hover:scale-105 transition-transform duration-700"
                            />
                          )}
                          {!second.imageUrl && (
                            <div
                              className="absolute inset-0"
                              style={{
                                background: `radial-gradient(ellipse at 70% 50%, ${primary}25 0%, transparent 70%)`,
                              }}
                            />
                          )}
                          <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent" />
                          <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/30 to-transparent opacity-0 group-hover:opacity-100 focus-within:opacity-100 [@media(hover:none)]:opacity-100 transition-opacity duration-400" />
                          <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 group-hover:translate-y-0 [@media(hover:none)]:translate-y-0 opacity-0 group-hover:opacity-100 focus-within:opacity-100 [@media(hover:none)]:opacity-100 transition-all duration-400">
                            <h3 className={cn(cormorant.className, "text-xl font-semibold text-white mb-2 leading-tight")}>
                              {second.title}
                            </h3>
                            {second.description && (
                              <p className="text-white/55 text-sm line-clamp-2 mb-3 leading-relaxed">{second.description}</p>
                            )}
                            <div className="flex items-center gap-2 flex-wrap">
                              {second.technologies.slice(0, 3).map((t) => (
                                <span
                                  key={t}
                                  className="text-[11px] px-2.5 py-1 rounded-full bg-white/10 text-white/70 border border-white/8"
                                >
                                  {t}
                                </span>
                              ))}
                              {second.link && (
                                <a
                                  href={second.link} aria-label={`Voir le projet ${second.title}`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  onClick={(e) => e.stopPropagation()}
                                  className="ml-auto w-9 h-9 rounded-full bg-white flex items-center justify-center hover:bg-gray-100 transition-colors shrink-0"
                                  style={{ color: "#080808" }}
                                >
                                  <ExternalLink className="w-3.5 h-3.5" />
                                </a>
                              )}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </div>
                  )
                })}
              </div>
            )}
          </section>
        )

      case "skills":
        if (!sc.skills || !skills.length) return null
        return (
          <section key="skills" id="skills" className="py-20 px-8 md:px-16 border-t border-white/6">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="mb-14"
            >
              <p className="text-xs text-white/55 tracking-[0.35em] uppercase mb-4 font-medium">Savoir-faire</p>
              <h2 className={cn(cormorant.className, "text-5xl md:text-6xl font-semibold italic leading-tight")}>
                {sectionTitle("skills")}
              </h2>
              <div className="mt-4 w-12 h-px" style={{ backgroundColor: primary }} />
            </motion.div>

            {d.skillsDisplay === "bars" ? (
              <div className="space-y-5 max-w-xl">
                {skills.map((s, i) => (
                  <motion.div
                    key={s.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.06 }}
                  >
                    <div className="flex justify-between items-baseline mb-2">
                      <span className="text-white/70 text-sm font-medium tracking-wide">{s.name}</span>
                      {s.level != null && (
                        <span className="text-[11px] text-white/55 font-light tabular-nums">{s.level}%</span>
                      )}
                    </div>
                    {s.level != null && (
                      <div className="h-px bg-white/8 rounded-full overflow-hidden">
                        <motion.div
                          className="h-full rounded-full"
                          style={{ backgroundColor: primary }}
                          initial={{ width: 0 }}
                          whileInView={{ width: `${s.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.9, delay: i * 0.05, ease: "easeOut" }}
                        />
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>
            ) : d.skillsDisplay === "grid" ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5">
                {skills.map((s, i) => (
                  <motion.div
                    key={s.id}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: i * 0.05 }}
                    className="flex items-center gap-3 px-4 py-3 border border-white/[0.07] bg-white/2.5 rounded-2xl hover:bg-white/4 hover:border-white/12 transition-colors"
                  >
                    <div className="w-1.5 h-1.5 rounded-full shrink-0 opacity-80" style={{ backgroundColor: primary }} />
                    <span className="text-white/60 text-sm font-medium truncate">{s.name}</span>
                  </motion.div>
                ))}
              </div>
            ) : (
              /* Default pills — elegant flowing tags */
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={{ visible: { transition: { staggerChildren: 0.04 } } }}
                className="flex flex-wrap gap-2.5"
              >
                {skills.map((s) => (
                  <motion.div
                    key={s.id}
                    variants={{
                      hidden: { opacity: 0, scale: 0.88, y: 8 },
                      visible: { opacity: 1, scale: 1, y: 0 },
                    }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="px-5 py-2.5 rounded-full border border-white/10 text-white/55 hover:text-white hover:border-white/30 text-sm font-medium transition-colors cursor-default"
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
          <section key="experience" id="experience" className="py-20 px-8 md:px-16 border-t border-white/6">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="mb-14"
            >
              <p className="text-xs text-white/55 tracking-[0.35em] uppercase mb-4 font-medium">Parcours</p>
              <h2 className={cn(cormorant.className, "text-5xl md:text-6xl font-semibold italic leading-tight")}>
                {sectionTitle("experience")}
              </h2>
              <div className="mt-4 w-12 h-px" style={{ backgroundColor: primary }} />
            </motion.div>

            <div className="divide-y divide-white/6">
              {experiences.map((e, i) => (
                <motion.div
                  key={e.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.55, delay: i * 0.08 }}
                  className="group flex flex-col md:flex-row md:items-start md:justify-between gap-3 md:gap-8 py-7 hover:bg-white/2 -mx-4 px-4 transition-colors rounded-lg"
                >
                  {/* Content left */}
                  <div className="flex-1 min-w-0">
                    <h3 className="text-white font-semibold text-base leading-snug mb-1">{e.role}</h3>
                    <p className="text-sm font-semibold mb-2" style={{ color: primary }}>{e.company}</p>
                    {e.description && (
                      <p className="text-sm text-white/55 leading-relaxed">{e.description}</p>
                    )}
                  </div>
                  {/* Date range right */}
                  <div className="shrink-0 md:text-right">
                    <span className="text-sm font-light text-white/55 tabular-nums whitespace-nowrap">
                      {e.startDate}
                      <span className="mx-1.5 text-white/55">—</span>
                      {e.endDate ?? "Présent"}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>
        )

      case "education":
        if (!sc.education || !education.length) return null
        return (
          <section key="education" id="education" className="py-20 px-8 md:px-16 border-t border-white/6">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="mb-14"
            >
              <p className="text-xs text-white/55 tracking-[0.35em] uppercase mb-4 font-medium">Académique</p>
              <h2 className={cn(cormorant.className, "text-5xl md:text-6xl font-semibold italic leading-tight")}>
                {sectionTitle("education")}
              </h2>
              <div className="mt-4 w-12 h-px" style={{ backgroundColor: primary }} />
            </motion.div>

            <div className="divide-y divide-white/6">
              {education.map((e, i) => (
                <motion.div
                  key={e.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.55, delay: i * 0.08 }}
                  className="group flex flex-col md:flex-row md:items-start md:justify-between gap-3 md:gap-8 py-7 hover:bg-white/2 -mx-4 px-4 transition-colors rounded-lg"
                >
                  <div className="flex-1 min-w-0">
                    <h3 className="text-white font-semibold text-base leading-snug mb-1">
                      {e.degree}{e.field ? ` — ${e.field}` : ""}
                    </h3>
                    <p className="text-sm font-semibold mb-2" style={{ color: primary }}>{e.school}</p>
                    {e.description && (
                      <p className="text-sm text-white/55 leading-relaxed">{e.description}</p>
                    )}
                  </div>
                  <div className="shrink-0 md:text-right">
                    <span className="text-sm font-light text-white/55 tabular-nums whitespace-nowrap">
                      {e.startDate}
                      <span className="mx-1.5 text-white/55">—</span>
                      {e.endDate ?? "Présent"}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>
        )

      case "services":
        if (!sc.services || !services.length) return null
        return (
          <section key="services" id="services" className="py-20 px-8 md:px-16 border-t border-white/6">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="mb-14"
            >
              <p className="text-xs text-white/55 tracking-[0.35em] uppercase mb-4 font-medium">Offres</p>
              <h2 className={cn(cormorant.className, "text-5xl md:text-6xl font-semibold italic leading-tight")}>
                {sectionTitle("services")}
              </h2>
              <div className="mt-4 w-12 h-px" style={{ backgroundColor: primary }} />
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {services.map((s, i) => (
                <motion.div
                  key={s.id}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.55, delay: i * 0.09 }}
                  className="group border border-white/8 rounded-2xl p-6 hover:border-opacity-30 bg-white/2 hover:bg-white/[0.035] transition-all duration-300"
                  style={{
                    ["--hover-border" as string]: `${primary}4d`,
                  }}
                  onMouseEnter={(el) => {
                    ;(el.currentTarget as HTMLElement).style.borderColor = `${primary}4d`
                  }}
                  onMouseLeave={(el) => {
                    ;(el.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.08)"
                  }}
                >
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <h3 className={cn(cormorant.className, "text-xl font-semibold text-white leading-snug")}>
                      {s.title}
                    </h3>
                    {s.price && (
                      <span
                        className="text-xs font-bold shrink-0 px-3 py-1.5 rounded-full"
                        style={{ color: primary, backgroundColor: `${primary}1a` }}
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

      case "contact":
        if (!sc.contact) return null
        return (
          <section key="contact" id="contact" className="py-24 px-8 md:px-16 border-t border-white/6">
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="mb-14"
            >
              <p className="text-xs text-white/55 tracking-[0.35em] uppercase mb-4 font-medium">Contact</p>
              <h2 className={cn(cormorant.className, "text-5xl md:text-6xl lg:text-7xl font-semibold italic leading-tight max-w-2xl")}>
                Travaillons ensemble
              </h2>
              <div className="mt-4 w-12 h-px" style={{ backgroundColor: primary }} />
              {user.email && (
                <p className="mt-6 text-white/55 text-sm max-w-md leading-relaxed">
                  Envoyez-moi un message directement ou écrivez à{" "}
                  <a
                    href={`mailto:${user.email}`}
                    className="font-medium transition-colors hover:text-white/80"
                    style={{ color: primary }}
                  >
                    {user.email}
                  </a>
                  .
                </p>
              )}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="max-w-lg"
            >
              <ContactForm portfolioId={portfolio.id} primaryColor={primary} theme="dark" />
            </motion.div>
          </section>
        )

      default:
        return null
    }
  }

  return (
    <div
      className={cn(cormorant.className, "min-h-screen bg-[#080808] text-white")}
    >
      {/* ── Cinematic Hero ── */}
      <section className="relative h-screen flex items-end overflow-hidden">
        {/* Background layer */}
        {projects[0]?.imageUrl ? (
          <div className="absolute inset-0">
            <Image src={projects[0].imageUrl} alt="" fill className="object-cover" priority />
          </div>
        ) : (
          <div
            className="absolute inset-0"
            style={{
              background: `radial-gradient(ellipse at 40% 60%, ${primary}55 0%, transparent 68%)`,
            }}
          />
        )}

        {/* Subtle animated grain texture overlay */}
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.03] mix-blend-overlay"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
            backgroundRepeat: "repeat",
            backgroundSize: "128px 128px",
          }}
        />

        {/* Dark gradient overlays */}
        <div className="absolute inset-0" style={{ background: "linear-gradient(to top, #080808 28%, rgba(8,8,8,0.55) 65%, rgba(8,8,8,0.15) 100%)" }} />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to right, rgba(8,8,8,0.35) 0%, transparent 60%)" }} />

        {/* Top navigation */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="absolute top-0 left-0 right-0 px-8 md:px-16 py-8 flex items-center justify-between z-10"
        >
          {/* Avatar */}
          {user.image ? (
            <div className="w-11 h-11 rounded-full overflow-hidden relative ring-1 ring-white/20">
              <Image src={user.image} alt={user.name ?? ""} fill className="object-cover" />
            </div>
          ) : (
            <div
              className="w-11 h-11 rounded-full flex items-center justify-center text-sm font-semibold ring-1 ring-white/20"
              style={{ backgroundColor: primary, color: "#000" }}
            >
              {user.name?.[0]?.toUpperCase()}
            </div>
          )}

          {/* Availability CTA */}
          {sc.contact && (
            <a
              href="#contact"
              className="text-xs font-medium px-5 py-2.5 rounded-full border border-white/20 backdrop-blur-sm bg-white/6 hover:bg-white/12 transition-all tracking-wide"
            >
              Disponible
            </a>
          )}
        </motion.div>

        {/* Hero text content */}
        <div className="relative z-10 px-8 md:px-16 pb-24 w-full">
          {/* Profession label */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.6, ease: "easeOut" }}
            className="text-[11px] font-medium uppercase tracking-[0.4em] text-white/55 mb-7"
            style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}
          >
            {user.profession}
          </motion.p>

          {/* Name — word-by-word slide-up animation */}
          <h1 className="mb-7">
            {(user.name ?? "").split(" ").map((word, i) => (
              <span key={i} className="block overflow-hidden">
                <motion.span className="block"
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  transition={{
                    delay: 0.35 + i * 0.15,
                    duration: 0.85,
                    ease: [0.76, 0, 0.24, 1],
                  }}
                >
                  <span className="block text-[clamp(3.5rem,9vw,8rem)] font-bold leading-[0.88] tracking-tight">
                    {word}
                  </span>
                </motion.span>
              </span>
            ))}
          </h1>

          {/* Bio */}
          {user.bio && (
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.85, duration: 0.65, ease: "easeOut" }}
              className="text-white/55 text-xl md:text-2xl max-w-md leading-relaxed font-light italic"
            >
              {user.bio}
            </motion.p>
          )}
        </div>

        {/* Scroll indicator — bottom-right */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3, duration: 0.8 }}
          className="absolute bottom-10 right-10 z-10 flex flex-col items-center gap-3"
        >
          <motion.div
            animate={{ scaleY: [1, 0.4, 1] }}
            transition={{ repeat: Infinity, duration: 2.4, ease: "easeInOut" }}
            className="w-px h-14 origin-top"
            style={{ background: `linear-gradient(to bottom, transparent, rgba(255,255,255,0.25))` }}
          />
          <span
            className="text-[9px] text-white/55 tracking-[0.35em] uppercase"
            style={{ writingMode: "vertical-lr" }}
          >
            Scroll
          </span>
        </motion.div>
      </section>

      {/* ── Sections ── */}
      {sc.order.map((id) => renderSection(id))}

      {/* ── Footer ── */}
      <footer className="py-10 border-t border-white/6">
        <p
          className="text-center text-white/55 text-sm tracking-widest uppercase"
        >
          {user.name}
          <span className="mx-2 text-white/55">·</span>
          <Link href="/" className="hover:text-white/80 transition-colors">
            Portflow
          </Link>
        </p>
      </footer>
    </div>
  )
}
