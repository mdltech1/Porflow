import type { Metadata } from "next"
import Link from "next/link"
import { Hero } from "@/components/landing/Hero"
import { HowItWorks } from "@/components/landing/HowItWorks"
import { TemplatesSection } from "@/components/landing/TemplatesSection"
import { Pricing } from "@/components/landing/Pricing"
import { FAQ } from "@/components/landing/FAQ"
import { MobileNav } from "@/components/landing/MobileNav"
import { ScrollProgress } from "@/components/landing/ScrollProgress"
import { Zap, ArrowRight } from "lucide-react"
import { auth } from "@/auth"
import { LandingUserNav } from "@/components/landing/LandingUserNav"

export const metadata: Metadata = {
  title: "Portflow — Créez votre portfolio professionnel en 5 minutes",
  description: "Portflow vous permet de créer un portfolio professionnel sans code en 5 minutes. 12 templates premium, analytics intégrés, export CV PDF. Gratuit pour démarrer.",
  keywords: ["portfolio", "portfolio professionnel", "créer portfolio", "portfolio en ligne", "portfolio sans code", "Sénégal", "Afrique"],
  openGraph: {
    title: "Portflow — Votre portfolio, inoubliable",
    description: "Créez un portfolio qui se démarque en 5 minutes. Design premium, analytics intégrés. Sans une ligne de code.",
    type: "website",
    locale: "fr_FR",
  },
  twitter: {
    card: "summary_large_image",
    title: "Portflow — Créez votre portfolio professionnel en 5 minutes",
    description: "12 templates premium, analytics intégrés, export CV PDF. Gratuit pour démarrer.",
  },
}

export default async function LandingPage() {
  const session = await auth()
  return (
    <div className="min-h-screen bg-[#0A0A0F]">
      <ScrollProgress />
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
            <Link href="#faq" className="text-sm text-white/50 hover:text-white transition-colors">FAQ</Link>
          </div>

          <div className="flex items-center gap-3">
            {session?.user ? (
              <LandingUserNav />
            ) : (
              <>
                <Link href="/login" className="hidden sm:block text-sm text-white/50 hover:text-white transition-colors px-4 py-2">
                  Se connecter
                </Link>
                <Link href="/signup"
                  className="group inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-white text-gray-900 hover:bg-white/90 font-semibold text-sm transition-all"
                >
                  Commencer
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </Link>
                <MobileNav />
              </>
            )}
          </div>
        </div>
      </nav>

      <Hero />
      <HowItWorks />
      <TemplatesSection />
      <Pricing />
      <FAQ />

      {/* Footer */}
      <footer className="bg-[#060608] border-t border-white/6">

        {/* ── CTA band ── */}
        <div className="relative overflow-hidden border-b border-white/6">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-150 h-50 rounded-full blur-3xl opacity-20"
              style={{ background: "radial-gradient(ellipse, #6366f1, transparent)" }} />
          </div>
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
              Créez votre portfolio professionnel dès aujourd&apos;hui. Sans carte bancaire, sans engagement.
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

              {/* Socials */}
              <div className="flex items-center gap-2.5">
                <a href="https://wa.me/221762301483" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-lg bg-white/5 hover:bg-[#25D366]/20 border border-white/8 hover:border-[#25D366]/30 flex items-center justify-center text-white/40 hover:text-[#25D366] transition-all">
                  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                </a>
                <a href="mailto:contact@portflow.app" className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 border border-white/8 flex items-center justify-center text-white/40 hover:text-white transition-all">
                  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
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
                  { label: "FAQ", href: "#faq" },
                ].map(l => (
                  <li key={l.label}>
                    <Link href={l.href} className="text-sm text-white/40 hover:text-white/80 transition-colors">{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Ressources */}
            <div>
              <p className="text-[11px] font-bold uppercase tracking-widest text-white/20 mb-5">Ressources</p>
              <ul className="space-y-3">
                {[
                  { label: "Exemples", href: "#templates" },
                  { label: "Support WhatsApp", href: "https://wa.me/221762301483" },
                  { label: "Contact", href: "mailto:contact@portflow.app" },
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
              <p className="text-xs text-white/20">© {new Date().getFullYear()} Portflow by MDL Solutions</p>
              <span className="text-white/10">·</span>
              <p className="text-xs text-white/20">Fait avec ♥ à Dakar</p>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-white/20">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Systèmes opérationnels
            </div>
          </div>
        </div>
      </footer>

    </div>
  )
}
