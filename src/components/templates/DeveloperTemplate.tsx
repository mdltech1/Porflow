"use client"

import type { PortfolioData } from "@/db/schema"
import Image from "next/image"
import { ExternalLink, Mail, Terminal, ArrowRight } from "lucide-react"
import { motion } from "framer-motion"

const inView = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5, delay, ease: "easeOut" as const },
})

export function DeveloperTemplate({ user, portfolio, projects, skills, experiences }: PortfolioData) {
  const primary = portfolio.themeColor
  const sections = portfolio.sectionsVisible as { projects: boolean; skills: boolean; experience: boolean; contact: boolean }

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
          {sections.projects && projects.length > 0 && <a href="#projects" className="hover:text-white transition-colors">Projets</a>}
          {sections.skills && skills.length > 0 && <a href="#skills" className="hover:text-white transition-colors">Skills</a>}
          {sections.experience && experiences.length > 0 && <a href="#experience" className="hover:text-white transition-colors">Expérience</a>}
        </div>
        {sections.contact && user.email && (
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
                {sections.contact && user.email && (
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

        {/* Projects */}
        {sections.projects && projects.length > 0 && (
          <section id="projects" className="mb-24">
            <motion.div {...inView()} className="flex items-center gap-4 mb-10">
              <h2 className="text-2xl font-black">Projets</h2>
              <div className="flex-1 h-px bg-[#21262d]" />
            </motion.div>
            <motion.div
              initial="hidden" whileInView="visible" viewport={{ once: true }}
              variants={{ visible: { transition: { staggerChildren: 0.12 } } }}
              className="grid md:grid-cols-2 gap-5"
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
                      <Image src={p.imageUrl} alt={p.title} fill
                        className="object-cover opacity-70 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500" />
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
                        <a href={p.link} target="_blank" rel="noopener noreferrer"
                          className="text-[#7d8590] hover:text-[#e6edf3] transition-colors">
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                    {p.description && <p className="text-sm text-[#7d8590] leading-relaxed mb-4 line-clamp-2">{p.description}</p>}
                    {p.technologies.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {p.technologies.map((t) => (
                          <span key={t} className="text-xs px-2 py-1 rounded-md font-medium"
                            style={{ color: primary, backgroundColor: `${primary}12` }}>
                            {t}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </section>
        )}

        {/* Skills */}
        {sections.skills && skills.length > 0 && (
          <section id="skills" className="mb-24">
            <motion.div {...inView()} className="flex items-center gap-4 mb-10">
              <h2 className="text-2xl font-black">Compétences</h2>
              <div className="flex-1 h-px bg-[#21262d]" />
            </motion.div>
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
          </section>
        )}

        {/* Experience */}
        {sections.experience && experiences.length > 0 && (
          <section id="experience" className="mb-24">
            <motion.div {...inView()} className="flex items-center gap-4 mb-10">
              <h2 className="text-2xl font-black">Expérience</h2>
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
        )}

        {/* Contact */}
        {sections.contact && user.email && (
          <motion.section id="contact" {...inView()} className="py-16 text-center border-t border-[#21262d]">
            <p className="text-[#7d8590] text-sm mb-4">Envie de collaborer ?</p>
            <h2 className="text-4xl font-black mb-8">Discutons.</h2>
            <motion.a
              href={`mailto:${user.email}`}
              whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-3 px-7 py-4 rounded-2xl font-bold text-sm text-black"
              style={{ backgroundColor: primary }}
            >
              <Mail className="w-5 h-5" />
              {user.email}
            </motion.a>
          </motion.section>
        )}

      </div>

      <footer className="border-t border-[#21262d] py-8 text-center text-xs text-[#7d8590]">
        {user.name} · <a href="/" className="hover:text-white transition-colors">Portflow</a>
      </footer>
    </div>
  )
}
