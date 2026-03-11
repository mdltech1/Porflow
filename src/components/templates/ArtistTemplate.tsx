import type { PortfolioData } from "@/db/schema"
import Image from "next/image"
import { ExternalLink, Mail } from "lucide-react"

export function ArtistTemplate({ user, portfolio, projects, skills, experiences }: PortfolioData) {
  const primary = portfolio.themeColor
  const sections = portfolio.sectionsVisible as { projects: boolean; skills: boolean; experience: boolean; contact: boolean }

  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* Full-screen hero */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 grid grid-cols-3 grid-rows-3 opacity-10">
          {projects.slice(0, 9).map((p, i) => p.imageUrl ? (
            <div key={i} className="relative">
              <Image src={p.imageUrl} alt="" fill className="object-cover" />
            </div>
          ) : <div key={i} className="bg-gray-100" />)}
        </div>
        <div className="relative text-center z-10 px-6">
          {user.image && (
            <div className="w-32 h-32 rounded-full overflow-hidden mx-auto mb-6 border-4 border-white shadow-2xl relative">
              <Image src={user.image} alt={user.name ?? ""} fill className="object-cover" />
            </div>
          )}
          <h1 className="text-6xl font-bold tracking-tight text-gray-900">{user.name}</h1>
          {user.profession && (
            <p className="text-2xl mt-2 font-light" style={{ color: primary }}>{user.profession}</p>
          )}
          {user.bio && <p className="text-gray-600 mt-4 max-w-md mx-auto">{user.bio}</p>}
          <div className="w-16 h-1 mx-auto mt-8 rounded-full" style={{ backgroundColor: primary }} />
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-gray-400 rounded-full flex items-start justify-center pt-1">
            <div className="w-1 h-2 bg-gray-400 rounded-full" />
          </div>
        </div>
      </section>

      {/* Gallery */}
      {sections.projects && projects.length > 0 && (
        <section className="py-20">
          <h2 className="text-center text-3xl font-bold mb-12 tracking-tight">
            <span style={{ color: primary }}>–</span> Portfolio <span style={{ color: primary }}>–</span>
          </h2>
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 px-6 max-w-6xl mx-auto">
            {projects.map((p) => (
              <div key={p.id} className="break-inside-avoid mb-4 group relative overflow-hidden rounded-xl">
                {p.imageUrl ? (
                  <div className="relative">
                    <Image src={p.imageUrl} alt={p.title} width={600} height={400} className="w-full object-cover" />
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-3 p-4">
                      <h3 className="text-white font-bold text-lg text-center">{p.title}</h3>
                      {p.description && <p className="text-white/80 text-sm text-center">{p.description}</p>}
                      {p.link && (
                        <a href={p.link} target="_blank" rel="noopener noreferrer"
                          className="flex items-center gap-1 px-4 py-2 rounded-full text-sm font-medium text-white border border-white/50 hover:bg-white/20">
                          <ExternalLink className="w-4 h-4" /> Voir
                        </a>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="bg-gray-100 p-6 rounded-xl">
                    <h3 className="font-bold">{p.title}</h3>
                    {p.description && <p className="text-sm text-gray-600 mt-1">{p.description}</p>}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Skills */}
      {sections.skills && skills.length > 0 && (
        <section className="py-20 bg-gray-50">
          <div className="max-w-3xl mx-auto px-6 text-center">
            <h2 className="text-3xl font-bold mb-10">
              <span style={{ color: primary }}>–</span> Savoir-faire <span style={{ color: primary }}>–</span>
            </h2>
            <div className="flex flex-wrap gap-3 justify-center">
              {skills.map((s) => (
                <span key={s.id} className="px-6 py-2 rounded-full border-2 font-medium text-sm hover:text-white transition-colors"
                  style={{ borderColor: primary, color: primary }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.backgroundColor = primary }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.backgroundColor = "transparent" }}>
                  {s.name}
                </span>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Contact */}
      {sections.contact && user.email && (
        <section className="py-24 text-center px-6">
          <h2 className="text-4xl font-bold mb-4">Envie de collaborer ?</h2>
          <p className="text-gray-500 mb-8">Discutons de votre projet</p>
          <a href={`mailto:${user.email}`}
            className="inline-flex items-center gap-3 px-10 py-4 rounded-full text-white text-lg font-medium transition-opacity hover:opacity-90"
            style={{ backgroundColor: primary }}>
            <Mail className="w-5 h-5" />
            {user.email}
          </a>
        </section>
      )}

      <footer className="py-6 text-center text-sm text-gray-400 border-t">
        {user.name} · Créé avec <a href="/" className="hover:text-gray-600">Portflow</a>
      </footer>
    </div>
  )
}
