import type { PortfolioData } from "@/db/schema"
import Image from "next/image"
import { ExternalLink, Mail } from "lucide-react"

export function CreativeTemplate({ user, portfolio, projects, skills, experiences }: PortfolioData) {
  const primary = portfolio.themeColor
  const sections = portfolio.sectionsVisible as { projects: boolean; skills: boolean; experience: boolean; contact: boolean }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ background: `radial-gradient(circle at 30% 50%, ${primary}, transparent 60%)` }} />
        <div className="max-w-4xl mx-auto px-6 py-24 relative">
          <div className="flex flex-col md:flex-row items-center gap-10">
            {user.image && (
              <div className="w-40 h-40 rounded-3xl overflow-hidden shrink-0 shadow-2xl relative"
                style={{ boxShadow: `0 20px 60px ${primary}40` }}>
                <Image src={user.image} alt={user.name ?? ""} fill className="object-cover" />
              </div>
            )}
            <div>
              <span className="text-sm font-medium px-3 py-1 rounded-full mb-4 inline-block"
                style={{ backgroundColor: `${primary}20`, color: primary }}>
                {user.profession ?? "Creative Professional"}
              </span>
              <h1 className="text-5xl font-bold text-gray-900 mt-2 leading-tight">{user.name}</h1>
              {user.bio && <p className="text-gray-600 mt-4 max-w-md leading-relaxed text-lg">{user.bio}</p>}
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-6 pb-24 space-y-20">
        {/* Projects */}
        {sections.projects && projects.length > 0 && (
          <section>
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
              Mes <span style={{ color: primary }}>créations</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {projects.map((p, i) => (
                <div key={p.id} className={`group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all ${i === 0 ? "sm:col-span-2" : ""}`}>
                  {p.imageUrl && (
                    <div className={`relative overflow-hidden ${i === 0 ? "h-64" : "h-48"}`}>
                      <Image src={p.imageUrl} alt={p.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                    </div>
                  )}
                  <div className="p-5">
                    <div className="flex items-center justify-between">
                      <h3 className="font-bold text-gray-900 text-lg">{p.title}</h3>
                      {p.link && (
                        <a href={p.link} target="_blank" rel="noopener noreferrer"
                          className="w-8 h-8 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                          style={{ backgroundColor: primary }}>
                          <ExternalLink className="w-4 h-4 text-white" />
                        </a>
                      )}
                    </div>
                    {p.description && <p className="text-gray-500 text-sm mt-2">{p.description}</p>}
                    {p.technologies.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mt-3">
                        {p.technologies.map((t) => (
                          <span key={t} className="text-xs px-2 py-0.5 rounded-full font-medium"
                            style={{ backgroundColor: `${primary}15`, color: primary }}>{t}</span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Skills */}
        {sections.skills && skills.length > 0 && (
          <section>
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
              Mes <span style={{ color: primary }}>compétences</span>
            </h2>
            <div className="flex flex-wrap gap-3 justify-center">
              {skills.map((s) => (
                <div key={s.id} className="px-5 py-2.5 rounded-2xl bg-white shadow-sm font-medium text-gray-800 text-sm"
                  style={{ borderBottom: `3px solid ${primary}` }}>
                  {s.name}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Experience */}
        {sections.experience && experiences.length > 0 && (
          <section>
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
              Mon <span style={{ color: primary }}>parcours</span>
            </h2>
            <div className="relative pl-8 border-l-2" style={{ borderColor: primary }}>
              {experiences.map((e) => (
                <div key={e.id} className="mb-8 last:mb-0 relative">
                  <div className="absolute -left-10 w-4 h-4 rounded-full border-4 border-white"
                    style={{ backgroundColor: primary }} />
                  <div className="bg-white rounded-2xl p-5 shadow-sm">
                    <span className="text-sm font-medium" style={{ color: primary }}>
                      {e.startDate} — {e.endDate ?? "Présent"}
                    </span>
                    <h3 className="font-bold text-lg text-gray-900 mt-1">{e.role}</h3>
                    <p className="text-gray-500">{e.company}</p>
                    {e.description && <p className="text-gray-600 text-sm mt-2">{e.description}</p>}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Contact */}
        {sections.contact && user.email && (
          <section className="text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Travaillons <span style={{ color: primary }}>ensemble</span>
            </h2>
            <a href={`mailto:${user.email}`}
              className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl text-white font-medium text-lg transition-opacity hover:opacity-90"
              style={{ backgroundColor: primary }}>
              <Mail className="w-5 h-5" />
              {user.email}
            </a>
          </section>
        )}
      </div>

      <footer className="py-6 text-center text-sm text-gray-400">
        Créé avec <a href="/" className="hover:text-gray-600">Portflow</a>
      </footer>
    </div>
  )
}
