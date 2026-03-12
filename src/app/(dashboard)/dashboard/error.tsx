"use client"

import { useEffect } from "react"
import { AlertTriangle, RefreshCw, ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function DashboardError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error("[Dashboard Error]", error)
  }, [error])

  const isDbError = error.message?.toLowerCase().includes("connect") ||
    error.message?.toLowerCase().includes("database") ||
    error.message?.toLowerCase().includes("relation")

  return (
    <div className="min-h-[60vh] flex items-center justify-center p-6">
      <div className="text-center max-w-md">
        <div className="w-14 h-14 rounded-2xl bg-red-500/10 border border-red-500/20 flex items-center justify-center mx-auto mb-5">
          <AlertTriangle className="w-6 h-6 text-red-400" />
        </div>

        <h2 className="text-xl font-bold text-white mb-2">
          {isDbError ? "Erreur de connexion" : "Quelque chose s'est mal passé"}
        </h2>
        <p className="text-white/40 text-sm mb-1">
          {isDbError
            ? "Impossible de contacter la base de données. Vérifiez que PostgreSQL est démarré."
            : error.message || "Une erreur inattendue s'est produite."}
        </p>
        {error.digest && (
          <p className="text-white/20 text-xs font-mono mt-1 mb-6">ref : {error.digest}</p>
        )}

        <div className="flex items-center justify-center gap-3 mt-6">
          <button onClick={reset}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold transition-all">
            <RefreshCw className="w-4 h-4" />
            Réessayer
          </button>
          <Link href="/dashboard"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-white/10 text-white/50 hover:text-white hover:border-white/20 text-sm transition-all">
            <ArrowLeft className="w-4 h-4" />
            Dashboard
          </Link>
        </div>
      </div>
    </div>
  )
}
