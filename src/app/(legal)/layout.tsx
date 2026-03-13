import Link from "next/link"
import { Zap, ArrowLeft } from "lucide-react"

export default function LegalLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#0A0A0F]">
      {/* Nav simple */}
      <nav className="sticky top-0 z-20 border-b border-white/6 bg-[#0A0A0F]/90 backdrop-blur">
        <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-7 h-7 rounded-lg bg-indigo-600 flex items-center justify-center shadow-[0_0_12px_rgba(99,102,241,0.4)]">
              <Zap className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="font-bold text-white text-sm">Portflow</span>
          </Link>
          <Link href="/"
            className="inline-flex items-center gap-1.5 text-sm text-white/40 hover:text-white/80 transition-colors">
            <ArrowLeft className="w-3.5 h-3.5" />
            Retour
          </Link>
        </div>
      </nav>

      <main className="max-w-4xl mx-auto px-6 py-16">
        {children}
      </main>

      <footer className="border-t border-white/6 py-8 mt-16">
        <div className="max-w-4xl mx-auto px-6 flex flex-wrap items-center justify-between gap-4">
          <p className="text-xs text-white/20">© {new Date().getFullYear()} Portflow</p>
          <div className="flex gap-6">
            {[
              { label: "Confidentialité", href: "/confidentialite" },
              { label: "CGU", href: "/cgu" },
              { label: "Mentions légales", href: "/mentions-legales" },
              { label: "Cookies", href: "/cookies" },
            ].map(l => (
              <Link key={l.label} href={l.href} className="text-xs text-white/25 hover:text-white/60 transition-colors">
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      </footer>
    </div>
  )
}
