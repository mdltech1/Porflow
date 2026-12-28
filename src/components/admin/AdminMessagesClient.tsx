"use client"

import { useState, useTransition } from "react"
import { motion } from "framer-motion"
import { Mail, MailOpen, Search, User, ExternalLink, CheckCheck } from "lucide-react"
import { formatDate } from "@/lib/dates"
import { cn } from "@/lib/utils"
import { adminMarkMessageRead, adminMarkAllMessagesRead } from "@/actions/admin"
import { toast } from "sonner"

interface AdminMessage {
  id: string
  senderName: string
  senderEmail: string
  message: string
  isRead: boolean
  createdAt: Date
  portfolioUsername: string | null
  ownerName: string | null
  ownerEmail: string | null
}

export function AdminMessagesClient({ messages }: { messages: AdminMessage[] }) {
  const [search, setSearch] = useState("")
  const [filter, setFilter] = useState<"all" | "unread">("all")
  const [expanded, setExpanded] = useState<string | null>(null)
  const [pending, startTransition] = useTransition()
  const [readIds, setReadIds] = useState<Set<string>>(
    new Set(messages.filter(m => m.isRead).map(m => m.id))
  )

  function markRead(id: string) {
    setReadIds(prev => new Set([...prev, id]))
    startTransition(async () => {
      await adminMarkMessageRead(id)
    })
  }

  function markAllRead() {
    setReadIds(new Set(messages.map(m => m.id)))
    startTransition(async () => {
      await adminMarkAllMessagesRead()
      toast.success("Tous les messages marqués comme lus")
    })
  }

  const unreadCount = messages.filter(m => !readIds.has(m.id)).length

  const filtered = messages.filter(m => {
    const q = search.toLowerCase()
    const matchSearch = !search
      || m.senderName.toLowerCase().includes(q)
      || m.senderEmail.toLowerCase().includes(q)
      || m.message.toLowerCase().includes(q)
    const matchFilter = filter === "all" || !readIds.has(m.id)
    return matchSearch && matchFilter
  })

  return (
    <div className="space-y-6">
      <div>
        <motion.h1 initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
          className="text-2xl font-bold text-white">Messages de contact</motion.h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}
          className="text-white/30 text-sm mt-1">
          {messages.length} message{messages.length > 1 ? "s" : ""} · {unreadCount} non lu{unreadCount > 1 ? "s" : ""}
        </motion.p>
      </div>
      {unreadCount > 0 && (
        <motion.button initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15 }}
          onClick={markAllRead} disabled={pending}
          className="flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold border border-white/10 text-white/50 hover:text-white hover:border-white/25 transition-all disabled:opacity-50">
          <CheckCheck className="w-3.5 h-3.5" />
          Tout marquer lu
        </motion.button>
      )}

      {/* KPIs */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.12 }}
        className="grid grid-cols-3 gap-3">
        {[
          { label: "Total", value: messages.length, color: "text-white" },
          { label: "Non lus", value: unreadCount, color: "text-amber-400" },
          { label: "Lus", value: messages.length - unreadCount, color: "text-emerald-400" },
        ].map(k => (
          <div key={k.label} className="bg-white/3 border border-white/6 rounded-2xl p-4 text-center">
            <p className={`text-2xl font-bold ${k.color}`}>{k.value}</p>
            <p className="text-xs text-white/30 mt-0.5">{k.label}</p>
          </div>
        ))}
      </motion.div>

      {/* Filters */}
      <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.18 }}
        className="flex gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
          <input value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Rechercher un message..."
            className="w-full bg-white/3 border border-white/8 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-indigo-500/50 transition-colors" />
        </div>
        {(["all", "unread"] as const).map(f => (
          <button key={f} onClick={() => setFilter(f)}
            className={cn("px-4 py-2 rounded-xl text-xs font-semibold border transition-all",
              filter === f
                ? "bg-indigo-600/20 text-indigo-300 border-indigo-500/30"
                : "text-white/40 border-white/8 hover:border-white/20 hover:text-white/70"
            )}>
            {f === "all" ? "Tous" : "Non lus"}
          </button>
        ))}
      </motion.div>

      {/* List */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.22 }}
        className="space-y-2">
        {filtered.length === 0 ? (
          <div className="py-16 text-center bg-white/3 border border-white/6 rounded-2xl">
            <Mail className="w-8 h-8 text-white/10 mx-auto mb-3" />
            <p className="text-white/25 text-sm">Aucun message trouvé</p>
          </div>
        ) : filtered.map((m, i) => (
          <motion.div key={m.id}
            initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.03 }}
            className={cn(
              "bg-white/3 border rounded-2xl overflow-hidden transition-colors",
              !readIds.has(m.id) ? "border-indigo-500/20" : "border-white/6"
            )}>
            <div className="relative flex items-start gap-4 px-5 py-4 hover:bg-white/2 transition-colors">
              {/* Bouton étendu à toute la ligne : les autres actions restent au-dessus, sans être imbriquées */}
              <button
                type="button"
                aria-expanded={expanded === m.id}
                aria-label={`Afficher le message de ${m.senderName}`}
                onClick={() => { setExpanded(expanded === m.id ? null : m.id); if (!readIds.has(m.id)) markRead(m.id) }}
                className="absolute inset-0 w-full cursor-pointer"
              />
              <div className={cn("w-8 h-8 rounded-xl flex items-center justify-center shrink-0 mt-0.5",
                readIds.has(m.id) ? "bg-white/5" : "bg-indigo-500/15")}>
                {readIds.has(m.id)
                  ? <MailOpen className="w-4 h-4 text-white/30" />
                  : <Mail className="w-4 h-4 text-indigo-400" />}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-sm font-semibold text-white/80">{m.senderName}</span>
                  <span className="text-xs text-white/30">{m.senderEmail}</span>
                  {!readIds.has(m.id) && (
                    <>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/20">
                        Nouveau
                      </span>
                      <button
                        type="button"
                        onClick={() => markRead(m.id)}
                        className="relative z-10 text-[10px] font-semibold text-white/30 hover:text-indigo-300 px-2 py-0.5 rounded-lg hover:bg-indigo-500/10 border border-transparent hover:border-indigo-500/20 transition-all"
                      >
                        Marquer lu
                      </button>
                    </>
                  )}
                </div>
                <p className="text-xs text-white/40 truncate">{m.message}</p>
                <div className="flex items-center gap-3 mt-2">
                  {m.portfolioUsername && (
                    <a href={`/${m.portfolioUsername}`} target="_blank" rel="noopener noreferrer"
                      className="relative z-10 flex items-center gap-1 text-[11px] text-indigo-400 hover:text-indigo-300 transition-colors">
                      <ExternalLink className="w-3 h-3" />
                      {m.portfolioUsername}
                    </a>
                  )}
                  {m.ownerName && (
                    <span className="flex items-center gap-1 text-[11px] text-white/25">
                      <User className="w-3 h-3" />
                      {m.ownerName}
                    </span>
                  )}
                  <span className="text-[11px] text-white/20 ml-auto">
                    {formatDate(m.createdAt, "dd MMM yyyy · HH:mm")}
                  </span>
                </div>
              </div>
            </div>
            {expanded === m.id && (
              <div className="px-5 pb-5 border-t border-white/6 pt-4">
                <p className="text-sm text-white/60 leading-relaxed whitespace-pre-wrap">{m.message}</p>
                <a href={`mailto:${m.senderEmail}`}
                  className="inline-flex items-center gap-1.5 mt-4 text-xs font-semibold text-indigo-400 hover:text-indigo-300 transition-colors">
                  <Mail className="w-3.5 h-3.5" />
                  Répondre par email
                </a>
              </div>
            )}
          </motion.div>
        ))}
      </motion.div>
    </div>
  )
}
