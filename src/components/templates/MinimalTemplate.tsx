import type { PortfolioData } from "@/db/schema"
import Image from "next/image"
import { ExternalLink, Mail, Github, Linkedin, Twitter } from "lucide-react"

export function MinimalTemplate({ user, portfolio, projects, skills, experiences }: PortfolioData) {
  const primary = portfolio.themeColor
  const sections = portfolio.sectionsVisible as { projects: boolean; skills: boolean; experience: boolean; contact: boolean }

  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
          {user.image && (
            <div className="w-20 h-20 rounded-full overflow-hidden shrink-0 relative">
              <Image src={user.image} alt={user.name ?? ""} fill className="object-cover" />
            </div>
          )}
          <div>
            <h1 className="text-4xl font-bold tracking-tight">{user.name}</h1>
            {user.profession && (
              <p className="text-lg mt-1" style={{ color: primary }}>{user.profession}</p>
            )}
            {user.bio && <p className="text-gray-600 mt-3 max-w-lg leading-relaxed">{user.bio}</p>}
          </div>
        </div>
      </section>

      <div className="max-w-3xl mx-auto px-6 space-y-16 pb-24">
        {/* Projects */}
        {sections.projects && projects.length > 0 && (
          <section>
            <h2 className="text-xl font-semibold mb-6 pb-2 border-b" style={{ borderColor: primary }}>
              Projets
            </h2>
            <div className="space-y-6">
              {projects.map((p) => (
                <div key={p.id} className="group">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold text-lg">{p.title}</h3>
                        {p.link && (
                          <a href={p.link} target="_blank" rel="noopener noreferrer"
                            className="opacity-0 group-hover:opacity-100 transition-opacity">
                            <ExternalLink className="w-4 h-4 text-gray-400" />
                          </a>
                        )}
                      </div>
                      {p.description && <p className="text-gray-600 mt-1 text-sm">{p.description}</p>}
                      {p.technologies.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 mt-2">
                          {p.technologies.map((t) => (
                            <span key={t} className="text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-600">{t}</span>
                          ))}
                        </div>
                      )}
                    </div>
                    {p.imageUrl && (
                      <div className="w-24 h-16 rounded-lg overflow-hidden shrink-0 relative">
                        <Image src={p.imageUrl} alt={p.title} fill className="object-cover" />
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
            <h2 className="text-xl font-semibold mb-6 pb-2 border-b" style={{ borderColor: primary }}>
              Compétences
            </h2>
            <div className="grid grid-cols-2 gap-4">
              {skills.map((s) => (
                <div key={s.id}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="font-medium">{s.name}</span>
                    <span className="text-gray-400">{s.level}%</span>
                  </div>
                  <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all"
                      style={{ width: `${s.level}%`, backgroundColor: primary }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Experience */}
        {sections.experience && experiences.length > 0 && (
          <section>
            <h2 className="text-xl font-semibold mb-6 pb-2 border-b" style={{ borderColor: primary }}>
              Expérience
            </h2>
            <div className="space-y-6">
              {experiences.map((e) => (
                <div key={e.id} className="flex gap-4">
                  <div className="w-2 h-2 rounded-full mt-2 shrink-0" style={{ backgroundColor: primary }} />
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-semibold">{e.role}</h3>
                      <span className="text-gray-400">·</span>
                      <span className="text-gray-600">{e.company}</span>
                    </div>
                    <p className="text-sm text-gray-400 mt-0.5">
                      {e.startDate} — {e.endDate ?? "Présent"}
                    </p>
                    {e.description && <p className="text-gray-600 text-sm mt-1">{e.description}</p>}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Contact */}
        {sections.contact && (
          <section>
            <h2 className="text-xl font-semibold mb-4 pb-2 border-b" style={{ borderColor: primary }}>
              Contact
            </h2>
            {user.email && (
              <a href={`mailto:${user.email}`} className="flex items-center gap-2 text-gray-600 hover:text-gray-900">
                <Mail className="w-4 h-4" />
                {user.email}
              </a>
            )}
          </section>
        )}
      </div>

      {/* Footer */}
      <footer className="border-t py-6 text-center text-xs text-gray-400">
        Créé avec <a href="/" className="hover:text-gray-600">Portflow</a>
      </footer>
    </div>
  )
}
