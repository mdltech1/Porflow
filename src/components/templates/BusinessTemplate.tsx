"use client"

import type { PortfolioData } from "@/db/schema"
import Image from "next/image"
import { ExternalLink, Mail, TrendingUp } from "lucide-react"
import { motion } from "framer-motion"

const inView = (delay = 0) => ({
  initial: { opacity: 0, y: 32 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.55, delay, ease: "easeOut" as const },
})

export function BusinessTemplate({ user, portfolio, projects, skills, experiences }: PortfolioData) {
  const primary = portfolio.themeColor
  const sections = portfolio.sectionsVisible as { projects: boolean; skills: boolean; experience: boolean; contact: boolean }

  return (
    <div className="min-h-screen bg-white text-gray-900" style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}>

      {/* Nav */}
      <motion.nav
        initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
        className="sticky top-0 z-20 bg-white/95 backdrop-blur border-b border-gray-100"
      >
        <div className="max-w-6xl mx-auto px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-sm font-bold" style={{ backgroundColor: primary }}>
              {user.name?.[0]?.toUpperCase()}
            </div>
            <span className="font-bold text-gray-900">{user.name}</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-400">
            {sections.projects && projects.length > 0 && <a href="#projects" className="hover:text-gray-900 transition-colors">Projets</a>}
            {sections.skills && skills.length > 0 && <a href="#skills" className="hover:text-gray-900 transition-colors">Expertise</a>}
            {sections.experience && experiences.length > 0 && <a href="#experience" className="hover:text-gray-900 transition-colors">Parcours</a>}
          </div>
          {sections.contact && user.email && (
            <a href={`mailto:${user.email}`}
              className="text-sm font-bold text-white px-5 py-2.5 rounded-xl hover:opacity-90 transition-all"
              style={{ backgroundColor: primary }}>
              Me contacter
            </a>
          )}
        </div>
      </motion.nav>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-8 py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            {user.profession && (
              <motion.div {...inView(0.1)} className="flex items-center gap-3 mb-8">
                <div className="w-10 h-px" style={{ backgroundColor: primary }} />
                <span className="text-sm font-bold uppercase tracking-widest" style={{ color: primary }}>{user.profession}</span>
              </motion.div>
            )}
            <motion.h1 {...inView(0.2)} className="text-5xl lg:text-6xl font-black leading-[1.05] tracking-tight text-gray-900 mb-6">{user.name}</motion.h1>
            {user.bio && <motion.p {...inView(0.3)} className="text-lg text-gray-500 leading-relaxed max-w-lg mb-10">{user.bio}</motion.p>}
            {sections.contact && user.email && (
              <motion.a
                href={`mailto:${user.email}`}
                {...inView(0.4)}
                whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl font-bold text-sm text-white hover:opacity-90 transition-all shadow-lg"
                style={{ backgroundColor: primary, boxShadow: `0 8px 24px ${primary}35` }}
              >
                <Mail className="w-4 h-4" />
                {user.email}
              </motion.a>
            )}
          </div>

          {user.image ? (
            <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.3 }}
              className="relative flex justify-end">
              <div className="relative w-72 h-80">
                <div className="absolute inset-0 rounded-3xl rotate-3 opacity-20" style={{ backgroundColor: primary }} />
                <div className="relative rounded-3xl overflow-hidden shadow-2xl w-72 h-80">
                  <Image src={user.image} alt={user.name ?? ""} fill className="object-cover" />
                </div>
                {projects.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.8, duration: 0.5 }}
                    className="absolute -bottom-6 -left-6 bg-white rounded-2xl px-5 py-4 shadow-xl border border-gray-100"
                  >
                    <div className="flex items-center gap-3">
                      <TrendingUp className="w-5 h-5" style={{ color: primary }} />
                      <div>
                        <p className="text-2xl font-black" style={{ color: primary }}>{projects.length}</p>
                        <p className="text-xs text-gray-400 font-medium -mt-0.5">Projets réalisés</p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>
            </motion.div>
          ) : null}
        </div>
      </section>

      {/* Projects */}
      {sections.projects && projects.length > 0 && (
        <section id="projects" className="bg-gray-50 py-24">
          <div className="max-w-6xl mx-auto px-8">
            <motion.div {...inView()} className="mb-14">
              <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: primary }}>Réalisations</p>
              <h2 className="text-4xl font-black text-gray-900">Projets sélectionnés</h2>
            </motion.div>
            <motion.div
              initial="hidden" whileInView="visible" viewport={{ once: true }}
              variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-5"
            >
              {projects.map((p) => (
                <motion.div
                  key={p.id}
                  variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } }}
                  whileHover={{ y: -6, boxShadow: "0 20px 40px rgba(0,0,0,0.12)" }}
                  transition={{ duration: 0.3 }}
                  className="bg-white rounded-2xl overflow-hidden border border-gray-100 group cursor-pointer"
                >
                  <div className="h-48 relative bg-gray-50 overflow-hidden">
                    {p.imageUrl ? (
                      <Image src={p.imageUrl} alt={p.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-5xl font-black" style={{ color: `${primary}20` }}>{p.title[0]}</span>
                      </div>
                    )}
                  </div>
                  <div className="p-5">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <h3 className="font-bold text-gray-900 text-sm">{p.title}</h3>
                      {p.link && (
                        <a href={p.link} target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-gray-700 transition-colors shrink-0">
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                    {p.description && <p className="text-sm text-gray-500 leading-relaxed line-clamp-2 mb-3">{p.description}</p>}
                    {p.technologies.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {p.technologies.map((t) => (
                          <span key={t} className="text-xs px-2 py-0.5 rounded-md font-medium text-gray-500 bg-gray-100">{t}</span>
                        ))}
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
      )}

      {/* Skills */}
      {sections.skills && skills.length > 0 && (
        <section id="skills" className="py-24 max-w-6xl mx-auto px-8">
          <motion.div {...inView()}>
            <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: primary }}>Expertise</p>
            <h2 className="text-4xl font-black text-gray-900 mb-14">Compétences clés</h2>
          </motion.div>
          <div className="grid md:grid-cols-2 gap-3">
            {skills.map((s, i) => (
              <motion.div
                key={s.id}
                initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.07 }}
                className="flex items-center gap-4 p-4 rounded-2xl bg-gray-50 hover:bg-gray-100 transition-colors"
              >
                <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ backgroundColor: `${primary}15` }}>
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: primary }} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between text-sm mb-2">
                    <span className="font-semibold text-gray-800">{s.name}</span>
                    <span className="text-gray-400 font-medium text-xs">{s.level}%</span>
                  </div>
                  <div className="h-1.5 bg-gray-200 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }} whileInView={{ width: `${s.level}%` }} viewport={{ once: true }}
                      transition={{ duration: 0.9, delay: i * 0.05, ease: "easeOut" }}
                      className="h-full rounded-full" style={{ backgroundColor: primary }}
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      )}

      {/* Experience */}
      {sections.experience && experiences.length > 0 && (
        <section id="experience" className="bg-gray-50 py-24">
          <div className="max-w-6xl mx-auto px-8">
            <motion.div {...inView()}>
              <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: primary }}>Parcours</p>
              <h2 className="text-4xl font-black text-gray-900 mb-14">Expérience professionnelle</h2>
            </motion.div>
            <div className="space-y-4">
              {experiences.map((e, i) => (
                <motion.div
                  key={e.id}
                  initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  whileHover={{ x: 4 }}
                  className="bg-white rounded-2xl p-6 border border-gray-100 flex gap-6 items-start"
                >
                  <div className="w-2.5 h-2.5 rounded-full mt-1.5 shrink-0" style={{ backgroundColor: primary }} />
                  <div className="flex-1">
                    <div className="flex flex-wrap items-start justify-between gap-2 mb-1">
                      <div>
                        <h3 className="font-bold text-gray-900">{e.role}</h3>
                        <p className="font-semibold text-sm mt-0.5" style={{ color: primary }}>{e.company}</p>
                      </div>
                      <span className="text-xs text-gray-400 bg-gray-100 px-3 py-1 rounded-full font-medium whitespace-nowrap">
                        {e.startDate} — {e.endDate ?? "Présent"}
                      </span>
                    </div>
                    {e.description && <p className="text-sm text-gray-500 mt-2 leading-relaxed">{e.description}</p>}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      <footer className="py-10 text-center text-sm text-gray-300 border-t border-gray-100">
        {user.name} © {new Date().getFullYear()} · <a href="/" className="hover:text-gray-500 transition-colors">Portflow</a>
      </footer>
    </div>
  )
}
