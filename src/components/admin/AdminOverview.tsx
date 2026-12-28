"use client"

import { motion } from "framer-motion"
import { Users, Globe, Eye, UserPlus, Activity, Mail } from "lucide-react"
import { formatDate } from "@/lib/dates"
import Link from "next/link"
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
    totalMessages: number
    unreadMessages: number
  }
  recentSignups: Array<{
    id: string; name: string | null; email: string | null
    createdAt: Date
  }>
  dailyViews: Array<{ date: string; visits: number }>
}

export function AdminOverview({ stats, recentSignups, dailyViews }: Props) {
  const chartData = dailyViews.map(v => ({
    date: formatDate(v.date, "dd MMM"),
    Visites: v.visits,
  }))

  const periodVisits = dailyViews.reduce((sum, v) => sum + v.visits, 0)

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
      label: "Messages", value: stats.totalMessages.toLocaleString("fr-FR"),
      sub: `${stats.unreadMessages} non lus`,
      icon: Mail, color: "text-emerald-400", bg: "bg-emerald-500/10", border: "border-emerald-500/15",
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
          {formatDate(new Date(), "EEEE d MMMM yyyy")}
        </motion.p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {STATS.map((s, i) => (
          <motion.div key={s.label}
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className={`bg-white/3 border ${s.border} rounded-2xl p-5 hover:bg-white/5 transition-colors`}>
            <div className={`w-9 h-9 rounded-xl ${s.bg} flex items-center justify-center mb-4`}>
              <s.icon className={`w-4 h-4 ${s.color}`} />
            </div>
            <p className="text-2xl font-bold text-white tracking-tight">{s.value}</p>
            <p className="text-xs text-white/40 mt-0.5 font-medium">{s.label}</p>
            <p className="text-xs text-white/20 mt-2">{s.sub}</p>
          </motion.div>
        ))}
      </div>

      {/* Messages banner si non lus */}
      {stats.unreadMessages > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          className="flex items-center justify-between bg-amber-500/10 border border-amber-500/20 rounded-2xl px-5 py-3.5">
          <div className="flex items-center gap-3">
            <Mail className="w-4 h-4 text-amber-400" />
            <span className="text-sm text-amber-300 font-medium">
              {stats.unreadMessages} message{stats.unreadMessages > 1 ? "s" : ""} non lu{stats.unreadMessages > 1 ? "s" : ""}
            </span>
          </div>
          <Link href="/admin/messages"
            className="text-xs font-semibold text-amber-400 hover:text-amber-300 transition-colors">
            Voir les messages →
          </Link>
        </motion.div>
      )}

      {/* Visites */}
        <motion.div
          initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}
          className="bg-white/3 border border-white/6 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <p className="text-sm font-semibold text-white/60">Visites — 14 derniers jours</p>
              <p className="text-2xl font-bold text-white mt-0.5">{periodVisits.toLocaleString("fr-FR")}</p>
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

      {/* Recent signups */}
      <motion.div
        initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
        className="bg-white/3 border border-white/6 rounded-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-white/6 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-indigo-500/10 flex items-center justify-center">
              <UserPlus className="w-3.5 h-3.5 text-indigo-400" />
            </div>
            <p className="text-sm font-semibold text-white/70">Inscriptions récentes</p>
          </div>
          <Link href="/admin/users" className="text-xs text-indigo-400 hover:text-indigo-300 transition-colors font-medium">
            Voir tout →
          </Link>
        </div>
        <div className="divide-y divide-white/4">
          {recentSignups.length === 0 ? (
            <div className="py-12 text-center text-white/20 text-sm">Aucun utilisateur</div>
          ) : recentSignups.slice(0, 6).map((u, i) => {
            return (
              <motion.div key={u.id}
                initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.55 + i * 0.05 }}
                className="flex items-center gap-4 px-6 py-3.5 hover:bg-white/2 transition-colors">
                <div className="w-8 h-8 rounded-full bg-linear-to-br from-indigo-900 to-violet-900 flex items-center justify-center shrink-0">
                  <span className="text-indigo-200 text-xs font-bold">
                    {(u.name ?? u.email ?? "?")[0].toUpperCase()}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-white/80 truncate">{u.name ?? "—"}</p>
                  <p className="text-xs text-white/25 truncate">{u.email}</p>
                </div>
                <span className="text-xs text-white/20 shrink-0 w-14 text-right">
                  {formatDate(u.createdAt, "dd MMM")}
                </span>
              </motion.div>
            )
          })}
        </div>
      </motion.div>
    </div>
  )
}
