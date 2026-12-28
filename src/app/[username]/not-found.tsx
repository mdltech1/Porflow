import Link from "next/link"
import { UserX } from "lucide-react"

export default function PortfolioNotFound() {
  return (
    <main className="min-h-screen bg-[#0A0A0F] flex items-center justify-center p-6">
      <div className="text-center max-w-sm">
        <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/8 flex items-center justify-center mx-auto mb-6">
          <UserX className="w-8 h-8 text-white/20" />
        </div>
        <h1 className="text-2xl font-bold text-white mb-2">Portfolio introuvable</h1>
        <p className="text-white/55 text-sm mb-8">
          Ce portfolio n&apos;existe pas ou n&apos;est pas publié.
        </p>
        <Link href="/"
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold transition-all">
          Créer mon portfolio
        </Link>
      </div>
    </main>
  )
}
