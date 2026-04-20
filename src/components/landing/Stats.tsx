"use client"

import { useEffect, useRef, useState } from "react"
import { motion } from "framer-motion"
import { LayoutTemplate, Users, Clock, Star } from "lucide-react"

const STATS = [
  { icon: Users,          value: 500,  suffix: "+", label: "Portfolios créés",         color: "text-indigo-400",  bg: "bg-indigo-500/10" },
  { icon: LayoutTemplate, value: 12,   suffix: "",  label: "Templates disponibles",    color: "text-violet-400",  bg: "bg-violet-500/10" },
  { icon: Clock,          value: 5,    suffix: "mn",label: "Pour créer le vôtre",      color: "text-emerald-400", bg: "bg-emerald-500/10" },
  { icon: Star,           value: 100,  suffix: "%", label: "Gratuit, sans limite",     color: "text-amber-400",   bg: "bg-amber-500/10" },
]

function useCountUp(target: number, duration = 1400) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  const started = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true
        const start = performance.now()
        const tick = (now: number) => {
          const progress = Math.min((now - start) / duration, 1)
          const ease = 1 - Math.pow(1 - progress, 3)
          setCount(Math.round(ease * target))
          if (progress < 1) requestAnimationFrame(tick)
        }
        requestAnimationFrame(tick)
      }
    }, { threshold: 0.4 })
    observer.observe(el)
    return () => observer.disconnect()
  }, [target, duration])

  return { count, ref }
}

function StatCard({ stat, index }: { stat: typeof STATS[0]; index: number }) {
  const { count, ref } = useCountUp(stat.value)
  const Icon = stat.icon

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className="flex flex-col items-center gap-4 p-8 rounded-2xl border border-white/8 bg-white/2 hover:bg-white/4 transition-colors"
    >
      <div className={`w-12 h-12 rounded-xl ${stat.bg} flex items-center justify-center`}>
        <Icon className={`w-5 h-5 ${stat.color}`} />
      </div>
      <div className="text-center">
        <p className={`text-4xl font-bold ${stat.color}`}>
          {count}{stat.suffix}
        </p>
        <p className="text-sm text-white/40 mt-1 font-medium">{stat.label}</p>
      </div>
    </motion.div>
  )
}

export function Stats() {
  return (
    <section className="bg-[#0A0A0F] py-20 border-t border-white/5">
      <div className="max-w-5xl mx-auto px-6">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center text-sm text-white/30 mb-10"
        >
          Portflow en chiffres
        </motion.p>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {STATS.map((stat, i) => (
            <StatCard key={stat.label} stat={stat} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
