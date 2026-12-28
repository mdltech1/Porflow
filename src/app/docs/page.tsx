import { SITE_HOST } from "@/lib/site"
import type { Metadata } from "next"
import Link from "next/link"
import { Zap, ArrowLeft, BookOpen, Rocket, Palette, BarChart3, Settings, ChevronRight, Terminal, Upload, Globe } from "lucide-react"

export const metadata: Metadata = { title: "Documentation | Portflow" }

const SECTIONS = [
  {
    icon: Rocket,
    color: "text-indigo-400",
    bg: "bg-indigo-500/10",
    title: "Démarrage rapide",
    desc: "Créez votre premier portfolio en 5 minutes.",
    steps: [
      { step: "1", label: "Créez un compte", detail: "Inscrivez-vous gratuitement sur Portflow. Aucune carte bancaire requise." },
      { step: "2", label: "Complétez votre profil", detail: "Ajoutez votre nom, profession, bio et photo depuis le dashboard → Profil." },
      { step: "3", label: "Ajoutez vos projets", detail: "Dashboard → Projets → Ajouter un projet. Titre, description, image, lien et technologies." },
      { step: "4", label: "Choisissez un design", detail: "Dashboard → Design. 5 templates, couleurs personnalisables, options de mise en page." },
      { step: "5", label: "Publiez !", detail: "Dashboard → Paramètres → activez \"Publier mon portfolio\". Votre URL : " + SITE_HOST + "/username" },
    ],
  },
]

const FEATURES = [
  {
    icon: BookOpen,
    color: "text-violet-400",
    bg: "bg-violet-500/10",
    title: "Gestion du profil",
    desc: "Nom, profession, bio (500 caractères max), photo de profil uploadée directement depuis votre dashboard.",
  },
  {
    icon: Terminal,
    color: "text-emerald-400",
    bg: "bg-emerald-500/10",
    title: "Projets",
    desc: "Ajoutez jusqu'à autant de projets que vous voulez. Chaque projet peut avoir une image, un lien, une description et des technologies.",
  },
  {
    icon: Palette,
    color: "text-pink-400",
    bg: "bg-pink-500/10",
    title: "Design & Templates",
    desc: "12 templates : Minimal, Créatif, Business, Développeur, Artiste, Consultant, etc. Couleur principale, police, taille de texte, alignement, espacement, bordures.",
  },
  {
    icon: Upload,
    color: "text-blue-400",
    bg: "bg-blue-500/10",
    title: "Upload d'images",
    desc: "Uploadez vos images directement (photo de profil, images de projets). Hébergées de façon sécurisée, optimisées automatiquement.",
  },
  {
    icon: BarChart3,
    color: "text-amber-400",
    bg: "bg-amber-500/10",
    title: "Analytics",
    desc: "Suivez le nombre de visites de votre portfolio, la répartition par pays des visiteurs, et l'évolution dans le temps.",
  },
  {
    icon: Globe,
    color: "text-teal-400",
    bg: "bg-teal-500/10",
    title: "Publication",
    desc: "Un clic pour publier ou dépublier. URL permanente sous " + SITE_HOST + "/username.",
  },
  {
    icon: Settings,
    color: "text-orange-400",
    bg: "bg-orange-500/10",
    title: "Compétences & Expériences",
    desc: "Gérez vos compétences avec un niveau (0–100%) et vos expériences professionnelles avec dates, poste et description.",
  },
]

const FAQ = [
  { q: "Puis-je changer de template après avoir publié ?", a: "Oui, à tout moment depuis Dashboard → Design. Votre contenu est conservé, seul le design change." },
  { q: "Comment obtenir mon URL personnalisée ?", a: "Votre URL est " + SITE_HOST + "/[username]. Vous choisissez votre username lors de l'inscription (onboarding)." },
  { q: "Mes images sont-elles sécurisées ?", a: "Oui. Vos images sont hébergées via UploadThing, un service sécurisé avec CDN mondial." },
  { q: "Puis-je supprimer mon compte ?", a: "Oui, depuis Dashboard → Paramètres → Zone de danger. Toutes vos données sont supprimées sous 30 jours." },
  { q: "Comment ajouter un domaine personnalisé ?", a: "Contactez-nous sur WhatsApp depuis la page Support : nous vous guidons dans la configuration." },
]

export default function DocsPage() {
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
          <Link href="/" className="inline-flex items-center gap-1.5 text-sm text-white/40 hover:text-white/80 transition-colors">
            <ArrowLeft className="w-3.5 h-3.5" />
            Retour
          </Link>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-6 py-16">
        {/* Header */}
        <div className="mb-16 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold mb-6">
            <BookOpen className="w-3.5 h-3.5" />
            Documentation
          </div>
          <h1 className="text-4xl font-black text-white mb-4">Tout ce qu&apos;il faut savoir<br />pour créer votre portfolio</h1>
          <p className="text-white/40 max-w-lg mx-auto">Guides, fonctionnalités, FAQ — tout est ici pour vous aider à tirer le meilleur de Portflow.</p>
        </div>

        {/* Quick start */}
        <section className="mb-16">
          <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-3">
            <span className="w-7 h-7 rounded-lg bg-indigo-500/10 flex items-center justify-center shrink-0">
              <Rocket className="w-3.5 h-3.5 text-indigo-400" />
            </span>
            Démarrage rapide
          </h2>
          <div className="space-y-3">
            {SECTIONS[0].steps.map((s) => (
              <div key={s.step} className="flex gap-4 p-5 bg-white/3 border border-white/6 rounded-2xl hover:bg-white/4 transition-colors">
                <div className="w-8 h-8 rounded-xl bg-indigo-600 flex items-center justify-center text-white text-sm font-black shrink-0">
                  {s.step}
                </div>
                <div>
                  <p className="text-sm font-semibold text-white/80 mb-0.5">{s.label}</p>
                  <p className="text-sm text-white/40 leading-relaxed">{s.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Features */}
        <section className="mb-16">
          <h2 className="text-xl font-bold text-white mb-6">Fonctionnalités</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {FEATURES.map((f) => (
              <div key={f.title} className="p-5 bg-white/3 border border-white/6 rounded-2xl hover:bg-white/4 transition-colors">
                <div className={`w-9 h-9 rounded-xl ${f.bg} flex items-center justify-center mb-4`}>
                  <f.icon className={`w-4 h-4 ${f.color}`} />
                </div>
                <h3 className="text-sm font-bold text-white mb-1.5">{f.title}</h3>
                <p className="text-sm text-white/40 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className="mb-16">
          <h2 className="text-xl font-bold text-white mb-6">Questions fréquentes</h2>
          <div className="space-y-3">
            {FAQ.map((item) => (
              <div key={item.q} className="p-5 bg-white/3 border border-white/6 rounded-2xl">
                <div className="flex items-start gap-3">
                  <ChevronRight className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold text-white/80 mb-1.5">{item.q}</p>
                    <p className="text-sm text-white/40 leading-relaxed">{item.a}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <div className="text-center p-10 bg-indigo-600/8 border border-indigo-500/20 rounded-2xl">
          <p className="text-white/60 text-sm mb-3">Une question sans réponse ici ?</p>
          <Link href="/support" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold transition-all">
            Contacter le support
          </Link>
        </div>
      </main>

      <footer className="border-t border-white/6 py-8 mt-8">
        <div className="max-w-5xl mx-auto px-6 flex flex-wrap items-center justify-between gap-4">
          <p className="text-xs text-white/20">© {new Date().getFullYear()} Portflow</p>
          <div className="flex gap-6">
            {[
              { label: "Confidentialité", href: "/confidentialite" },
              { label: "CGU", href: "/cgu" },
              { label: "Mentions légales", href: "/mentions-legales" },
            ].map(l => (
              <Link key={l.label} href={l.href} className="text-xs text-white/25 hover:text-white/60 transition-colors">{l.label}</Link>
            ))}
          </div>
        </div>
      </footer>
    </div>
  )
}
