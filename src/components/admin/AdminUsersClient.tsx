"use client"

import { useState, useTransition } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Search, Users, CheckCircle, XCircle, Filter, ChevronDown, Trash2, Crown, UserX, Download } from "lucide-react"
import * as XLSX from "xlsx"
import { format } from "date-fns"
import { fr } from "date-fns/locale"
import { cn } from "@/lib/utils"
import { adminUpdateUserPlan, adminDeleteUser } from "@/actions/admin"
import { toast } from "sonner"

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

function UserActions({ user }: { user: AdminUser }) {
  const [open, setOpen] = useState(false)
  const [pending, startTransition] = useTransition()
  const [confirmDelete, setConfirmDelete] = useState(false)

  function setPlan(plan: "free" | "pro") {
    startTransition(async () => {
      const res = await adminUpdateUserPlan(user.id, plan)
      if (res.success) toast.success(`Plan mis à jour → ${PLAN_LABEL[plan]}`)
      setOpen(false)
    })
  }

  function handleDelete() {
    if (!confirmDelete) { setConfirmDelete(true); return }
    startTransition(async () => {
      const res = await adminDeleteUser(user.id)
      if (res.success) toast.success("Utilisateur supprimé")
      setOpen(false)
      setConfirmDelete(false)
    })
  }

  return (
    <div className="relative">
      <button
        onClick={() => { setOpen(o => !o); setConfirmDelete(false) }}
        disabled={pending}
        className="flex items-center gap-1 text-xs text-white/30 hover:text-white/70 border border-white/8 hover:border-white/20 px-2 py-1.5 rounded-lg transition-all">
        Actions
        <ChevronDown className={cn("w-3 h-3 transition-transform", open && "rotate-180")} />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -4 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -4 }}
            transition={{ duration: 0.12 }}
            className="absolute right-0 top-full mt-1.5 w-44 bg-[#0D1117] border border-white/10 rounded-xl shadow-2xl z-20 overflow-hidden">
            <div className="p-1">
              <p className="text-[10px] text-white/20 font-bold uppercase tracking-widest px-2 py-1.5">Changer le plan</p>
              {user.plan !== "pro" && (
                <button onClick={() => setPlan("pro")}
                  className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium text-indigo-300 hover:bg-indigo-500/10 transition-colors">
                  <Crown className="w-3.5 h-3.5" /> Passer à Pro
                </button>
              )}
              {user.plan !== "free" && (
                <button onClick={() => setPlan("free")}
                  className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium text-white/40 hover:bg-white/5 transition-colors">
                  <UserX className="w-3.5 h-3.5" /> Rétrograder Free
                </button>
              )}
              <div className="border-t border-white/6 mt-1 pt-1">
                <button onClick={handleDelete}
                  className={cn(
                    "w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium transition-colors",
                    confirmDelete
                      ? "bg-red-500/20 text-red-400 hover:bg-red-500/30"
                      : "text-red-400/60 hover:bg-red-500/10 hover:text-red-400"
                  )}>
                  <Trash2 className="w-3.5 h-3.5" />
                  {confirmDelete ? "Confirmer la suppression" : "Supprimer"}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {open && (
        <div className="fixed inset-0 z-10" onClick={() => { setOpen(false); setConfirmDelete(false) }} />
      )}
    </div>
  )
}

function exportExcel(users: AdminUser[]) {
  const rows = users.map(u => ({
    "Nom":        u.name ?? "",
    "Email":      u.email ?? "",
    "Plan":       PLAN_LABEL[u.plan] ?? u.plan,
    "Rôle":       u.role,
    "Portfolios": u.portfolioCount,
    "Onboarding": u.onboardingCompleted ? "Oui" : "Non",
    "Inscrit le": new Date(u.createdAt).toLocaleDateString("fr-FR"),
  }))
  const ws = XLSX.utils.json_to_sheet(rows)
  ws["!cols"] = [20, 30, 12, 10, 12, 12, 14].map(wch => ({ wch }))
  const wb = XLSX.utils.book_new()
  XLSX.utils.book_append_sheet(wb, ws, "Utilisateurs")
  XLSX.writeFile(wb, `portflow-users-${new Date().toISOString().slice(0, 10)}.xlsx`)
}

export function AdminUsersClient({ users }: { users: AdminUser[] }) {
  const [search, setSearch]         = useState("")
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
      <div className="flex items-start justify-between">
        <div>
          <motion.h1 initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
            className="text-2xl font-bold text-white">Utilisateurs</motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}
            className="text-white/30 text-sm mt-1">{users.length} membres inscrits</motion.p>
        </div>
        <motion.button initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15 }}
          onClick={() => exportExcel(filtered)}
          className="flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold border border-white/10 text-white/50 hover:text-white hover:border-white/25 transition-all">
          <Download className="w-3.5 h-3.5" />
          Exporter Excel
        </motion.button>
      </div>

      {/* KPIs */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.12 }}
        className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: "Total",    value: users.length,                                      color: "text-white" },
          { label: "Gratuit",  value: users.filter(u => u.plan === "free").length,       color: "text-white/60" },
          { label: "Pro",      value: users.filter(u => u.plan === "pro").length,        color: "text-indigo-400" },
          { label: "Business", value: users.filter(u => u.plan === "business").length,   color: "text-violet-400" },
        ].map(k => (
          <div key={k.label} className="bg-white/3 border border-white/6 rounded-2xl p-4 text-center">
            <p className={`text-2xl font-bold ${k.color}`}>{k.value}</p>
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
        <div className="hidden md:grid md:grid-cols-[minmax(0,2fr)_1fr_80px_80px_100px_90px] gap-4 px-6 py-3 border-b border-white/6 text-[10px] text-white/25 font-bold uppercase tracking-widest">
          <span>Utilisateur</span>
          <span>Plan</span>
          <span>Portfolios</span>
          <span>Onboarding</span>
          <span>Inscrit le</span>
          <span className="text-right">Actions</span>
        </div>

        <div className="divide-y divide-white/4">
          {filtered.length === 0 ? (
            <div className="py-16 text-center">
              <Users className="w-8 h-8 text-white/10 mx-auto mb-3" />
              <p className="text-white/25 text-sm">Aucun utilisateur trouvé</p>
            </div>
          ) : filtered.map((u, i) => (
            <motion.div key={u.id}
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.02 }}
              className="flex flex-col md:grid md:grid-cols-[minmax(0,2fr)_1fr_80px_80px_100px_90px] gap-3 md:gap-4 px-6 py-4 md:items-center hover:bg-white/2 transition-colors">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-8 h-8 rounded-full bg-linear-to-br from-indigo-900 to-violet-900 flex items-center justify-center shrink-0">
                  <span className="text-indigo-200 text-xs font-bold">
                    {(u.name ?? u.email ?? "?")[0].toUpperCase()}
                  </span>
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-white/80 truncate">{u.name ?? "—"}</p>
                  <p className="text-xs text-white/25 truncate">{u.email}</p>
                </div>
              </div>
              <span className={cn("text-[11px] font-bold px-2.5 py-1.5 rounded-lg border w-fit", PLAN_CLS[u.plan] ?? PLAN_CLS.free)}>
                {PLAN_LABEL[u.plan] ?? u.plan}
              </span>
              <span className="text-sm font-semibold text-white/50">{u.portfolioCount}</span>
              <span>
                {u.onboardingCompleted
                  ? <CheckCircle className="w-4 h-4 text-emerald-400" />
                  : <XCircle className="w-4 h-4 text-white/15" />}
              </span>
              <span className="text-xs text-white/25">
                {format(new Date(u.createdAt), "dd MMM yyyy", { locale: fr })}
              </span>
              <div className="flex justify-end">
                <UserActions user={u} />
              </div>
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
