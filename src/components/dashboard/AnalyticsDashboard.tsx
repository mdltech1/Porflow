"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Area, AreaChart, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from "recharts"
import { format } from "date-fns"
import { fr } from "date-fns/locale"
import { Eye, Globe } from "lucide-react"

interface Props {
  visits: { date: string; visits: number }[]
  countries: { country: string; visits: number }[]
}

export function AnalyticsDashboard({ visits, countries }: Props) {
  const totalVisits = visits.reduce((sum, v) => sum + v.visits, 0)

  const chartData = visits.map((v) => ({
    date: format(new Date(v.date), "dd MMM", { locale: fr }),
    Visites: v.visits,
  }))

  const chartConfig = {
    Visites: { label: "Visites", color: "#4F46E5" },
  }

  const maxCountry = Math.max(...countries.map((c) => c.visits), 1)

  return (
    <div className="space-y-6">
      {/* Total */}
      <div className="grid grid-cols-2 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Eye className="w-4 h-4" /> Vues (30 jours)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{totalVisits.toLocaleString("fr-FR")}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Globe className="w-4 h-4" /> Pays
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{countries.filter((c) => c.country !== "Inconnu").length}</p>
          </CardContent>
        </Card>
      </div>

      {/* Chart */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Visites des 30 derniers jours</CardTitle>
        </CardHeader>
        <CardContent>
          {totalVisits === 0 ? (
            <div className="h-48 flex items-center justify-center text-muted-foreground text-sm">
              Aucune visite pour le moment. Partagez votre portfolio !
            </div>
          ) : (
            <ChartContainer config={chartConfig} className="h-48 w-full">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorVisites" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4F46E5" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#4F46E5" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                <XAxis
                  dataKey="date"
                  tickLine={false}
                  axisLine={false}
                  tick={{ fontSize: 11 }}
                  interval="preserveStartEnd"
                />
                <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 11 }} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Area
                  type="monotone"
                  dataKey="Visites"
                  stroke="#4F46E5"
                  fill="url(#colorVisites)"
                  strokeWidth={2}
                />
              </AreaChart>
            </ChartContainer>
          )}
        </CardContent>
      </Card>

      {/* Countries */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Top pays</CardTitle>
        </CardHeader>
        <CardContent>
          {countries.length === 0 ? (
            <p className="text-sm text-muted-foreground">Aucune donnée disponible</p>
          ) : (
            <ul className="space-y-3">
              {countries.map((c) => (
                <li key={c.country} className="flex items-center gap-3">
                  <span className="text-sm w-32 truncate">{c.country}</span>
                  <div className="flex-1 bg-muted rounded-full h-2">
                    <div
                      className="bg-indigo-600 h-2 rounded-full transition-all"
                      style={{ width: `${(c.visits / maxCountry) * 100}%` }}
                    />
                  </div>
                  <span className="text-sm text-muted-foreground w-8 text-right">{c.visits}</span>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
