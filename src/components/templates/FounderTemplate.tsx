"use client"

import { motion } from "framer-motion"
import { Space_Grotesk } from "next/font/google"
import type { PortfolioData } from "@/db/schema"
import { ArrowUpRight, TrendingUp, Zap, Layers } from "lucide-react"
import Image from "@/components/ui/SafeImage"
import { ContactForm } from "@/components/portfolio/ContactForm"

const spaceGrotesk = Space_Grotesk({ preload: false, subsets: ["latin"], weight: ["300", "400", "500", "600", "700"] })

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, delay, ease: "easeOut" as const },
})

function StatCard({ value, label, icon: Icon, primary }: { value: string; label: string; icon: React.ElementType; primary: string }) {
  return (
    <div className="flex-1 min-w-[120px] p-6 rounded-2xl border border-white/8 bg-white/3">
      <div className="flex items-center gap-2 mb-3">
        <Icon className="w-4 h-4" style={{ color: primary }} />
        <span className="text-xs font-medium text-white/55 uppercase tracking-widest">{label}</span>
      </div>
      <p className="text-4xl font-bold text-white tabular-nums">{value}</p>
    </div>
  )
}

export function FounderTemplate({ user, portfolio, projects, skills, experiences, education, services }: PortfolioData) {
  const primary = portfolio.themeColor || "#10B981"
  const sections = portfolio.sectionsVisible

  return (
    <div className={`${spaceGrotesk.className} min-h-screen bg-[#080810] text-white`}>

      {/* Ambient glow */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] rounded-full opacity-[0.06]"
          style={{ background: `radial-gradient(ellipse, ${primary}, transparent 70%)` }} />
      </div>

      {/* ── Header ── */}
      <header className="relative z-10 max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          {user.image ? (
            <div className="relative w-8 h-8 rounded-full overflow-hidden">
              <Image src={user.image} alt={user.name ?? ""} fill className="object-cover" />
            </div>
          ) : (
            <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold"
              style={{ backgroundColor: primary }}>
              {user.name?.charAt(0)}
            </div>
          )}
          <span className="font-semibold text-white/80 text-sm">{user.name}</span>
        </div>
        {sections.contact && (
          <a href="#contact"
            className="px-4 py-2 rounded-xl border border-white/10 text-white/60 text-sm font-medium hover:border-white/20 hover:text-white transition-all">
            Contact
          </a>
        )}
      </header>

      {/* ── Hero ── */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 pt-16 pb-24">

        {/* Availability badge */}
        <motion.div {...fade(0.05)} className="flex items-center gap-2.5 mb-10">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 bg-white/3">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs font-medium text-white/55">Disponible · Open to opportunities</span>
          </div>
        </motion.div>

        {/* Name */}
        <motion.div {...fade(0.1)} className="mb-4">
          <h1 className="text-5xl min-[375px]:text-6xl sm:text-[72px] md:text-[96px] break-words font-bold text-white leading-[0.95] tracking-tight">
            {user.name}
          </h1>
        </motion.div>

        {/* Tagline */}
        <motion.p {...fade(0.15)} className="text-2xl md:text-3xl font-light text-white/55 mb-6">
          {user.profession ?? "Builder · Founder · Creator"}
        </motion.p>

        {user.bio && (
          <motion.p {...fade(0.2)} className="text-lg text-white/55 leading-relaxed max-w-2xl mb-14">
            {user.bio}
          </motion.p>
        )}

        {/* Stats row */}
        <motion.div {...fade(0.25)} className="flex flex-wrap gap-4">
          {projects.length > 0 && (
            <StatCard value={`${projects.length}`} label="Ventures" icon={Layers} primary={primary} />
          )}
          {experiences.length > 0 && (
            <StatCard value={`${experiences.length * 2}+`} label="Années" icon={TrendingUp} primary={primary} />
          )}
          {skills.length > 0 && (
            <StatCard value={`${skills.length}`} label="Domaines" icon={Zap} primary={primary} />
          )}
        </motion.div>
      </section>

      {/* ── Ventures / Projects ── */}
      {sections.projects && projects.length > 0 && (
        <section className="relative z-10 border-t border-white/6 py-24">
          <div className="max-w-7xl mx-auto px-6">
            <motion.div {...fade()} className="flex items-end justify-between mb-14">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest mb-3 text-white/55">
                  {sections.titles?.projects || "Ventures"}
                </p>
                <h2 className="text-4xl font-bold text-white">Ce que j&apos;ai construit</h2>
              </div>
              <span className="text-sm font-medium text-white/55 tabular-nums">{String(projects.length).padStart(2, "0")} projets</span>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {projects.map((p, idx) => (
                <motion.div key={p.id} {...fade(idx * 0.06)}
                  className="group relative rounded-2xl border border-white/8 bg-white/3 hover:bg-white/6 hover:border-white/14 transition-all duration-300 overflow-hidden">
                  {p.imageUrl && (
                    <div className="relative h-52 w-full overflow-hidden">
                      <Image src={p.imageUrl} alt={p.title} fill className="object-cover opacity-80 group-hover:opacity-100 group-hover:scale-[1.02] transition-all duration-500" />
                      <div className="absolute inset-0 bg-linear-to-t from-[#080810] via-[#080810]/60 to-transparent" />
                    </div>
                  )}
                  <div className="p-7">
                    <div className="flex items-start justify-between gap-4 mb-3">
                      <div className="flex items-center gap-3">
                        <span className="text-xs font-bold tabular-nums text-white/55">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <h3 className="font-bold text-white text-lg">{p.title}</h3>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide"
                          style={{ backgroundColor: `${primary}25`, color: primary }}>
                          Actif
                        </span>
                        {p.link && (
                          <a href={p.link} aria-label={`Voir le projet ${p.title}`} target="_blank" rel="noopener noreferrer"
                            className="w-8 h-8 rounded-lg bg-white/6 flex items-center justify-center hover:bg-white/12 transition-colors text-white/55 hover:text-white">
                            <ArrowUpRight className="w-4 h-4" />
                          </a>
                        )}
                      </div>
                    </div>
                    {p.description && (
                      <p className="text-white/55 text-sm leading-relaxed mb-4">{p.description}</p>
                    )}
                    {p.technologies.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {p.technologies.map((t) => (
                          <span key={t} className="px-2.5 py-1 rounded-md border border-white/8 text-white/55 text-xs font-medium">{t}</span>
                        ))}
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Services ── */}
      {sections.services && services.length > 0 && (
        <section className="relative z-10 border-t border-white/6 py-24">
          <div className="max-w-7xl mx-auto px-6">
            <motion.div {...fade()} className="mb-14">
              <p className="text-xs font-semibold uppercase tracking-widest mb-3 text-white/55">
                {sections.titles?.services || "Services"}
              </p>
              <h2 className="text-4xl font-bold text-white">Ce que je propose</h2>
            </motion.div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {services.map((s, idx) => (
                <motion.div key={s.id} {...fade(idx * 0.07)}
                  className="p-7 rounded-2xl border border-white/8 bg-white/3 hover:bg-white/5 hover:border-white/14 transition-all duration-300">
                  <h3 className="font-bold text-white text-lg mb-3">{s.title}</h3>
                  {s.description && <p className="text-white/55 text-sm leading-relaxed mb-6">{s.description}</p>}
                  {s.price && (
                    <p className="text-2xl font-bold" style={{ color: primary }}>{s.price}</p>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Skills / Expertise ── */}
      {sections.skills && skills.length > 0 && (
        <section className="relative z-10 border-t border-white/6 py-24">
          <div className="max-w-7xl mx-auto px-6">
            <motion.div {...fade()} className="mb-14">
              <p className="text-xs font-semibold uppercase tracking-widest mb-3 text-white/55">
                {sections.titles?.skills || "Expertise"}
              </p>
              <h2 className="text-4xl font-bold text-white">Domaines de maîtrise</h2>
            </motion.div>
            <div className="flex flex-wrap gap-3">
              {skills.map((s, idx) => (
                <motion.div key={s.id} {...fade(idx * 0.04)}
                  className="group flex items-center gap-3 px-5 py-3 rounded-xl border border-white/8 bg-white/3 hover:border-white/16 hover:bg-white/6 transition-all duration-200 cursor-default">
                  <div className="w-1 h-4 rounded-full shrink-0 transition-all duration-200"
                    style={{ backgroundColor: primary }} />
                  <span className="font-medium text-white/70 group-hover:text-white transition-colors text-sm">{s.name}</span>
                  <span className="text-xs font-bold tabular-nums" style={{ color: `${primary}CC` }}>{s.level}%</span>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Experience ── */}
      {sections.experience && experiences.length > 0 && (
        <section className="relative z-10 border-t border-white/6 py-24">
          <div className="max-w-7xl mx-auto px-6">
            <motion.div {...fade()} className="mb-14">
              <p className="text-xs font-semibold uppercase tracking-widest mb-3 text-white/55">
                {sections.titles?.experience || "Expérience"}
              </p>
              <h2 className="text-4xl font-bold text-white">Parcours</h2>
            </motion.div>
            <div>
              {experiences.map((e, idx) => (
                <motion.div key={e.id} {...fade(idx * 0.06)}
                  className="grid grid-cols-1 md:grid-cols-[180px_1fr] gap-2 md:gap-12 py-8 border-b border-white/6 last:border-0">
                  <p className="text-sm text-white/55 font-medium tabular-nums pt-0.5">
                    {e.startDate} — {e.endDate ?? "Présent"}
                  </p>
                  <div>
                    <h3 className="font-bold text-white text-lg mb-1">{e.role}</h3>
                    <p className="font-semibold text-sm mb-3" style={{ color: primary }}>{e.company}</p>
                    {e.description && <p className="text-white/55 text-sm leading-relaxed">{e.description}</p>}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Education ── */}
      {sections.education && education.length > 0 && (
        <section className="relative z-10 border-t border-white/6 py-24">
          <div className="max-w-7xl mx-auto px-6">
            <motion.div {...fade()} className="mb-14">
              <p className="text-xs font-semibold uppercase tracking-widest mb-3 text-white/55">
                {sections.titles?.education || "Formation"}
              </p>
              <h2 className="text-4xl font-bold text-white">Formation</h2>
            </motion.div>
            <div>
              {education.map((e, idx) => (
                <motion.div key={e.id} {...fade(idx * 0.06)}
                  className="grid grid-cols-1 md:grid-cols-[180px_1fr] gap-2 md:gap-12 py-8 border-b border-white/6 last:border-0">
                  <p className="text-sm text-white/55 font-medium tabular-nums pt-0.5">
                    {e.startDate} — {e.endDate ?? "Présent"}
                  </p>
                  <div>
                    <h3 className="font-bold text-white text-lg mb-1">{e.degree}</h3>
                    <p className="font-semibold text-sm mb-1" style={{ color: primary }}>{e.school}</p>
                    {e.field && <p className="text-white/55 text-sm">{e.field}</p>}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Contact ── */}
      {sections.contact && (
        <section className="relative z-10 border-t border-white/6 py-24">
          <div className="max-w-3xl mx-auto px-6">
            <motion.div {...fade()}>
              <h2 className="text-4xl sm:text-[50px] md:text-[65px] font-bold text-white leading-[0.95] tracking-tight mb-4">
                Construisons<br />
                <span style={{ color: primary }}>ensemble.</span>
              </h2>
              <p className="text-lg text-white/55 mb-10 leading-relaxed max-w-lg">
                Toujours à la recherche de nouvelles opportunités et collaborations ambitieuses.
              </p>
              <ContactForm portfolioId={portfolio.id} primaryColor={primary} theme="dark" />
            </motion.div>
          </div>
        </section>
      )}

      {/* ── Footer ── */}
      <footer className="relative z-10 border-t border-white/6 py-8">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <p className="text-white/55 text-sm">© {new Date().getFullYear()} {user.name}</p>
          <p className="text-white/55 text-xs">Portflow</p>
        </div>
      </footer>
    </div>
  )
}
