import type { Metadata } from "next"
import Link from "next/link"
import { Zap, ArrowLeft, Rss, Clock, ArrowRight } from "lucide-react"

export const metadata: Metadata = { title: "Blog | Portflow" }

const POSTS = [
  {
    slug: "creer-portfolio-sans-code",
    tag: "Guide",
    tagColor: "bg-indigo-500/15 text-indigo-300",
    date: "10 mars 2026",
    readTime: "5 min",
    title: "Comment créer un portfolio professionnel sans une ligne de code",
    excerpt: "En 2026, avoir un portfolio en ligne est indispensable. Découvrez comment Portflow vous permet de créer un site qui impressionne les recruteurs en moins de 10 minutes.",
    author: { name: "Équipe Portflow", avatar: "P" },
  },
  {
    slug: "choisir-template-portfolio",
    tag: "Design",
    tagColor: "bg-violet-500/15 text-violet-300",
    date: "5 mars 2026",
    readTime: "4 min",
    title: "Quel template choisir pour votre portfolio ? Guide complet 2026",
    excerpt: "Minimal, Business, Développeur, Créatif ou Artiste — chaque template a ses forces. Voici comment choisir celui qui correspond à votre profil et à votre secteur.",
    author: { name: "Équipe Portflow", avatar: "P" },
  },
  {
    slug: "portfolio-recruteurs-astuces",
    tag: "Conseils",
    tagColor: "bg-emerald-500/15 text-emerald-300",
    date: "28 févr. 2026",
    readTime: "6 min",
    title: "7 astuces pour que votre portfolio convainque les recruteurs dès la première seconde",
    excerpt: "Un recruteur passe en moyenne 7 secondes sur un portfolio. Voici comment capter son attention immédiatement et le convaincre de vous contacter.",
    author: { name: "Équipe Portflow", avatar: "P" },
  },
  {
    slug: "portfolio-freelance",
    tag: "Freelance",
    tagColor: "bg-amber-500/15 text-amber-300",
    date: "20 févr. 2026",
    readTime: "7 min",
    title: "Pourquoi chaque freelance a besoin d'un portfolio en ligne en 2026",
    excerpt: "Le bouche-à-oreille ne suffit plus. Découvrez comment un portfolio bien conçu peut multiplier par 3 vos demandes de missions en quelques semaines.",
    author: { name: "Équipe Portflow", avatar: "P" },
  },
  {
    slug: "analytics-portfolio",
    tag: "Fonctionnalité",
    tagColor: "bg-blue-500/15 text-blue-300",
    date: "12 févr. 2026",
    readTime: "3 min",
    title: "Nouveau : Analytics avancés pour suivre les visites de votre portfolio",
    excerpt: "Portflow lance ses analytics intégrés. Visualisez vos visites quotidiennes, les pays de vos visiteurs, et identifiez vos projets les plus consultés.",
    author: { name: "Équipe Portflow", avatar: "P" },
  },
  {
    slug: "description-projets-parfaite",
    tag: "Conseils",
    tagColor: "bg-emerald-500/15 text-emerald-300",
    date: "3 févr. 2026",
    readTime: "5 min",
    title: "Comment écrire des descriptions de projets qui vendent vos compétences",
    excerpt: "La description d'un projet est souvent négligée. Pourtant c'est elle qui transforme un visiteur en client ou recruteur intéressé. Voici la formule qui fonctionne.",
    author: { name: "Équipe Portflow", avatar: "P" },
  },
]

export default function BlogPage() {
  const [featured, ...rest] = POSTS

  return (
    <div className="min-h-screen bg-[#0A0A0F]">
      {/* Nav */}
      <nav className="sticky top-0 z-20 border-b border-white/6 bg-[#0A0A0F]/90 backdrop-blur">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-indigo-600 flex items-center justify-center shadow-[0_0_12px_rgba(99,102,241,0.4)]">
              <Zap className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="font-bold text-white text-sm">Portflow</span>
          </Link>
          <Link href="/" className="inline-flex items-center gap-1.5 text-sm text-white/55 hover:text-white/80 transition-colors">
            <ArrowLeft className="w-3.5 h-3.5" />
            Retour
          </Link>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-6 py-16">
        {/* Header */}
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold mb-6">
            <Rss className="w-3.5 h-3.5" />
            Blog
          </div>
          <h1 className="text-4xl font-black text-white mb-3">Conseils, guides & actualités</h1>
          <p className="text-white/55">Tout ce que vous devez savoir pour créer un portfolio qui se démarque.</p>
        </div>

        {/* Featured post */}
        <div className="mb-10 p-7 bg-white/3 border border-white/8 rounded-2xl hover:bg-white/4 hover:border-white/12 transition-all group cursor-pointer">
          <div className="flex flex-wrap items-center gap-3 mb-5">
            <span className={`text-[10px] font-bold px-2.5 py-1 rounded-lg ${featured.tagColor}`}>{featured.tag}</span>
            <span className="text-xs text-white/55">Article vedette</span>
          </div>
          <h2 className="text-2xl font-black text-white mb-3 group-hover:text-indigo-300 transition-colors">{featured.title}</h2>
          <p className="text-white/55 leading-relaxed mb-5">{featured.excerpt}</p>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-7 h-7 rounded-full bg-indigo-600 flex items-center justify-center text-white text-xs font-bold">{featured.author.avatar}</div>
              <span className="text-sm text-white/55">{featured.author.name}</span>
              <span className="text-white/55">·</span>
              <span className="text-xs text-white/55">{featured.date}</span>
              <div className="flex items-center gap-1 text-xs text-white/55">
                <Clock className="w-3 h-3" />
                {featured.readTime}
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-400 group-hover:gap-2.5 transition-all">
              Lire <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </div>
        </div>

        {/* Post grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {rest.map((post) => (
            <div key={post.slug} className="group flex flex-col p-5 bg-white/3 border border-white/6 rounded-2xl hover:bg-white/4 hover:border-white/10 transition-all cursor-pointer">
              <div className="mb-4">
                <span className={`text-[10px] font-bold px-2.5 py-1 rounded-lg ${post.tagColor}`}>{post.tag}</span>
              </div>
              <h3 className="text-sm font-bold text-white/80 mb-2 leading-snug group-hover:text-white transition-colors flex-1">{post.title}</h3>
              <p className="text-xs text-white/55 leading-relaxed mb-4 line-clamp-3">{post.excerpt}</p>
              <div className="flex items-center gap-2 mt-auto pt-4 border-t border-white/5">
                <div className="w-5 h-5 rounded-full bg-indigo-600 flex items-center justify-center text-white text-[8px] font-bold">{post.author.avatar}</div>
                <span className="text-xs text-white/55">{post.date}</span>
                <div className="ml-auto flex items-center gap-1 text-xs text-white/55">
                  <Clock className="w-3 h-3" />
                  {post.readTime}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Newsletter CTA */}
        <div className="mt-14 p-8 bg-indigo-600/8 border border-indigo-500/20 rounded-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-indigo-400 mb-3">Newsletter</p>
          <h3 className="text-xl font-black text-white mb-2">Restez informé des nouveautés</h3>
          <p className="text-white/55 text-sm mb-6">Conseils, nouvelles fonctionnalités et guides — directement dans votre boîte mail.</p>
          <div className="flex gap-3 max-w-sm mx-auto">
            <input
              type="email"
              placeholder="votre@email.com"
              className="flex-1 bg-white/5 border border-white/8 rounded-xl px-4 py-2.5 text-sm text-white placeholder:text-white/50 focus:outline-none focus:border-indigo-500/50 transition-colors"
            />
            <button className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold transition-all shrink-0">
              S&apos;abonner
            </button>
          </div>
        </div>
      </main>

      <footer className="border-t border-white/6 py-8 mt-8">
        <div className="max-w-5xl mx-auto px-6 flex flex-wrap items-center justify-between gap-4">
          <p className="text-xs text-white/55">© {new Date().getFullYear()} Portflow</p>
          <div className="flex gap-6">
            {[
              { label: "Confidentialité", href: "/confidentialite" },
              { label: "CGU", href: "/cgu" },
              { label: "Mentions légales", href: "/mentions-legales" },
            ].map(l => (
              <Link key={l.label} href={l.href} className="text-xs text-white/55 hover:text-white/80 transition-colors">{l.label}</Link>
            ))}
          </div>
        </div>
      </footer>
    </div>
  )
}
