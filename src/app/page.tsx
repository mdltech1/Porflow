import Link from "next/link"
import { Hero } from "@/components/landing/Hero"
import { HowItWorks } from "@/components/landing/HowItWorks"
import { TemplatesSection } from "@/components/landing/TemplatesSection"
import { Pricing } from "@/components/landing/Pricing"
import { Zap, ArrowRight } from "lucide-react"
import { Toaster } from "@/components/ui/sonner"

export default function LandingPage() {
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
            <Link href="#templates" className="text-sm text-white/50 hover:text-white transition-colors">Fonctionnalités</Link>
            <Link href="#templates" className="text-sm text-white/50 hover:text-white transition-colors">Tarifs</Link>
          </div>

          <div className="flex items-center gap-3">
            <Link href="/login" className="text-sm text-white/50 hover:text-white transition-colors px-4 py-2">
              Se connecter
            </Link>
            <Link href="/signup"
              className="group inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-white text-gray-900 hover:bg-white/90 font-semibold text-sm transition-all"
            >
              Commencer
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>
        </div>
      </nav>

      <Hero />
      <HowItWorks />
      <TemplatesSection />
      <Pricing />

      {/* Footer */}
      <footer className="border-t border-white/8 py-12 bg-[#0A0A0F]">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2.5">
            <div className="w-6 h-6 rounded-md bg-indigo-600 flex items-center justify-center">
              <Zap className="w-3 h-3 text-white" />
            </div>
            <span className="text-white/60 text-sm font-semibold">Portflow</span>
          </div>
          <p className="text-white/25 text-sm">© {new Date().getFullYear()} Portflow. Tous droits réservés.</p>
          <div className="flex gap-6">
            {["Confidentialité", "CGU", "Contact"].map(l => (
              <Link key={l} href="#" className="text-sm text-white/30 hover:text-white/60 transition-colors">{l}</Link>
            ))}
          </div>
        </div>
      </footer>

      <Toaster richColors />
    </div>
  )
}
