import Link from "next/link"
import { Hero } from "@/components/landing/Hero"
import { HowItWorks } from "@/components/landing/HowItWorks"
import { TemplatesSection } from "@/components/landing/TemplatesSection"
import { Pricing } from "@/components/landing/Pricing"
import { ThemeToggle } from "@/components/ThemeToggle"
import { Button } from "@/components/ui/button"
import { Zap } from "lucide-react"
import { Toaster } from "@/components/ui/sonner"

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      {/* Nav */}
      <nav className="sticky top-0 z-50 bg-white/80 dark:bg-gray-950/80 backdrop-blur border-b">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center">
              <Zap className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-lg">Portflow</span>
          </Link>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Button asChild variant="ghost" size="sm">
              <Link href="/login">Se connecter</Link>
            </Button>
            <Button asChild size="sm" className="bg-indigo-600 hover:bg-indigo-700">
              <Link href="/signup">Commencer — c&apos;est gratuit</Link>
            </Button>
          </div>
        </div>
      </nav>

      <Hero />
      <HowItWorks />
      <TemplatesSection />
      <Pricing />

      {/* Footer */}
      <footer className="border-t py-10 text-center text-sm text-muted-foreground">
        <p>© {new Date().getFullYear()} Portflow · Tous droits réservés</p>
        <div className="flex justify-center gap-6 mt-3">
          <Link href="#" className="hover:text-foreground">Confidentialité</Link>
          <Link href="#" className="hover:text-foreground">CGU</Link>
          <Link href="#" className="hover:text-foreground">Contact</Link>
        </div>
      </footer>

      <Toaster richColors />
    </div>
  )
}
