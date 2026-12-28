import { SITE_HOST, WHATSAPP_URL } from "@/lib/site"
import type { Metadata } from "next"
import Link from "next/link"
import { Zap, ArrowLeft, LifeBuoy, MessageCircle, BookOpen, Rss, MessageSquare, Clock, CheckCircle2, ChevronRight } from "lucide-react"

export const metadata: Metadata = { title: "Support | Portflow" }

const FAQ = [
  { q: "Je n'arrive pas à me connecter à mon compte", a: "Vérifiez que vous utilisez la bonne adresse e-mail. Si vous avez oublié votre mot de passe, utilisez l'option 'Mot de passe oublié' sur la page de connexion." },
  { q: "Mon portfolio n'est pas visible publiquement", a: "Allez dans Dashboard → Paramètres et activez le bouton 'Publier mon portfolio'. Votre portfolio doit être publié pour être accessible à l'URL " + SITE_HOST + "/username." },
  { q: "Comment supprimer mon compte ?", a: "Dashboard → Paramètres → Zone de danger → Supprimer le compte. Attention : cette action est irréversible et supprime toutes vos données." },
  { q: "Mon image ne s'uploade pas", a: "Vérifiez que votre image fait moins de 4 MB et est au format JPG, PNG ou WEBP. Si le problème persiste, contactez-nous." },
  { q: "Je veux changer mon username", a: "Le username est actuellement fixé à la création. Contactez notre support pour une demande de changement." },
  { q: "Comment ajouter un domaine personnalisé ?", a: "Contactez-nous sur WhatsApp : nous vous guidons dans la configuration." },
]

const RESOURCES = [
  {
    icon: BookOpen,
    color: "text-indigo-400",
    bg: "bg-indigo-500/10",
    border: "border-indigo-500/20",
    title: "Documentation",
    desc: "Guides complets sur toutes les fonctionnalités de Portflow.",
    href: "/docs",
    cta: "Voir la doc",
  },
  {
    icon: Rss,
    color: "text-violet-400",
    bg: "bg-violet-500/10",
    border: "border-violet-500/20",
    title: "Blog",
    desc: "Conseils, tutoriels et bonnes pratiques pour votre portfolio.",
    href: "/blog",
    cta: "Lire le blog",
  },
]

export default function SupportPage() {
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
        <div className="mb-14 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold mb-6">
            <LifeBuoy className="w-3.5 h-3.5" />
            Support
          </div>
          <h1 className="text-4xl font-black text-white mb-4">Comment pouvons-nous<br />vous aider ?</h1>
          <p className="text-white/55 max-w-md mx-auto">Notre équipe est disponible pour répondre à toutes vos questions.</p>
        </div>

        {/* Status */}
        <div className="flex items-center justify-center gap-2 mb-14 p-4 bg-emerald-500/5 border border-emerald-500/15 rounded-2xl max-w-sm mx-auto">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span className="text-sm text-emerald-300 font-medium">Tous les systèmes sont opérationnels</span>
        </div>

        {/* Contact methods */}
        <div className="grid md:grid-cols-2 gap-5 mb-14">
          {/* WhatsApp */}
          <div className="p-6 bg-white/3 border border-white/8 rounded-2xl hover:bg-white/4 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center mb-5">
              <MessageCircle className="w-5 h-5 text-indigo-400" />
            </div>
            <h2 className="text-base font-bold text-white mb-1.5">WhatsApp</h2>
            <p className="text-sm text-white/55 mb-5 leading-relaxed">Pour toutes vos demandes, incidents ou questions techniques. Réponse sous 24h ouvrées.</p>
            <div className="flex items-center gap-3 p-3 bg-white/4 rounded-xl mb-4">
              <div className="flex items-center gap-1.5 text-xs text-white/55">
                <Clock className="w-3.5 h-3.5" />
                Délai de réponse : &lt; 24h ouvrées
              </div>
            </div>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold transition-all w-full justify-center">
              <MessageCircle className="w-4 h-4" />
              Nous écrire
            </a>
          </div>

          {/* Chat / Discord placeholder */}
          <div className="p-6 bg-white/3 border border-white/8 rounded-2xl">
            <div className="w-10 h-10 rounded-xl bg-violet-500/10 flex items-center justify-center mb-5">
              <MessageSquare className="w-5 h-5 text-violet-400" />
            </div>
            <h2 className="text-base font-bold text-white mb-1.5">Communauté</h2>
            <p className="text-sm text-white/55 mb-5 leading-relaxed">Rejoignez la communauté Portflow pour échanger des astuces, signaler des bugs et suivre les nouveautés.</p>
            <div className="flex items-center gap-3 p-3 bg-white/4 rounded-xl mb-4">
              <div className="flex items-center gap-1.5 text-xs text-white/55">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
                Bientôt disponible
              </div>
            </div>
            <button disabled
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-white/8 text-white/55 text-sm font-semibold w-full justify-center cursor-not-allowed">
              Discord — Bientôt
            </button>
          </div>
        </div>

        {/* Resources */}
        <section className="mb-14">
          <h2 className="text-lg font-bold text-white mb-5">Ressources utiles</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {RESOURCES.map((r) => (
              <Link key={r.title} href={r.href}
                className={`flex items-start gap-4 p-5 bg-white/3 border ${r.border} rounded-2xl hover:bg-white/4 transition-all group`}>
                <div className={`w-10 h-10 rounded-xl ${r.bg} flex items-center justify-center shrink-0`}>
                  <r.icon className={`w-5 h-5 ${r.color}`} />
                </div>
                <div className="flex-1">
                  <h3 className="text-sm font-bold text-white mb-1">{r.title}</h3>
                  <p className="text-sm text-white/55 leading-relaxed mb-3">{r.desc}</p>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-400 group-hover:gap-2 transition-all">
                    {r.cta} <ChevronRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section>
          <h2 className="text-lg font-bold text-white mb-5">Questions fréquentes</h2>
          <div className="space-y-3">
            {FAQ.map((item) => (
              <details key={item.q} className="group bg-white/3 border border-white/6 rounded-2xl overflow-hidden">
                <summary className="flex items-center justify-between p-5 cursor-pointer text-sm font-semibold text-white/70 hover:text-white transition-colors list-none">
                  <span>{item.q}</span>
                  <ChevronRight className="w-4 h-4 text-white/30 group-open:rotate-90 transition-transform shrink-0 ml-4" />
                </summary>
                <div className="px-5 pb-5">
                  <p className="text-sm text-white/55 leading-relaxed border-t border-white/5 pt-4">{item.a}</p>
                </div>
              </details>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-white/6 py-8 mt-16">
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
