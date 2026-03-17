"use client"

import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Area, AreaChart, XAxis, YAxis, CartesianGrid } from "recharts"
import { format } from "date-fns"
import { fr } from "date-fns/locale"
import { Eye, Globe, TrendingUp } from "lucide-react"

interface Props {
  visits: { date: string; visits: number }[]
  countries: { country: string; visits: number }[]
}

export function AnalyticsDashboard({ visits, countries }: Props) {
  const totalVisits = visits.reduce((sum, v) => sum + v.visits, 0)
  const maxDay = Math.max(...visits.map((v) => v.visits), 1)

  const chartData = visits.map((v) => ({
    date: format(new Date(v.date), "dd MMM", { locale: fr }),
    Visites: v.visits,
  }))

  const chartConfig = { Visites: { label: "Visites", color: "#6366f1" } }
  const maxCountry = Math.max(...countries.map((c) => c.visits), 1)

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Analytics</h1>
          <p className="text-white/40 text-sm mt-1">Suivez les visites de votre portfolio</p>
        </div>
      </div>
      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { label: "Total visites", value: totalVisits.toLocaleString("fr-FR"), icon: Eye, color: "text-indigo-400", bg: "bg-indigo-500/10" },
          { label: "Meilleur jour", value: maxDay.toString(), icon: TrendingUp, color: "text-violet-400", bg: "bg-violet-500/10" },
          { label: "Pays", value: countries.filter((c) => c.country !== "Inconnu").length.toString(), icon: Globe, color: "text-blue-400", bg: "bg-blue-500/10" },
        ].map((s) => (
          <div key={s.label} className="bg-white/3 border border-white/6 rounded-2xl p-5">
            <div className={`w-9 h-9 rounded-xl ${s.bg} flex items-center justify-center mb-4`}>
              <s.icon className={`w-4 h-4 ${s.color}`} />
            </div>
            <p className="text-2xl font-bold text-white">{s.value}</p>
            <p className="text-xs text-white/30 mt-1">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Chart */}
      <div className="bg-white/3 border border-white/6 rounded-2xl p-6">
        <p className="text-sm font-semibold text-white/60 mb-6">Visites — 30 derniers jours</p>
        {totalVisits === 0 ? (
          <div className="h-48 flex flex-col items-center justify-center text-center">
            <Eye className="w-8 h-8 text-white/10 mb-3" />
            <p className="text-white/30 text-sm">Aucune visite pour le moment</p>
            <p className="text-white/20 text-xs mt-1">Partagez votre portfolio pour commencer !</p>
          </div>
        ) : (
          <ChartContainer config={chartConfig} className="h-48 w-full">
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="colorVisites" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="date" tickLine={false} axisLine={false} tick={{ fontSize: 10, fill: "rgba(255,255,255,0.25)" }} interval="preserveStartEnd" />
              <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 10, fill: "rgba(255,255,255,0.25)" }} />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Area type="monotone" dataKey="Visites" stroke="#6366f1" fill="url(#colorVisites)" strokeWidth={2} />
            </AreaChart>
          </ChartContainer>
        )}
      </div>

      {/* Countries */}
      <div className="bg-white/3 border border-white/6 rounded-2xl p-6">
        <p className="text-sm font-semibold text-white/60 mb-5">Top pays</p>
        {countries.length === 0 ? (
          <p className="text-white/20 text-sm">Aucune donnée disponible</p>
        ) : (
          <ul className="space-y-3">
            {countries.map((c, i) => (
              <li key={c.country} className="flex items-center gap-3">
                <span className="text-xs text-white/20 w-4 text-right">{i + 1}</span>
                <span className="text-sm text-white/60 w-20 sm:w-28 truncate">{c.country}</span>
                <div className="flex-1 bg-white/5 rounded-full h-1.5 overflow-hidden">
                  <div className="bg-indigo-500 h-1.5 rounded-full transition-all" style={{ width: `${(c.visits / maxCountry) * 100}%` }} />
                </div>
                <span className="text-xs text-white/30 w-6 text-right">{c.visits}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}
