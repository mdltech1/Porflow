"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Search, Globe, ExternalLink, Filter } from "lucide-react"
import { format } from "date-fns"
import { fr } from "date-fns/locale"
import { cn } from "@/lib/utils"

interface AdminPortfolio {
  id: string
  username: string
  template: string
  isPublished: boolean
  createdAt: Date
  userName: string | null
  userEmail: string | null
  viewCount: number
}

const TEMPLATE_LABEL: Record<string, string> = {
  minimal: "Minimal", creative: "Créatif", business: "Business",
  developer: "Dev", artist: "Artiste",
}
const TEMPLATE_CLS: Record<string, string> = {
  minimal:   "text-white/50 bg-white/5 border-white/8",
  creative:  "text-pink-300 bg-pink-500/10 border-pink-500/20",
  business:  "text-blue-300 bg-blue-500/10 border-blue-500/20",
  developer: "text-emerald-300 bg-emerald-500/10 border-emerald-500/20",
  artist:    "text-amber-300 bg-amber-500/10 border-amber-500/20",
}

export function AdminPortfoliosClient({ portfolios }: { portfolios: AdminPortfolio[] }) {
  const [search, setSearch]           = useState("")
  const [statusFilter, setStatusFilter] = useState<"all" | "published" | "draft">("all")
  const [templateFilter, setTemplateFilter] = useState("all")

  const filtered = portfolios.filter(p => {
    const q = search.toLowerCase()
    const matchSearch = !search
      || p.username.toLowerCase().includes(q)
      || p.userName?.toLowerCase().includes(q)
      || p.userEmail?.toLowerCase().includes(q)
    const matchStatus =
      statusFilter === "all"
      || (statusFilter === "published" && p.isPublished)
      || (statusFilter === "draft" && !p.isPublished)
    const matchTemplate = templateFilter === "all" || p.template === templateFilter
    return matchSearch && matchStatus && matchTemplate
  })

  const publishedCount = portfolios.filter(p => p.isPublished).length

  return (
    <div className="space-y-6">
      <div>
        <motion.h1 initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
          className="text-2xl font-bold text-white">Portfolios</motion.h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}
          className="text-white/30 text-sm mt-1">
          {portfolios.length} portfolios · {publishedCount} publiés
        </motion.p>
      </div>

      {/* Template filter mini cards */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.12 }}
        className="grid grid-cols-3 md:grid-cols-6 gap-3">
        {["all", "minimal", "creative", "business", "developer", "artist"].map(t => {
          const cnt = t === "all" ? portfolios.length : portfolios.filter(p => p.template === t).length
          return (
            <button key={t} onClick={() => setTemplateFilter(t)}
              className={cn("p-3 rounded-xl border text-center transition-all",
                templateFilter === t
                  ? "bg-indigo-600/20 border-indigo-500/30"
                  : "bg-white/3 border-white/6 hover:bg-white/5 hover:border-white/10"
              )}>
              <p className="text-xl font-bold text-white">{cnt}</p>
              <p className="text-[10px] text-white/30 mt-0.5 capitalize">
                {t === "all" ? "Tous" : TEMPLATE_LABEL[t]}
              </p>
            </button>
          )
        })}
      </motion.div>

      {/* Filters bar */}
      <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.18 }}
        className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
          <input value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Rechercher par username, nom..."
            className="w-full bg-white/3 border border-white/8 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-indigo-500/50 transition-colors" />
        </div>
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-white/20 shrink-0" />
          {(["all", "published", "draft"] as const).map(s => (
            <button key={s} onClick={() => setStatusFilter(s)}
              className={cn("px-3 py-2 rounded-xl text-xs font-semibold border transition-all",
                statusFilter === s
                  ? "bg-indigo-600/20 text-indigo-300 border-indigo-500/30"
                  : "text-white/40 border-white/8 hover:border-white/20 hover:text-white/70"
              )}>
              {s === "all" ? "Tous" : s === "published" ? "Publiés" : "Brouillons"}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Table */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.22 }}
        className="bg-white/3 border border-white/6 rounded-2xl overflow-hidden">
        <div className="hidden md:grid md:grid-cols-[minmax(0,2fr)_1fr_1fr_80px_100px] gap-4 px-6 py-3 border-b border-white/6 text-[10px] text-white/25 font-bold uppercase tracking-widest">
          <span>Portfolio</span>
          <span>Template</span>
          <span>Statut</span>
          <span>Vues</span>
          <span className="text-right">Créé le</span>
        </div>

        <div className="divide-y divide-white/[0.04]">
          {filtered.length === 0 ? (
            <div className="py-16 text-center">
              <Globe className="w-8 h-8 text-white/10 mx-auto mb-3" />
              <p className="text-white/25 text-sm">Aucun portfolio trouvé</p>
            </div>
          ) : filtered.map((p, i) => (
            <motion.div key={p.id}
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.02 }}
              className="flex flex-col md:grid md:grid-cols-[minmax(0,2fr)_1fr_1fr_80px_100px] gap-3 md:gap-4 px-6 py-4 md:items-center hover:bg-white/[0.02] transition-colors">
              {/* Portfolio */}
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <p className="text-sm font-semibold text-white/80 truncate">/{p.username}</p>
                  <a href={`/${p.username}`} target="_blank" rel="noopener noreferrer"
                    className="text-white/15 hover:text-indigo-400 transition-colors shrink-0">
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
                <p className="text-xs text-white/25 truncate mt-0.5">
                  {p.userName ?? p.userEmail ?? "—"}
                </p>
              </div>
              {/* Template */}
              <span className={cn("text-[11px] font-bold px-2.5 py-1.5 rounded-lg border w-fit",
                TEMPLATE_CLS[p.template] ?? "text-white/40 bg-white/5 border-white/8")}>
                {TEMPLATE_LABEL[p.template] ?? p.template}
              </span>
              {/* Status */}
              {p.isPublished ? (
                <span className="flex items-center gap-1.5 text-xs text-emerald-400 font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  Publié
                </span>
              ) : (
                <span className="flex items-center gap-1.5 text-xs text-white/25">
                  <span className="w-1.5 h-1.5 rounded-full bg-white/20" />
                  Brouillon
                </span>
              )}
              {/* Views */}
              <span className="text-sm font-semibold text-white/50">
                {p.viewCount.toLocaleString("fr-FR")}
              </span>
              {/* Date */}
              <span className="text-xs text-white/25 md:text-right">
                {format(new Date(p.createdAt), "dd MMM yyyy", { locale: fr })}
              </span>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {filtered.length > 0 && (
        <p className="text-xs text-white/20 text-right">
          {filtered.length} résultat{filtered.length > 1 ? "s" : ""}
        </p>
      )}
    </div>
  )
}
