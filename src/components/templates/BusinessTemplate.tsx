import type { PortfolioData } from "@/db/schema"
import Image from "next/image"
import { ExternalLink, Mail, Briefcase, Award } from "lucide-react"

export function BusinessTemplate({ user, portfolio, projects, skills, experiences }: PortfolioData) {
  const primary = portfolio.themeColor
  const sections = portfolio.sectionsVisible as { projects: boolean; skills: boolean; experience: boolean; contact: boolean }

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      {/* Nav */}
      <nav className="bg-white border-b shadow-sm sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <span className="font-bold text-xl" style={{ color: primary }}>{user.name}</span>
          <div className="hidden sm:flex items-center gap-6 text-sm font-medium text-gray-600">
            {sections.projects && <a href="#projects" className="hover:text-gray-900">Projets</a>}
            {sections.skills && <a href="#skills" className="hover:text-gray-900">Compétences</a>}
            {sections.experience && <a href="#experience" className="hover:text-gray-900">Expérience</a>}
            {sections.contact && user.email && (
              <a href={`mailto:${user.email}`}
                className="px-4 py-2 rounded text-white text-sm"
                style={{ backgroundColor: primary }}>
                Contact
              </a>
            )}
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="bg-white border-b">
        <div className="max-w-5xl mx-auto px-6 py-20 flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1">
            <p className="text-sm font-semibold uppercase tracking-wider mb-3" style={{ color: primary }}>
              {user.profession ?? "Professionnel"}
            </p>
            <h1 className="text-5xl font-bold text-gray-900 leading-tight">{user.name}</h1>
            {user.bio && <p className="text-gray-600 mt-4 text-lg leading-relaxed max-w-lg">{user.bio}</p>}
            {user.email && (
              <a href={`mailto:${user.email}`}
                className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded text-white font-medium"
                style={{ backgroundColor: primary }}>
                <Mail className="w-4 h-4" />
                Prendre contact
              </a>
            )}
          </div>
          {user.image && (
            <div className="w-48 h-48 rounded-full overflow-hidden shadow-xl border-4 relative"
              style={{ borderColor: primary }}>
              <Image src={user.image} alt={user.name ?? ""} fill className="object-cover" />
            </div>
          )}
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-6 py-16 space-y-16">
        {/* Projects */}
        {sections.projects && projects.length > 0 && (
          <section id="projects">
            <div className="flex items-center gap-3 mb-8">
              <Briefcase className="w-5 h-5" style={{ color: primary }} />
              <h2 className="text-2xl font-bold">Projets & Réalisations</h2>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              {projects.map((p) => (
                <div key={p.id} className="bg-white rounded-lg border shadow-sm hover:shadow-md transition-shadow overflow-hidden group">
                  {p.imageUrl && (
                    <div className="h-44 relative overflow-hidden">
                      <Image src={p.imageUrl} alt={p.title} fill className="object-cover group-hover:scale-105 transition-transform" />
                    </div>
                  )}
                  <div className="p-5">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-bold text-gray-900">{p.title}</h3>
                      {p.link && (
                        <a href={p.link} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-gray-700">
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                    {p.description && <p className="text-gray-600 text-sm">{p.description}</p>}
                    {p.technologies.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mt-3">
                        {p.technologies.map((t) => (
                          <span key={t} className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded">{t}</span>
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
          <section id="skills">
            <div className="flex items-center gap-3 mb-8">
              <Award className="w-5 h-5" style={{ color: primary }} />
              <h2 className="text-2xl font-bold">Compétences</h2>
            </div>
            <div className="bg-white rounded-lg border shadow-sm p-6 grid md:grid-cols-2 gap-6">
              {skills.map((s) => (
                <div key={s.id}>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="font-semibold text-gray-800">{s.name}</span>
                    <span className="text-gray-400 font-medium">{s.level}%</span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full">
                    <div className="h-full rounded-full transition-all"
                      style={{ width: `${s.level}%`, backgroundColor: primary }} />
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Experience */}
        {sections.experience && experiences.length > 0 && (
          <section id="experience">
            <div className="flex items-center gap-3 mb-8">
              <Briefcase className="w-5 h-5" style={{ color: primary }} />
              <h2 className="text-2xl font-bold">Expérience professionnelle</h2>
            </div>
            <div className="space-y-4">
              {experiences.map((e) => (
                <div key={e.id} className="bg-white rounded-lg border shadow-sm p-5 flex gap-4">
                  <div className="w-1 rounded-full shrink-0" style={{ backgroundColor: primary }} />
                  <div>
                    <h3 className="font-bold text-gray-900">{e.role}</h3>
                    <p className="text-gray-600 font-medium">{e.company}</p>
                    <p className="text-sm text-gray-400 mt-0.5">{e.startDate} — {e.endDate ?? "Présent"}</p>
                    {e.description && <p className="text-gray-600 text-sm mt-2">{e.description}</p>}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>

      <footer className="bg-white border-t py-8 text-center text-sm text-gray-400">
        <p>{user.name} © {new Date().getFullYear()} · Créé avec <a href="/" className="hover:text-gray-600">Portflow</a></p>
      </footer>
    </div>
  )
}
