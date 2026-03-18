"use client"

import Link from "next/link"
import { useEffect, useRef, useState } from "react"
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion"
import { ArrowRight, Briefcase, Code2, Camera } from "lucide-react"

const FLOATING_CARDS = [
  { role: "Designer UI/UX", tag: "Portfolio Design", icon: Briefcase, color: "from-violet-500 to-purple-600", delay: 0 },
  { role: "Développeur Full-Stack", tag: "Portfolio Dev", icon: Code2, color: "from-blue-500 to-cyan-500", delay: 0.15 },
  { role: "Photographe & Créatif", tag: "Portfolio Créatif", icon: Camera, color: "from-emerald-500 to-teal-500", delay: 0.3 },
]

function useCountUp(target: number, duration = 1500) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  const started = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true
        const start = Date.now()
        const tick = () => {
          const elapsed = Date.now() - start
          const progress = Math.min(elapsed / duration, 1)
          const eased = 1 - Math.pow(1 - progress, 3)
          setCount(Math.round(eased * target))
          if (progress < 1) requestAnimationFrame(tick)
        }
        requestAnimationFrame(tick)
      }
    }, { threshold: 0.5 })
    observer.observe(el)
    return () => observer.disconnect()
  }, [target, duration])

  return { count, ref }
}

function TiltCard({ card, i }: { card: typeof FLOATING_CARDS[0]; i: number }) {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rotateX = useSpring(useTransform(y, [-50, 50], [8, -8]), { stiffness: 300, damping: 30 })
  const rotateY = useSpring(useTransform(x, [-50, 50], [-8, 8]), { stiffness: 300, damping: 30 })

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect()
    x.set(e.clientX - rect.left - rect.width / 2)
    y.set(e.clientY - rect.top - rect.height / 2)
  }
  function handleMouseLeave() { x.set(0); y.set(0) }

  return (
    <motion.div
      initial={{ opacity: 0, x: 60 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, delay: 0.4 + card.delay }}
      className="absolute w-72"
      style={{ top: `${i * 145}px`, right: i % 2 === 0 ? "0" : "70px" }}
    >
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 5 + i * 0.8, repeat: Infinity, ease: "easeInOut" }}
        style={{ perspective: 800 }}
      >
        <motion.div
          style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="bg-white/6 backdrop-blur-xl border border-white/10 rounded-2xl p-4 shadow-2xl cursor-default"
        >
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-xl bg-linear-to-br ${card.color} flex items-center justify-center shrink-0`}>
              <card.icon className="w-5 h-5 text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-white text-sm font-semibold truncate">{card.role}</p>
              <p className="text-white/40 text-xs truncate">{card.tag}</p>
            </div>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 shrink-0">
              Portflow
            </span>
          </div>
          <div className="mt-3 space-y-1.5">
            <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${65 + i * 12}%` }}
                transition={{ duration: 1, delay: 0.8 + card.delay, ease: "easeOut" }}
                className={`h-full bg-linear-to-r ${card.color} rounded-full`}
              />
            </div>
            <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${42 + i * 10}%` }}
                transition={{ duration: 1, delay: 1 + card.delay, ease: "easeOut" }}
                className={`h-full bg-linear-to-r ${card.color} rounded-full opacity-50`}
              />
            </div>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  )
}

function StatItem({ value, label, animate }: { value: string; label: string; animate?: number }) {
  const { count, ref } = useCountUp(animate ?? 0)
  return (
    <div ref={ref} className="bg-white/2 px-6 py-5 text-center hover:bg-white/4 transition-colors group">
      <p className="text-2xl font-bold text-white group-hover:text-indigo-300 transition-colors">
        {animate !== undefined ? count : value}
      </p>
      <p className="text-xs text-white/40 mt-1">{label}</p>
    </div>
  )
}

export function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-[#0A0A0F]">
      {/* Grid background */}
      <div className="absolute inset-0"
        style={{
          backgroundImage: `linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px),
                            linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Animated glow orbs */}
      <motion.div
        animate={{ x: [0, 40, 0], y: [0, -30, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 left-1/4 w-125 h-125 rounded-full opacity-20 blur-[120px] pointer-events-none"
        style={{ background: "radial-gradient(circle, #6366f1, transparent)" }}
      />
      <motion.div
        animate={{ x: [0, -30, 0], y: [0, 40, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-1/4 right-1/4 w-100 h-100 rounded-full opacity-15 blur-[100px] pointer-events-none"
        style={{ background: "radial-gradient(circle, #8b5cf6, transparent)" }}
      />
      <motion.div
        animate={{ x: [0, 20, 0], y: [0, 20, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-3/4 left-1/2 w-80 h-80 rounded-full opacity-10 blur-[100px] pointer-events-none"
        style={{ background: "radial-gradient(circle, #06b6d4, transparent)" }}
      />

      <div className="relative max-w-7xl mx-auto px-6 py-24 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-amber-500/20 bg-amber-500/8 text-sm text-amber-300/80 mb-8"
            >
              <motion.span
                animate={{ scale: [1, 1.3, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="w-2 h-2 rounded-full bg-amber-400"
              />
              Offre Fondateur · Accès à vie à 25 000 FCFA
              <ArrowRight className="w-3.5 h-3.5" />
            </motion.div>

            <div className="overflow-hidden">
              <motion.h1
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="text-5xl sm:text-6xl xl:text-7xl font-bold text-white leading-[1.05] tracking-tight"
              >
                Votre portfolio,{" "}
                <motion.span
                  animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                  className="text-transparent bg-clip-text"
                  style={{
                    backgroundImage: "linear-gradient(90deg, #818cf8, #a78bfa, #c084fc, #818cf8)",
                    backgroundSize: "200% auto",
                  }}
                >
                  inoubliable
                </motion.span>
              </motion.h1>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 text-lg text-white/50 leading-relaxed max-w-lg"
            >
              Créez un portfolio qui se démarque en 5 minutes.
              Design premium, animations fluides, analytics intégrés.
              Sans une ligne de code.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="mt-10 flex flex-wrap gap-4"
            >
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                <Link href="/signup"
                  className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm transition-all shadow-[0_0_30px_rgba(99,102,241,0.4)] hover:shadow-[0_0_45px_rgba(99,102,241,0.65)]"
                >
                  Créer mon portfolio — gratuit
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                <Link href="#templates"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl border border-white/10 text-white/70 hover:text-white hover:border-white/20 hover:bg-white/5 font-medium text-sm transition-all"
                >
                  Voir les templates
                </Link>
              </motion.div>
            </motion.div>
          </div>

          {/* Right — Floating portfolio cards with 3D tilt */}
          <div className="relative h-120 hidden lg:block">
            {FLOATING_CARDS.map((card, i) => (
              <TiltCard key={card.role} card={card} i={i} />
            ))}
          </div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-px bg-white/5 rounded-2xl overflow-hidden border border-white/5"
        >
          <StatItem value="5 min" label="Temps de création" />
          <StatItem value="12" label="Templates premium" animate={12} />
          <StatItem value="100%" label="Sans code" />
          <StatItem value="Gratuit" label="Pour commencer" />
        </motion.div>
      </div>
    </section>
  )
}
