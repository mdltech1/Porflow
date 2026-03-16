"use client"

import { useTransition } from "react"
import { motion } from "framer-motion"
import { createCheckoutSessionAction } from "@/actions/billing"
import { Crown, ArrowUpRight, Loader2 } from "lucide-react"

interface UpgradeBannerProps {
  title: string
  description: string
  compact?: boolean
}

export function UpgradeBanner({ title, description, compact = false }: UpgradeBannerProps) {
  const [isPending, startTransition] = useTransition()

  if (compact) {
    return (
      <div className="flex items-center justify-between gap-4 px-4 py-3 rounded-xl bg-indigo-600/10 border border-indigo-500/20">
        <div className="flex items-center gap-2.5 min-w-0">
          <Crown className="w-4 h-4 text-indigo-400 shrink-0" />
          <p className="text-sm text-white/70 truncate">{title}</p>
        </div>
        <button
          onClick={() => startTransition(() => createCheckoutSessionAction("yearly"))}
          disabled={isPending}
          className="shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold transition-colors disabled:opacity-60"
        >
          {isPending ? <Loader2 className="w-3 h-3 animate-spin" /> : "Passer à Pro"}
        </button>
      </div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-2xl bg-indigo-600/8 border border-indigo-500/20 p-6 flex flex-col sm:flex-row sm:items-center gap-5"
    >
      <div className="w-12 h-12 rounded-2xl bg-indigo-500/15 flex items-center justify-center shrink-0">
        <Crown className="w-5 h-5 text-indigo-400" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-bold text-white text-base">{title}</p>
        <p className="text-white/40 text-sm mt-0.5">{description}</p>
      </div>
      <button
        onClick={() => startTransition(() => createCheckoutSessionAction("yearly"))}
        disabled={isPending}
        className="shrink-0 flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-bold transition-colors disabled:opacity-60 shadow-[0_0_20px_rgba(99,102,241,0.2)]"
      >
        {isPending
          ? <><Loader2 className="w-4 h-4 animate-spin" /> Chargement…</>
          : <><Crown className="w-4 h-4" /> Passer à Pro <ArrowUpRight className="w-3.5 h-3.5" /></>
        }
      </button>
    </motion.div>
  )
}
