import type { PortfolioData } from "@/db/schema"
import Image from "next/image"
import { ExternalLink, Terminal, Code2, Briefcase, Mail, User } from "lucide-react"

export function DeveloperTemplate({ user, portfolio, projects, skills, experiences }: PortfolioData) {
  const primary = portfolio.themeColor
  const sections = portfolio.sectionsVisible as { projects: boolean; skills: boolean; experience: boolean; contact: boolean }

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 font-mono">
      {/* Terminal header */}
      <div className="bg-gray-900 border-b border-gray-800">
        <div className="max-w-4xl mx-auto px-6 py-3 flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500" />
          <div className="w-3 h-3 rounded-full bg-yellow-500" />
          <div className="w-3 h-3 rounded-full bg-green-500" />
          <span className="ml-4 text-xs text-gray-500">portfolio.sh — {user.name ?? "dev"}</span>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-12 space-y-12">
        {/* Hero */}
        <section>
          <p style={{ color: primary }} className="text-sm mb-2">$ whoami</p>
          <div className="flex items-center gap-6">
            {user.image && (
              <div className="w-16 h-16 rounded border-2 overflow-hidden shrink-0 relative" style={{ borderColor: primary }}>
                <Image src={user.image} alt={user.name ?? ""} fill className="object-cover" />
              </div>
            )}
            <div>
              <h1 className="text-3xl font-bold">{user.name}</h1>
              {user.profession && <p style={{ color: primary }}>{user.profession}</p>}
            </div>
          </div>
          {user.bio && (
            <div className="mt-4 bg-gray-900 rounded p-4 border border-gray-800">
              <p className="text-gray-400 text-sm leading-relaxed">{user.bio}</p>
            </div>
          )}
        </section>

        {/* Projects */}
        {sections.projects && projects.length > 0 && (
          <section>
            <p style={{ color: primary }} className="text-sm mb-4">$ ls projects/</p>
            <div className="grid gap-4 sm:grid-cols-2">
              {projects.map((p) => (
                <div key={p.id} className="bg-gray-900 rounded border border-gray-800 p-4 hover:border-gray-600 transition-colors group">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <Code2 className="w-4 h-4 shrink-0" style={{ color: primary }} />
                      <h3 className="font-bold">{p.title}</h3>
                    </div>
                    {p.link && (
                      <a href={p.link} target="_blank" rel="noopener noreferrer" className="opacity-0 group-hover:opacity-100">
                        <ExternalLink className="w-4 h-4 text-gray-500" />
                      </a>
                    )}
                  </div>
                  {p.description && <p className="text-gray-400 text-xs mb-3 leading-relaxed">{p.description}</p>}
                  {p.technologies.length > 0 && (
                    <div className="flex flex-wrap gap-1">
                      {p.technologies.map((t) => (
                        <span key={t} className="text-xs px-2 py-0.5 rounded" style={{ backgroundColor: `${primary}20`, color: primary }}>{t}</span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Skills */}
        {sections.skills && skills.length > 0 && (
          <section>
            <p style={{ color: primary }} className="text-sm mb-4">$ cat skills.json</p>
            <div className="bg-gray-900 rounded border border-gray-800 p-4">
              <p className="text-gray-500 text-xs mb-3">{"{"}</p>
              {skills.map((s, i) => (
                <div key={s.id} className="flex items-center gap-3 py-1 pl-4">
                  <span className="text-blue-400 text-xs">"{s.name}"</span>
                  <span className="text-gray-600 text-xs">:</span>
                  <div className="flex-1 bg-gray-800 rounded-full h-1.5">
                    <div className="h-full rounded-full" style={{ width: `${s.level}%`, backgroundColor: primary }} />
                  </div>
                  <span className="text-xs text-gray-500">{s.level}</span>
                  {i < skills.length - 1 && <span className="text-gray-600 text-xs">,</span>}
                </div>
              ))}
              <p className="text-gray-500 text-xs mt-3">{"}"}</p>
            </div>
          </section>
        )}

        {/* Experience */}
        {sections.experience && experiences.length > 0 && (
          <section>
            <p style={{ color: primary }} className="text-sm mb-4">$ git log --work</p>
            <div className="space-y-3">
              {experiences.map((e) => (
                <div key={e.id} className="bg-gray-900 rounded border border-gray-800 p-4">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-yellow-500 text-xs">commit</span>
                    <span className="text-gray-500 text-xs font-mono">{e.startDate}</span>
                  </div>
                  <p className="font-bold">{e.role} @ {e.company}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{e.startDate} — {e.endDate ?? "Présent"}</p>
                  {e.description && <p className="text-gray-400 text-sm mt-2">{e.description}</p>}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Contact */}
        {sections.contact && user.email && (
          <section>
            <p style={{ color: primary }} className="text-sm mb-4">$ contact --email</p>
            <a href={`mailto:${user.email}`} className="text-gray-300 hover:text-white flex items-center gap-2">
              <Mail className="w-4 h-4" />
              {user.email}
            </a>
          </section>
        )}
      </div>

      <footer className="border-t border-gray-800 py-4 text-center text-xs text-gray-600">
        Built with <a href="/" className="hover:text-gray-400">Portflow</a>
      </footer>
    </div>
  )
}
