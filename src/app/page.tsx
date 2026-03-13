import Link from "next/link"
import { Hero } from "@/components/landing/Hero"
import { HowItWorks } from "@/components/landing/HowItWorks"
import { TemplatesSection } from "@/components/landing/TemplatesSection"
import { Pricing } from "@/components/landing/Pricing"
import { Zap, ArrowRight, LayoutDashboard } from "lucide-react"
import { auth } from "@/auth"

export default async function LandingPage() {
  const session = await auth()
  return (
    <div className="min-h-screen bg-[#0A0A0F]">
      {/* Nav */}
      <nav className="sticky top-0 z-50 border-b border-white/8 bg-[#0A0A0F]/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center shadow-[0_0_15px_rgba(99,102,241,0.5)] group-hover:shadow-[0_0_20px_rgba(99,102,241,0.7)] transition-all">
              <Zap className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-white text-lg tracking-tight">Portflow</span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <Link href="#templates" className="text-sm text-white/50 hover:text-white transition-colors">Templates</Link>
            <Link href="#how-it-works" className="text-sm text-white/50 hover:text-white transition-colors">Fonctionnalités</Link>
            <Link href="#pricing" className="text-sm text-white/50 hover:text-white transition-colors">Tarifs</Link>
          </div>

          <div className="flex items-center gap-3">
            {session?.user ? (
              <Link href="/dashboard"
                className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-gray-900 hover:bg-white/90 font-semibold text-sm transition-all"
              >
                <LayoutDashboard className="w-3.5 h-3.5" />
                Dashboard
              </Link>
            ) : (
              <>
                <Link href="/login" className="text-sm text-white/50 hover:text-white transition-colors px-4 py-2">
                  Se connecter
                </Link>
                <Link href="/signup"
                  className="group inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-white text-gray-900 hover:bg-white/90 font-semibold text-sm transition-all"
                >
                  Commencer
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </Link>
              </>
            )}
          </div>
        </div>
      </nav>

      <Hero />
      <HowItWorks />
      <TemplatesSection />
      <Pricing />

      {/* Footer */}
      <footer className="bg-[#060608] border-t border-white/6">

        {/* ── CTA band ── */}
        <div className="relative overflow-hidden border-b border-white/6">
          {/* Background glow */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-150 h-50 rounded-full blur-3xl opacity-20"
              style={{ background: "radial-gradient(ellipse, #6366f1, transparent)" }} />
          </div>
          {/* Grid pattern */}
          <div className="absolute inset-0 pointer-events-none opacity-30"
            style={{
              backgroundImage: "linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)",
              backgroundSize: "40px 40px",
            }} />

          <div className="relative max-w-6xl mx-auto px-6 py-20 text-center">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-indigo-400 mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse" />
              Gratuit pour toujours
            </span>
            <h3 className="text-4xl md:text-5xl font-black text-white mb-4 tracking-tight">
              Votre portfolio en<br />
              <span className="text-transparent bg-clip-text bg-linear-to-r from-indigo-400 via-violet-400 to-purple-400">
                5 minutes chrono
              </span>
            </h3>
            <p className="text-white/40 mb-8 max-w-md mx-auto">
              Rejoignez 2 400+ professionnels qui ont déjà créé leur portfolio avec Portflow. Sans carte, sans engagement.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/signup"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm transition-all shadow-[0_0_30px_rgba(99,102,241,0.4)] hover:shadow-[0_0_50px_rgba(99,102,241,0.6)]">
                Créer mon portfolio — c&apos;est gratuit
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="#templates"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl border border-white/10 text-white/60 hover:text-white hover:border-white/20 hover:bg-white/5 font-medium text-sm transition-all">
                Voir les templates
              </Link>
            </div>
          </div>
        </div>

        {/* ── Main ── */}
        <div className="max-w-6xl mx-auto px-6 pt-16 pb-12">
          <div className="grid grid-cols-1 md:grid-cols-[1.6fr_1fr_1fr_1fr] gap-12 mb-16">

            {/* Brand col */}
            <div>
              <div className="flex items-center gap-2.5 mb-5">
                <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center shadow-[0_0_12px_rgba(99,102,241,0.4)]">
                  <Zap className="w-4 h-4 text-white" />
                </div>
                <span className="font-bold text-white text-base tracking-tight">Portflow</span>
              </div>
              <p className="text-white/30 text-sm leading-relaxed mb-6">
                La plateforme pour créer des portfolios professionnels sans compétences techniques.
              </p>

              {/* Newsletter */}
              <div className="space-y-2">
                <p className="text-xs font-semibold text-white/40">Restez informé des nouveautés</p>
                <div className="flex gap-2">
                  <input
                    type="email"
                    placeholder="votre@email.com"
                    className="flex-1 bg-white/5 border border-white/8 rounded-xl px-3 py-2 text-xs text-white placeholder:text-white/20 focus:outline-none focus:border-indigo-500/50 transition-colors min-w-0"
                  />
                  <button className="px-3 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold transition-all shrink-0">
                    OK
                  </button>
                </div>
              </div>

              {/* Socials */}
              <div className="flex items-center gap-2.5 mt-5">
                {/* Twitter/X */}
                <a href="#" className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 border border-white/8 flex items-center justify-center text-white/40 hover:text-white transition-all group">
                  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </a>
                {/* GitHub */}
                <a href="#" className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 border border-white/8 flex items-center justify-center text-white/40 hover:text-white transition-all">
                  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
                  </svg>
                </a>
                {/* LinkedIn */}
                <a href="#" className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 border border-white/8 flex items-center justify-center text-white/40 hover:text-white transition-all">
                  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Produit */}
            <div>
              <p className="text-[11px] font-bold uppercase tracking-widest text-white/20 mb-5">Produit</p>
              <ul className="space-y-3">
                {[
                  { label: "Templates", href: "#templates" },
                  { label: "Fonctionnalités", href: "#how-it-works" },
                  { label: "Tarifs", href: "#pricing" },
                  { label: "Changelog", href: "#", badge: "Nouveau" },
                ].map(l => (
                  <li key={l.label} className="flex items-center gap-2">
                    <Link href={l.href} className="text-sm text-white/40 hover:text-white/80 transition-colors">{l.label}</Link>
                    {l.badge && <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-indigo-500/20 text-indigo-300">{l.badge}</span>}
                  </li>
                ))}
              </ul>
            </div>

            {/* Ressources */}
            <div>
              <p className="text-[11px] font-bold uppercase tracking-widest text-white/20 mb-5">Ressources</p>
              <ul className="space-y-3">
                {[
                  { label: "Documentation", href: "/docs" },
                  { label: "Exemples", href: "#templates" },
                  { label: "Blog", href: "/blog" },
                  { label: "Support", href: "/support" },
                ].map(l => (
                  <li key={l.label}>
                    <Link href={l.href} className="text-sm text-white/40 hover:text-white/80 transition-colors">{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Légal */}
            <div>
              <p className="text-[11px] font-bold uppercase tracking-widest text-white/20 mb-5">Légal</p>
              <ul className="space-y-3">
                {[
                  { label: "Confidentialité", href: "/confidentialite" },
                  { label: "CGU", href: "/cgu" },
                  { label: "Mentions légales", href: "/mentions-legales" },
                  { label: "Cookies", href: "/cookies" },
                ].map(l => (
                  <li key={l.label}>
                    <Link href={l.href} className="text-sm text-white/40 hover:text-white/80 transition-colors">{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* ── Bottom bar ── */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-white/6">
            <div className="flex items-center gap-4">
              <p className="text-xs text-white/20">© {new Date().getFullYear()} Portflow</p>
              <span className="text-white/10">·</span>
              <p className="text-xs text-white/20">Fait avec ♥ à Dakar</p>
            </div>
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-1.5 text-xs text-white/20">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Systèmes opérationnels
              </div>
              <div className="flex items-center gap-1.5 text-xs text-white/20">
                <svg className="w-3 h-3" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg>
                Open Source
              </div>
            </div>
          </div>
        </div>
      </footer>

    </div>
  )
}
