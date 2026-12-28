"use client"

import { motion } from "framer-motion"
import { Bebas_Neue, Inter } from "next/font/google"
import type { PortfolioData } from "@/db/schema"
import { readableTextOn } from "@/lib/color"
import { Play, ExternalLink, Film } from "lucide-react"
import { ContactForm } from "@/components/portfolio/ContactForm"
import Image from "@/components/ui/SafeImage"

const bebas = Bebas_Neue({ preload: false, subsets: ["latin"], weight: ["400"] })
const inter = Inter({ preload: false, subsets: ["latin"], weight: ["300", "400", "500", "600"] })

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.55, delay, ease: "easeOut" as const },
})

function getVideoId(url: string): { type: "youtube" | "vimeo" | null; id: string | null } {
  if (!url) return { type: null, id: null }
  const ytMatch = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([a-zA-Z0-9_-]{11})/)
  if (ytMatch) return { type: "youtube", id: ytMatch[1] }
  const vmMatch = url.match(/vimeo\.com\/(\d+)/)
  if (vmMatch) return { type: "vimeo", id: vmMatch[1] }
  return { type: null, id: null }
}

function VideoCard({ title, description, imageUrl, link, technologies, idx }: {
  title: string; description?: string | null; imageUrl?: string | null;
  link?: string | null; technologies: string[]; idx: number
}) {
  const video = link ? getVideoId(link) : { type: null, id: null }
  const thumbUrl = video.type === "youtube" && video.id
    ? `https://img.youtube.com/vi/${video.id}/maxresdefault.jpg`
    : imageUrl ?? null

  return (
    <motion.div {...fade(idx * 0.07)} className="group relative overflow-hidden rounded-lg bg-white/3 border border-white/8 hover:border-white/16 transition-all duration-300">
      {/* Thumbnail */}
      <div className="relative aspect-video overflow-hidden bg-black">
        {thumbUrl ? (
          <Image src={thumbUrl} alt={title} fill className="object-cover opacity-80 group-hover:opacity-100 group-hover:scale-[1.02] transition-all duration-500" />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-zinc-900">
            <Film className="w-12 h-12 text-white/10" />
          </div>
        )}
        <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors" />
        {link && (
          <a href={link} aria-label={`Voir le projet ${title}`} target="_blank" rel="noopener noreferrer"
            className="absolute inset-0 flex items-center justify-center">
            <div className="w-14 h-14 rounded-full bg-white/90 flex items-center justify-center shadow-xl translate-y-2 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 focus-within:opacity-100 [@media(hover:none)]:opacity-100 transition-all duration-300">
              <Play className="w-5 h-5 text-black fill-black ml-0.5" />
            </div>
          </a>
        )}
        <div className="absolute top-3 left-3">
          <span className="px-2 py-0.5 bg-black/70 backdrop-blur-sm text-white text-[10px] font-bold uppercase tracking-widest rounded">
            {String(idx + 1).padStart(2, "0")}
          </span>
        </div>
      </div>
      {/* Info */}
      <div className="p-5">
        <div className="flex items-start justify-between gap-3 mb-2">
          <h2 className={`${bebas.className} text-xl text-white tracking-wide leading-tight`}>{title}</h2>
          {link && (
            <a href={link} aria-label={`Voir le projet ${title}`} target="_blank" rel="noopener noreferrer"
              className="shrink-0 w-7 h-7 rounded-md bg-white/6 flex items-center justify-center text-white/55 hover:text-white hover:bg-white/12 transition-all">
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
        {description && <p className={`${inter.className} text-white/55 text-sm leading-relaxed mb-3`}>{description}</p>}
        {technologies.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {technologies.map((t) => (
              <span key={t} className={`${inter.className} px-2 py-0.5 bg-white/6 border border-white/8 text-white/55 text-xs rounded`}>{t}</span>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  )
}

export function VideoTemplate({ user, portfolio, projects, skills, experiences, education, services }: PortfolioData) {
  const primary = portfolio.themeColor || "#DC2626"
  const onPrimary = readableTextOn(primary)
  const sections = portfolio.sectionsVisible

  return (
    <div className={`${inter.className} min-h-screen bg-[#0A0A0A] text-white`}>

      {/* Ambient red glow */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-150 h-75 rounded-full opacity-[0.05]"
          style={{ background: `radial-gradient(ellipse, ${primary}, transparent 70%)` }} />
      </div>

      {/* ── Header ── */}
      <header className="relative z-10 border-b border-white/6">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-2 h-5 rounded-sm shrink-0" style={{ backgroundColor: primary }} />
            <span className={`${bebas.className} text-xl text-white tracking-widest`}>{user.name}</span>
          </div>
          <nav className="flex items-center gap-8">
            {sections.projects && projects.length > 0 && (
              <a href="#works" className="hidden sm:block text-xs font-medium uppercase tracking-widest text-white/55 hover:text-white transition-colors">Works</a>
            )}
            {sections.services && services.length > 0 && (
              <a href="#services" className="hidden sm:block text-xs font-medium uppercase tracking-widest text-white/55 hover:text-white transition-colors">Services</a>
            )}
            {sections.contact && (
              <a href="#contact"
                className="px-4 py-2 text-xs font-bold uppercase tracking-widest text-black rounded transition-opacity hover:opacity-80"
                style={{ backgroundColor: primary, color: onPrimary }}>
                Contact
              </a>
            )}
          </nav>
        </div>
      </header>

      {/* ── Hero ── */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 pt-20 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <motion.div {...fade(0.05)} className="flex items-center gap-2 mb-8">
              <div className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ backgroundColor: primary }} />
              <span className="text-xs font-medium uppercase tracking-widest text-white/55">Disponible</span>
            </motion.div>
            <motion.h1 {...fade(0.1)} className={`${bebas.className} text-[80px] md:text-[110px] text-white leading-[0.9] tracking-wide mb-6`}>
              {user.name}
            </motion.h1>
            {user.profession && (
              <motion.p {...fade(0.15)} className="text-xl font-light text-white/55 mb-6">{user.profession}</motion.p>
            )}
            {user.bio && (
              <motion.p {...fade(0.2)} className="text-base text-white/55 leading-relaxed max-w-lg mb-10">{user.bio}</motion.p>
            )}
            <motion.div {...fade(0.25)} className="flex flex-wrap gap-10">
              {projects.length > 0 && (
                <div>
                  <p className={`${bebas.className} text-4xl tracking-wide`} style={{ color: primary }}>{projects.length}</p>
                  <p className="text-xs uppercase tracking-widest text-white/55 mt-1">Productions</p>
                </div>
              )}
              {skills.length > 0 && (
                <div>
                  <p className={`${bebas.className} text-4xl tracking-wide text-white`}>{skills.length}</p>
                  <p className="text-xs uppercase tracking-widest text-white/55 mt-1">Outils</p>
                </div>
              )}
            </motion.div>
          </div>

          {/* Featured reel */}
          {projects[0] && (
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease: "easeOut" }}>
              <VideoCard
                title={projects[0].title}
                description={projects[0].description}
                imageUrl={projects[0].imageUrl}
                link={projects[0].link}
                technologies={projects[0].technologies}
                idx={0}
              />
            </motion.div>
          )}
        </div>
      </section>

      {/* ── Works / Projects ── */}
      {sections.projects && projects.length > 1 && (
        <section id="works" className="relative z-10 border-t border-white/6 py-24">
          <div className="max-w-7xl mx-auto px-6">
            <motion.div {...fade()} className="flex items-center gap-4 mb-14">
              <div className="w-1 h-6 rounded-full shrink-0" style={{ backgroundColor: primary }} />
              <h2 className={`${bebas.className} text-4xl tracking-wide text-white`}>
                {sections.titles?.projects || "Works"}
              </h2>
              <div className="flex-1 h-px bg-white/6" />
              <span className="text-xs text-white/55 font-medium">{projects.length - 1} autres</span>
            </motion.div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {projects.slice(1).map((p, idx) => (
                <VideoCard
                  key={p.id}
                  title={p.title}
                  description={p.description}
                  imageUrl={p.imageUrl}
                  link={p.link}
                  technologies={p.technologies}
                  idx={idx + 1}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Skills / Tools ── */}
      {sections.skills && skills.length > 0 && (
        <section className="relative z-10 border-t border-white/6 py-24">
          <div className="max-w-7xl mx-auto px-6">
            <motion.div {...fade()} className="flex items-center gap-4 mb-14">
              <div className="w-1 h-6 rounded-full shrink-0" style={{ backgroundColor: primary }} />
              <h2 className={`${bebas.className} text-4xl tracking-wide text-white`}>
                {sections.titles?.skills || "Outils & Maîtrise"}
              </h2>
              <div className="flex-1 h-px bg-white/6" />
            </motion.div>
            <div className="flex flex-wrap gap-3">
              {skills.map((s, idx) => (
                <motion.div key={s.id} {...fade(idx * 0.04)}
                  className="group flex items-center gap-3 px-5 py-3 rounded-lg border border-white/8 bg-white/3 hover:border-white/16 hover:bg-white/6 transition-all duration-200">
                  <div className="w-1 h-4 rounded-full shrink-0" style={{ backgroundColor: primary }} />
                  <span className="font-medium text-white/70 group-hover:text-white transition-colors text-sm">{s.name}</span>
                  <span className="text-xs font-bold tabular-nums text-white/55">{s.level}%</span>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Services ── */}
      {sections.services && services.length > 0 && (
        <section id="services" className="relative z-10 border-t border-white/6 py-24">
          <div className="max-w-7xl mx-auto px-6">
            <motion.div {...fade()} className="flex items-center gap-4 mb-14">
              <div className="w-1 h-6 rounded-full shrink-0" style={{ backgroundColor: primary }} />
              <h2 className={`${bebas.className} text-4xl tracking-wide text-white`}>
                {sections.titles?.services || "Services"}
              </h2>
              <div className="flex-1 h-px bg-white/6" />
            </motion.div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {services.map((s, idx) => (
                <motion.div key={s.id} {...fade(idx * 0.07)}
                  className="p-7 rounded-lg border border-white/8 bg-white/3 hover:bg-white/5 hover:border-white/14 transition-all duration-300">
                  <div className="w-8 h-px mb-5" style={{ backgroundColor: primary }} />
                  <h3 className={`${bebas.className} text-2xl tracking-wide text-white mb-3`}>{s.title}</h3>
                  {s.description && <p className="text-white/55 text-sm leading-relaxed mb-5">{s.description}</p>}
                  {s.price && <p className={`${bebas.className} text-2xl tracking-wide`} style={{ color: primary }}>{s.price}</p>}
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
            <motion.div {...fade()} className="flex items-center gap-4 mb-14">
              <div className="w-1 h-6 rounded-full shrink-0" style={{ backgroundColor: primary }} />
              <h2 className={`${bebas.className} text-4xl tracking-wide text-white`}>
                {sections.titles?.experience || "Expérience"}
              </h2>
              <div className="flex-1 h-px bg-white/6" />
            </motion.div>
            <div>
              {experiences.map((e, idx) => (
                <motion.div key={e.id} {...fade(idx * 0.06)}
                  className="grid grid-cols-1 md:grid-cols-[180px_1fr] gap-2 md:gap-12 py-8 border-b border-white/6 last:border-0">
                  <p className="text-sm text-white/55 font-medium tabular-nums pt-1">
                    {e.startDate} — {e.endDate ?? "Présent"}
                  </p>
                  <div>
                    <h3 className={`${bebas.className} text-2xl tracking-wide text-white mb-1`}>{e.role}</h3>
                    <p className="font-medium text-sm mb-3" style={{ color: primary }}>{e.company}</p>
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
            <motion.div {...fade()} className="flex items-center gap-4 mb-14">
              <div className="w-1 h-6 rounded-full shrink-0" style={{ backgroundColor: primary }} />
              <h2 className={`${bebas.className} text-4xl tracking-wide text-white`}>
                {sections.titles?.education || "Formation"}
              </h2>
              <div className="flex-1 h-px bg-white/6" />
            </motion.div>
            <div>
              {education.map((e, idx) => (
                <motion.div key={e.id} {...fade(idx * 0.06)}
                  className="grid grid-cols-1 md:grid-cols-[180px_1fr] gap-2 md:gap-12 py-8 border-b border-white/6 last:border-0">
                  <p className="text-sm text-white/55 font-medium tabular-nums pt-1">
                    {e.startDate} — {e.endDate ?? "Présent"}
                  </p>
                  <div>
                    <h3 className={`${bebas.className} text-2xl tracking-wide text-white mb-1`}>{e.degree}</h3>
                    <p className="font-medium text-sm mb-1" style={{ color: primary }}>{e.school}</p>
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
        <section id="contact" className="relative z-10 border-t border-white/6 py-24">
          <div className="max-w-3xl mx-auto px-6">
            <motion.div {...fade()}>
              <h2 className={`${bebas.className} text-[60px] md:text-[75px] text-white leading-[0.9] tracking-wide mb-4`}>
                TRAVAILLONS<br />
                <span style={{ color: primary }}>ENSEMBLE</span>
              </h2>
              <p className="text-white/55 text-base mb-10 leading-relaxed max-w-md">
                Prêt à donner vie à votre vision ? Parlons de votre prochain projet.
              </p>
              <ContactForm portfolioId={portfolio.id} primaryColor={primary} theme="dark" />
            </motion.div>
          </div>
        </section>
      )}

      {/* ── Footer ── */}
      <footer className="relative z-10 border-t border-white/6 py-7">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <span className={`${bebas.className} text-white/55 tracking-wide`}>{user.name}</span>
          <span className="text-white/55 text-xs">© {new Date().getFullYear()} · Portflow</span>
        </div>
      </footer>
    </div>
  )
}
