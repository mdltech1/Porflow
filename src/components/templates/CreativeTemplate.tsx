"use client"

import type { PortfolioData } from "@/db/schema"
import Image from "next/image"
import { ArrowRight, ExternalLink, Mail } from "lucide-react"
import { motion } from "framer-motion"

export function CreativeTemplate({ user, portfolio, projects, skills, experiences }: PortfolioData) {
  const primary = portfolio.themeColor
  const sections = portfolio.sectionsVisible as { projects: boolean; skills: boolean; experience: boolean; contact: boolean }
  const words = user.name?.split(" ") ?? []

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white" style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}>

      {/* Hero */}
      <section className="min-h-screen flex flex-col justify-between px-8 md:px-16 pt-16 pb-12 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full opacity-[0.07] blur-3xl"
            style={{ background: `radial-gradient(circle, ${primary}, transparent)` }} />
        </div>

        <motion.nav
          initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
          className="flex items-center justify-between relative z-10"
        >
          <div className="text-sm font-semibold text-white/40 uppercase tracking-widest">{words[0]}</div>
          {sections.contact && user.email && (
            <a href={`mailto:${user.email}`}
              className="text-sm font-semibold px-5 py-2.5 rounded-full border border-white/10 hover:border-white/30 hover:bg-white/5 transition-all text-white/60 hover:text-white">
              Disponible
            </a>
          )}
        </motion.nav>

        <div className="relative z-10 py-16">
          <motion.p
            initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2, duration: 0.5 }}
            className="text-sm font-medium uppercase tracking-[0.3em] mb-8 text-white/30"
          >{user.profession}</motion.p>

          <div className="overflow-hidden">
            {words.map((word, i) => (
              <motion.div
                key={i}
                initial={{ y: "100%" }} animate={{ y: 0 }}
                transition={{ delay: 0.3 + i * 0.12, duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
                className="overflow-hidden"
              >
                <span className="block text-[clamp(3rem,10vw,8rem)] font-black leading-[0.9] tracking-tighter">
                  {i === 0 ? word : <span style={{ color: primary }}>{word}</span>}
                </span>
              </motion.div>
            ))}
          </div>

          {user.bio && (
            <motion.p
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7, duration: 0.5 }}
              className="mt-10 text-lg text-white/40 max-w-lg leading-relaxed"
            >{user.bio}</motion.p>
          )}

          {sections.contact && user.email && (
            <motion.a
              href={`mailto:${user.email}`}
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, duration: 0.5 }}
              className="inline-flex items-center gap-3 mt-10 text-sm font-bold uppercase tracking-widest group"
            >
              <span style={{ color: primary }}>Me contacter</span>
              <motion.div
                whileHover={{ scale: 1.2, rotate: 45 }}
                className="w-8 h-8 rounded-full flex items-center justify-center"
                style={{ backgroundColor: primary }}
              >
                <ArrowRight className="w-4 h-4 text-black" />
              </motion.div>
            </motion.a>
          )}
        </div>

        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1 }}
          className="flex items-center gap-4 text-white/20 text-xs uppercase tracking-widest relative z-10"
        >
          <div className="w-12 h-px bg-white/10" />
          Scroll
        </motion.div>
      </section>

      {/* Projects */}
      {sections.projects && projects.length > 0 && (
        <section className="py-24 px-8 md:px-16">
          <motion.div
            initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex items-end justify-between mb-16"
          >
            <div>
              <p className="text-xs text-white/30 uppercase tracking-[0.3em] mb-4">Projets sélectionnés</p>
              <h2 className="text-5xl md:text-6xl font-black tracking-tight">
                Mes <span style={{ color: primary }}>travaux</span>
              </h2>
            </div>
            <span className="text-6xl font-black text-white/5">{String(projects.length).padStart(2, "0")}</span>
          </motion.div>

          <div className="space-y-4">
            {projects.map((p, i) => (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ scale: 1.01 }}
                className="group relative overflow-hidden rounded-3xl border border-white/5 hover:border-white/10 transition-colors duration-500 cursor-pointer"
                style={{ background: "linear-gradient(135deg, #111, #0a0a0a)" }}
              >
                <div className="flex flex-col md:flex-row gap-0">
                  {p.imageUrl && (
                    <div className="md:w-80 h-56 md:h-auto relative overflow-hidden shrink-0">
                      <Image src={p.imageUrl} alt={p.title} fill
                        className="object-cover opacity-60 group-hover:opacity-90 group-hover:scale-105 transition-all duration-700" />
                    </div>
                  )}
                  <div className="flex-1 p-8 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-4 mb-4">
                        <div>
                          <span className="text-xs text-white/20 font-mono mb-2 block">0{i + 1}</span>
                          <h3 className="text-2xl md:text-3xl font-black text-white">{p.title}</h3>
                        </div>
                        {p.link && (
                          <a href={p.link} target="_blank" rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/30 hover:text-white hover:border-white/30 transition-all shrink-0">
                            <ExternalLink className="w-4 h-4" />
                          </a>
                        )}
                      </div>
                      {p.description && <p className="text-white/40 text-sm leading-relaxed max-w-lg mb-6">{p.description}</p>}
                    </div>
                    {p.technologies.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {p.technologies.map((t) => (
                          <span key={t} className="text-xs px-3 py-1.5 rounded-full border border-white/8 text-white/40">{t}</span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      )}

      {/* Skills */}
      {sections.skills && skills.length > 0 && (
        <section className="py-24 px-8 md:px-16 border-t border-white/5">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
            <p className="text-xs text-white/30 uppercase tracking-[0.3em] mb-4">Expertise</p>
            <h2 className="text-4xl font-black mb-14">Ce que je <span style={{ color: primary }}>maîtrise</span></h2>
          </motion.div>
          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true }}
            variants={{ visible: { transition: { staggerChildren: 0.05 } } }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3"
          >
            {skills.map((s) => (
              <motion.div
                key={s.id}
                variants={{ hidden: { opacity: 0, x: -16 }, visible: { opacity: 1, x: 0 } }}
                whileHover={{ x: 6 }}
                className="flex items-center justify-between p-4 rounded-2xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] hover:border-white/10 transition-all group"
              >
                <span className="text-sm font-semibold text-white/70 group-hover:text-white transition-colors">{s.name}</span>
                <div className="flex items-center gap-2">
                  <div className="w-16 h-1 bg-white/5 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }} whileInView={{ width: `${s.level}%` }} viewport={{ once: true }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                      className="h-full rounded-full" style={{ backgroundColor: primary }}
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </section>
      )}

      {/* Experience */}
      {sections.experience && experiences.length > 0 && (
        <section className="py-24 px-8 md:px-16 border-t border-white/5">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
            <p className="text-xs text-white/30 uppercase tracking-[0.3em] mb-4">Parcours</p>
            <h2 className="text-4xl font-black mb-14">Mon <span style={{ color: primary }}>expérience</span></h2>
          </motion.div>
          <div className="space-y-0">
            {experiences.map((e, i) => (
              <motion.div
                key={e.id}
                initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex flex-col md:flex-row gap-4 md:gap-12 py-8 border-b border-white/5 last:border-0 hover:bg-white/[0.01] px-2 -mx-2 rounded-xl transition-colors"
              >
                <div className="shrink-0 md:w-32">
                  <span className="text-xs text-white/25 font-mono">{e.startDate} — {e.endDate ?? "Présent"}</span>
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-white text-lg">{e.role}</h3>
                  <p className="text-sm font-semibold mt-0.5" style={{ color: primary }}>{e.company}</p>
                  {e.description && <p className="text-sm text-white/35 mt-3 leading-relaxed">{e.description}</p>}
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      )}

      {/* CTA */}
      {sections.contact && user.email && (
        <section className="py-32 px-8 md:px-16 text-center">
          <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <p className="text-xs text-white/30 uppercase tracking-[0.3em] mb-6">Contact</p>
            <h2 className="text-5xl md:text-7xl font-black mb-10 tracking-tight">
              Travaillons<br /><span style={{ color: primary }}>ensemble.</span>
            </h2>
            <motion.a
              href={`mailto:${user.email}`}
              whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl font-bold text-black text-sm"
              style={{ backgroundColor: primary }}
            >
              <Mail className="w-5 h-5" />
              {user.email}
            </motion.a>
          </motion.div>
        </section>
      )}

      <footer className="py-8 text-center text-xs text-white/10 border-t border-white/5">
        {user.name} · <a href="/" className="hover:text-white/30 transition-colors">Portflow</a>
      </footer>
    </div>
  )
}
