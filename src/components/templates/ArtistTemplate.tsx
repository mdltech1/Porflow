"use client"

import type { PortfolioData } from "@/db/schema"
import Image from "next/image"
import { ExternalLink, Mail } from "lucide-react"
import { motion } from "framer-motion"

export function ArtistTemplate({ user, portfolio, projects, skills, experiences }: PortfolioData) {
  const primary = portfolio.themeColor
  const sections = portfolio.sectionsVisible as { projects: boolean; skills: boolean; experience: boolean; contact: boolean }

  return (
    <div className="min-h-screen bg-[#080808] text-white" style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}>

      {/* Cinematic hero */}
      <section className="relative h-screen flex items-end overflow-hidden">
        {projects[0]?.imageUrl ? (
          <div className="absolute inset-0">
            <Image src={projects[0].imageUrl} alt="" fill className="object-cover" />
          </div>
        ) : (
          <div className="absolute inset-0" style={{ background: `radial-gradient(ellipse at 40% 60%, ${primary}50 0%, transparent 70%)` }} />
        )}
        <div className="absolute inset-0" style={{ background: "linear-gradient(to top, #080808 30%, rgba(8,8,8,0.5) 70%, rgba(8,8,8,0.2) 100%)" }} />

        {/* Nav */}
        <motion.div
          initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
          className="absolute top-0 left-0 right-0 px-8 md:px-16 py-8 flex items-center justify-between z-10"
        >
          {user.image ? (
            <div className="w-10 h-10 rounded-full overflow-hidden relative border border-white/20">
              <Image src={user.image} alt={user.name ?? ""} fill className="object-cover" />
            </div>
          ) : (
            <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold border border-white/20"
              style={{ backgroundColor: primary, color: "#000" }}>
              {user.name?.[0]?.toUpperCase()}
            </div>
          )}
          {sections.contact && user.email && (
            <a href={`mailto:${user.email}`}
              className="text-sm font-medium px-5 py-2.5 rounded-full border border-white/20 backdrop-blur-sm bg-white/5 hover:bg-white/10 transition-all">
              Disponible
            </a>
          )}
        </motion.div>

        {/* Hero text */}
        <div className="relative z-10 px-8 md:px-16 pb-20 w-full">
          <motion.p
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.6 }}
            className="text-xs font-semibold uppercase tracking-[0.3em] text-white/40 mb-6"
          >{user.profession}</motion.p>

          <div className="overflow-hidden mb-6">
            {(user.name ?? "").split(" ").map((word, i) => (
              <motion.div key={i}
                initial={{ y: "100%" }} animate={{ y: 0 }}
                transition={{ delay: 0.4 + i * 0.15, duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
              >
                <span className="block text-[clamp(3.5rem,9vw,8rem)] font-black leading-[0.9] tracking-tight">{word}</span>
              </motion.div>
            ))}
          </div>

          {user.bio && (
            <motion.p
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8, duration: 0.6 }}
              className="text-white/50 text-lg max-w-lg leading-relaxed"
            >{user.bio}</motion.p>
          )}
        </div>

        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }}
          className="absolute bottom-8 right-8 z-10 flex flex-col items-center gap-2"
        >
          <div className="w-px h-16 bg-gradient-to-b from-transparent to-white/20" />
          <span className="text-[10px] text-white/25 tracking-widest uppercase">Scroll</span>
        </motion.div>
      </section>

      {/* Gallery */}
      {sections.projects && projects.length > 0 && (
        <section className="py-16 px-8 md:px-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex items-end justify-between mb-14"
          >
            <div>
              <p className="text-xs text-white/30 tracking-[0.3em] uppercase mb-3">Portfolio</p>
              <h2 className="text-4xl md:text-5xl font-black">Mes <span style={{ color: primary }}>travaux</span></h2>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            {projects.map((p, i) => {
              const large = i === 0 || i === 3
              const cols = large ? "md:col-span-8" : "md:col-span-4"
              const height = large ? "h-[400px]" : "h-[280px]"
              return (
                <motion.div
                  key={p.id}
                  initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  className={`${cols} group relative overflow-hidden rounded-2xl ${height} bg-white/5`}
                >
                  {p.imageUrl && (
                    <Image src={p.imageUrl} alt={p.title} fill
                      className="object-cover group-hover:scale-105 transition-transform duration-700" />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-400">
                    <h3 className="font-bold text-white text-lg mb-1">{p.title}</h3>
                    {p.description && <p className="text-white/60 text-sm line-clamp-2 mb-3">{p.description}</p>}
                    <div className="flex items-center gap-3">
                      {p.technologies.slice(0, 3).map((t) => (
                        <span key={t} className="text-[11px] px-2 py-1 rounded-lg bg-white/10 text-white/70">{t}</span>
                      ))}
                      {p.link && (
                        <a href={p.link} target="_blank" rel="noopener noreferrer"
                          className="ml-auto w-8 h-8 rounded-full bg-white flex items-center justify-center hover:bg-gray-100 transition-colors"
                          style={{ color: "#080808" }}>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </section>
      )}

      {/* Skills */}
      {sections.skills && skills.length > 0 && (
        <section className="py-16 px-8 md:px-16 border-t border-white/5">
          <motion.p
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
            className="text-xs text-white/30 tracking-[0.3em] uppercase mb-12"
          >Savoir-faire</motion.p>
          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true }}
            variants={{ visible: { transition: { staggerChildren: 0.05 } } }}
            className="flex flex-wrap gap-3"
          >
            {skills.map((s) => (
              <motion.div
                key={s.id}
                variants={{ hidden: { opacity: 0, scale: 0.85 }, visible: { opacity: 1, scale: 1 } }}
                whileHover={{ scale: 1.08, borderColor: "rgba(255,255,255,0.3)" }}
                className="px-5 py-2.5 rounded-full border border-white/10 text-sm font-medium text-white/60 hover:text-white transition-colors cursor-default"
              >
                {s.name}
              </motion.div>
            ))}
          </motion.div>
        </section>
      )}

      {/* Experience */}
      {sections.experience && experiences.length > 0 && (
        <section className="py-16 px-8 md:px-16 border-t border-white/5">
          <motion.p
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
            className="text-xs text-white/30 tracking-[0.3em] uppercase mb-12"
          >Expérience</motion.p>
          <div className="grid md:grid-cols-2 gap-4">
            {experiences.map((e, i) => (
              <motion.div
                key={e.id}
                initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ scale: 1.02 }}
                className="p-6 rounded-2xl border border-white/8 hover:border-white/15 transition-colors"
              >
                <span className="text-xs text-white/25 font-medium">{e.startDate} — {e.endDate ?? "Présent"}</span>
                <h3 className="font-bold text-lg mt-3">{e.role}</h3>
                <p className="font-semibold text-sm mt-1" style={{ color: primary }}>{e.company}</p>
                {e.description && <p className="text-sm text-white/40 mt-3 leading-relaxed">{e.description}</p>}
              </motion.div>
            ))}
          </div>
        </section>
      )}

      {/* CTA */}
      {sections.contact && user.email && (
        <section className="py-32 px-8 md:px-16 text-center">
          <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <p className="text-white/20 text-sm tracking-[0.3em] uppercase mb-6">Collaborons</p>
            <h2 className="text-6xl md:text-8xl font-black tracking-tight mb-12">Discutons.</h2>
            <motion.a
              href={`mailto:${user.email}`}
              whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-3 px-8 py-5 rounded-2xl font-bold text-lg"
              style={{ backgroundColor: primary, color: "#000" }}
            >
              <Mail className="w-5 h-5" />
              {user.email}
            </motion.a>
          </motion.div>
        </section>
      )}

      <footer className="py-8 text-center text-xs text-white/15 border-t border-white/5">
        {user.name} · <a href="/" className="hover:text-white/40 transition-colors">Portflow</a>
      </footer>
    </div>
  )
}
