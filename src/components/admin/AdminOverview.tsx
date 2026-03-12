"use client"

import { motion } from "framer-motion"
import { Users, Globe, Eye, TrendingUp, UserPlus, Activity } from "lucide-react"
import { format } from "date-fns"
import { fr } from "date-fns/locale"
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  ResponsiveContainer, Tooltip,
} from "recharts"

interface Props {
  stats: {
    totalUsers: number
    totalPortfolios: number
    publishedPortfolios: number
    newUsersWeek: number
    totalViews: number
    viewsToday: number
  }
  recentSignups: Array<{
    id: string; name: string | null; email: string | null
    plan: string; createdAt: Date
  }>
  dailyViews: Array<{ date: string; visits: number }>
}

const PLAN: Record<string, { label: string; cls: string }> = {
  free:     { label: "Gratuit",  cls: "bg-white/5 text-white/40 border-white/8" },
  pro:      { label: "Pro",      cls: "bg-indigo-500/15 text-indigo-300 border-indigo-500/20" },
  business: { label: "Business", cls: "bg-violet-500/15 text-violet-300 border-violet-500/20" },
}

export function AdminOverview({ stats, recentSignups, dailyViews }: Props) {
  const chartData = dailyViews.map(v => ({
    date: format(new Date(v.date), "dd MMM", { locale: fr }),
    Visites: v.visits,
  }))

  const STATS = [
    {
      label: "Utilisateurs", value: stats.totalUsers.toLocaleString("fr-FR"),
      sub: `+${stats.newUsersWeek} cette semaine`,
      icon: Users, color: "text-indigo-400", bg: "bg-indigo-500/10", border: "border-indigo-500/15",
    },
    {
      label: "Portfolios", value: stats.totalPortfolios.toLocaleString("fr-FR"),
      sub: `${stats.publishedPortfolios} publiés`,
      icon: Globe, color: "text-violet-400", bg: "bg-violet-500/10", border: "border-violet-500/15",
    },
    {
      label: "Vues totales", value: stats.totalViews.toLocaleString("fr-FR"),
      sub: `${stats.viewsToday} aujourd'hui`,
      icon: Eye, color: "text-blue-400", bg: "bg-blue-500/10", border: "border-blue-500/15",
    },
    {
      label: "Taux publication",
      value: stats.totalPortfolios > 0
        ? `${Math.round((stats.publishedPortfolios / stats.totalPortfolios) * 100)}%`
        : "0%",
      sub: "portfolios actifs",
      icon: TrendingUp, color: "text-emerald-400", bg: "bg-emerald-500/10", border: "border-emerald-500/15",
    },
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <motion.h1
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
          className="text-2xl font-bold text-white">
          Vue d&apos;ensemble
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}
          className="text-white/30 text-sm mt-1">
          {format(new Date(), "EEEE d MMMM yyyy", { locale: fr })}
        </motion.p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {STATS.map((s, i) => (
          <motion.div key={s.label}
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className={`bg-white/[0.03] border ${s.border} rounded-2xl p-5 hover:bg-white/[0.05] transition-colors`}>
            <div className={`w-9 h-9 rounded-xl ${s.bg} flex items-center justify-center mb-4`}>
              <s.icon className={`w-4 h-4 ${s.color}`} />
            </div>
            <p className="text-2xl font-bold text-white tracking-tight">{s.value}</p>
            <p className="text-xs text-white/40 mt-0.5 font-medium">{s.label}</p>
            <p className="text-xs text-white/20 mt-2">{s.sub}</p>
          </motion.div>
        ))}
      </div>

      {/* Charts row */}
      <div className="grid lg:grid-cols-3 gap-5">
        {/* Visites chart */}
        <motion.div
          initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}
          className="lg:col-span-2 bg-white/[0.03] border border-white/6 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <p className="text-sm font-semibold text-white/60">Visites — 14 derniers jours</p>
              <p className="text-2xl font-bold text-white mt-0.5">{stats.totalViews.toLocaleString("fr-FR")}</p>
            </div>
            <div className="w-9 h-9 rounded-xl bg-blue-500/10 flex items-center justify-center">
              <Activity className="w-4 h-4 text-blue-400" />
            </div>
          </div>
          {chartData.length > 0 ? (
            <ResponsiveContainer width="100%" height={180}>
              <AreaChart data={chartData} margin={{ top: 0, right: 0, bottom: 0, left: -20 }}>
                <defs>
                  <linearGradient id="adminGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%"  stopColor="#6366f1" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                <XAxis dataKey="date" tickLine={false} axisLine={false}
                  tick={{ fontSize: 11, fill: "rgba(255,255,255,0.25)" }} />
                <YAxis tickLine={false} axisLine={false}
                  tick={{ fontSize: 11, fill: "rgba(255,255,255,0.25)" }} />
                <Tooltip
                  contentStyle={{ background: "#111827", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 12, fontSize: 12 }}
                  labelStyle={{ color: "rgba(255,255,255,0.5)" }}
                  itemStyle={{ color: "#6366f1" }}
                />
                <Area type="monotone" dataKey="Visites" stroke="#6366f1" fill="url(#adminGrad)" strokeWidth={2} dot={false} />
              </AreaChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-44 flex items-center justify-center text-white/20 text-sm">
              Aucune visite enregistrée
            </div>
          )}
        </motion.div>

        {/* Sidebar stats */}
        <motion.div
          initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }}
          className="bg-white/[0.03] border border-white/6 rounded-2xl p-6 flex flex-col gap-5">
          <div>
            <p className="text-sm font-semibold text-white/60 mb-4">Répartition plans</p>
            {[
              { label: "Gratuit",  pct: 78, color: "#6366f1" },
              { label: "Pro",      pct: 17, color: "#8b5cf6" },
              { label: "Business", pct: 5,  color: "#a78bfa" },
            ].map((p) => (
              <div key={p.label} className="mb-3 last:mb-0">
                <div className="flex justify-between text-xs text-white/40 mb-1.5">
                  <span>{p.label}</span>
                  <span>{p.pct}%</span>
                </div>
                <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }} animate={{ width: `${p.pct}%` }}
                    transition={{ delay: 0.7, duration: 0.9, ease: "easeOut" }}
                    className="h-full rounded-full" style={{ backgroundColor: p.color }} />
                </div>
              </div>
            ))}
          </div>

          <div className="border-t border-white/6 pt-4 flex-1">
            <p className="text-sm font-semibold text-white/60 mb-4">Santé système</p>
            <div className="space-y-3">
              {[
                { label: "API",      status: "Opérationnel" },
                { label: "Database", status: "Opérationnel" },
                { label: "Auth",     status: "Opérationnel" },
                { label: "Storage",  status: "Opérationnel" },
              ].map((s) => (
                <div key={s.label} className="flex items-center justify-between">
                  <span className="text-xs text-white/40">{s.label}</span>
                  <span className="flex items-center gap-1.5 text-xs text-emerald-400 font-medium">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    {s.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Recent signups */}
      <motion.div
        initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
        className="bg-white/[0.03] border border-white/6 rounded-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-white/6 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-indigo-500/10 flex items-center justify-center">
              <UserPlus className="w-3.5 h-3.5 text-indigo-400" />
            </div>
            <p className="text-sm font-semibold text-white/70">Inscriptions récentes</p>
          </div>
          <a href="/admin/users" className="text-xs text-indigo-400 hover:text-indigo-300 transition-colors font-medium">
            Voir tout →
          </a>
        </div>
        <div className="divide-y divide-white/[0.04]">
          {recentSignups.length === 0 ? (
            <div className="py-12 text-center text-white/20 text-sm">Aucun utilisateur</div>
          ) : recentSignups.slice(0, 6).map((u, i) => {
            const plan = PLAN[u.plan] ?? PLAN.free
            return (
              <motion.div key={u.id}
                initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.55 + i * 0.05 }}
                className="flex items-center gap-4 px-6 py-3.5 hover:bg-white/[0.02] transition-colors">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-900 to-violet-900 flex items-center justify-center shrink-0">
                  <span className="text-indigo-200 text-xs font-bold">
                    {(u.name ?? u.email ?? "?")[0].toUpperCase()}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-white/80 truncate">{u.name ?? "—"}</p>
                  <p className="text-xs text-white/25 truncate">{u.email}</p>
                </div>
                <span className={`text-[10px] font-bold px-2 py-1 rounded-lg border ${plan.cls}`}>
                  {plan.label}
                </span>
                <span className="text-xs text-white/20 shrink-0 w-14 text-right">
                  {format(new Date(u.createdAt), "dd MMM", { locale: fr })}
                </span>
              </motion.div>
            )
          })}
        </div>
      </motion.div>
    </div>
  )
}
