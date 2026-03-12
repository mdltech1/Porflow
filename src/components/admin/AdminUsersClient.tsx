"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Search, Users, CheckCircle, XCircle, Filter } from "lucide-react"
import { format } from "date-fns"
import { fr } from "date-fns/locale"
import { cn } from "@/lib/utils"

interface AdminUser {
  id: string
  name: string | null
  email: string | null
  image: string | null
  plan: string
  role: string
  onboardingCompleted: boolean
  createdAt: Date
  portfolioCount: number
}

const PLAN_CLS: Record<string, string> = {
  free:     "bg-white/5 text-white/40 border-white/8",
  pro:      "bg-indigo-500/15 text-indigo-300 border-indigo-500/20",
  business: "bg-violet-500/15 text-violet-300 border-violet-500/20",
}
const PLAN_LABEL: Record<string, string> = {
  free: "Gratuit", pro: "Pro", business: "Business",
}

export function AdminUsersClient({ users }: { users: AdminUser[] }) {
  const [search, setSearch]       = useState("")
  const [planFilter, setPlanFilter] = useState("all")

  const filtered = users.filter(u => {
    const q = search.toLowerCase()
    const matchSearch = !search
      || u.name?.toLowerCase().includes(q)
      || u.email?.toLowerCase().includes(q)
    const matchPlan = planFilter === "all" || u.plan === planFilter
    return matchSearch && matchPlan
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <motion.h1 initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
          className="text-2xl font-bold text-white">Utilisateurs</motion.h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}
          className="text-white/30 text-sm mt-1">{users.length} membres inscrits</motion.p>
      </div>

      {/* KPI mini cards */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.12 }}
        className="grid grid-cols-4 gap-3">
        {[
          { label: "Total",     value: users.length },
          { label: "Gratuit",   value: users.filter(u => u.plan === "free").length },
          { label: "Pro",       value: users.filter(u => u.plan === "pro").length },
          { label: "Business",  value: users.filter(u => u.plan === "business").length },
        ].map((k) => (
          <div key={k.label} className="bg-white/3 border border-white/6 rounded-2xl p-4 text-center">
            <p className="text-2xl font-bold text-white">{k.value}</p>
            <p className="text-xs text-white/30 mt-0.5">{k.label}</p>
          </div>
        ))}
      </motion.div>

      {/* Filters */}
      <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.18 }}
        className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
          <input value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Rechercher par nom ou email..."
            className="w-full bg-white/3 border border-white/8 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-indigo-500/50 transition-colors" />
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <Filter className="w-4 h-4 text-white/20 shrink-0" />
          {["all", "free", "pro", "business"].map(p => (
            <button key={p} onClick={() => setPlanFilter(p)}
              className={cn("px-3 py-2 rounded-xl text-xs font-semibold border transition-all",
                planFilter === p
                  ? "bg-indigo-600/20 text-indigo-300 border-indigo-500/30"
                  : "text-white/40 border-white/8 hover:border-white/20 hover:text-white/70"
              )}>
              {p === "all" ? "Tous" : PLAN_LABEL[p]}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Table */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.22 }}
        className="bg-white/3 border border-white/6 rounded-2xl overflow-hidden">
        {/* Head */}
        <div className="hidden md:grid md:grid-cols-[minmax(0,2fr)_1fr_80px_80px_100px] gap-4 px-6 py-3 border-b border-white/6 text-[10px] text-white/25 font-bold uppercase tracking-widest">
          <span>Utilisateur</span>
          <span>Plan</span>
          <span>Portfolios</span>
          <span>Onboarding</span>
          <span className="text-right">Inscrit le</span>
        </div>

        <div className="divide-y divide-white/[0.04]">
          {filtered.length === 0 ? (
            <div className="py-16 text-center">
              <Users className="w-8 h-8 text-white/10 mx-auto mb-3" />
              <p className="text-white/25 text-sm">Aucun utilisateur trouvé</p>
            </div>
          ) : filtered.map((u, i) => (
            <motion.div key={u.id}
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.02 }}
              className="flex flex-col md:grid md:grid-cols-[minmax(0,2fr)_1fr_80px_80px_100px] gap-3 md:gap-4 px-6 py-4 md:items-center hover:bg-white/[0.02] transition-colors">
              {/* User */}
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-900 to-violet-900 flex items-center justify-center shrink-0">
                  <span className="text-indigo-200 text-xs font-bold">
                    {(u.name ?? u.email ?? "?")[0].toUpperCase()}
                  </span>
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-white/80 truncate">{u.name ?? "—"}</p>
                  <p className="text-xs text-white/25 truncate">{u.email}</p>
                </div>
              </div>
              {/* Plan */}
              <span className={cn("text-[11px] font-bold px-2.5 py-1.5 rounded-lg border w-fit", PLAN_CLS[u.plan] ?? PLAN_CLS.free)}>
                {PLAN_LABEL[u.plan] ?? u.plan}
              </span>
              {/* Portfolios */}
              <span className="text-sm font-semibold text-white/50">{u.portfolioCount}</span>
              {/* Onboarding */}
              <span>
                {u.onboardingCompleted
                  ? <CheckCircle className="w-4 h-4 text-emerald-400" />
                  : <XCircle className="w-4 h-4 text-white/15" />}
              </span>
              {/* Date */}
              <span className="text-xs text-white/25 md:text-right">
                {format(new Date(u.createdAt), "dd MMM yyyy", { locale: fr })}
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
