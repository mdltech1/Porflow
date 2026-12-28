"use client"

import { useState } from "react"
import type { ContactMessage } from "@/db/schema"
import { markMessageReadAction, deleteMessageAction } from "@/actions/contact"
import { Mail, MailOpen, Trash2, Clock, ChevronDown, ChevronUp, Inbox } from "lucide-react"
import { toast } from "sonner"
import { cn } from "@/lib/utils"
import { formatDate } from "@/lib/dates"

export function MessagesClient({ initialMessages }: { initialMessages: ContactMessage[] }) {
  const [messages, setMessages] = useState(initialMessages)
  const [expanded, setExpanded] = useState<string | null>(null)
  const [deleting, setDeleting] = useState<string | null>(null)

  const unreadCount = messages.filter((m) => !m.isRead).length

  async function handleExpand(msg: ContactMessage) {
    if (expanded === msg.id) {
      setExpanded(null)
      return
    }
    setExpanded(msg.id)
    if (!msg.isRead) {
      const result = await markMessageReadAction(msg.id)
      if (result.error) return
      setMessages((prev) =>
        prev.map((m) => (m.id === msg.id ? { ...m, isRead: true } : m))
      )
    }
  }

  async function handleDelete(id: string) {
    setDeleting(id)
    const result = await deleteMessageAction(id)
    setDeleting(null)
    if (result.error) { toast.error(result.error); return }
    setMessages((prev) => prev.filter((m) => m.id !== id))
    if (expanded === id) setExpanded(null)
  }

  if (messages.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center mb-4">
          <Inbox className="w-6 h-6 text-white/20" />
        </div>
        <p className="text-white/40 text-sm">Aucun message pour l&apos;instant.</p>
        <p className="text-white/20 text-xs mt-1">Les messages envoyés via votre portfolio apparaîtront ici.</p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {unreadCount > 0 && (
        <p className="text-xs text-indigo-400 font-semibold">
          {unreadCount} message{unreadCount > 1 ? "s" : ""} non lu{unreadCount > 1 ? "s" : ""}
        </p>
      )}

      <div className="space-y-2">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={cn(
              "rounded-xl border transition-all",
              msg.isRead
                ? "bg-white/3 border-white/6"
                : "bg-indigo-500/5 border-indigo-500/20"
            )}
          >
            {/* Header row */}
            <button
              onClick={() => handleExpand(msg)}
              className="w-full flex items-start sm:items-center gap-3 px-4 py-3.5 text-left"
            >
              <div className="shrink-0 mt-0.5 sm:mt-0">
                {msg.isRead
                  ? <MailOpen className="w-4 h-4 text-white/20" />
                  : <Mail className="w-4 h-4 text-indigo-400" />
                }
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className={cn("text-sm font-semibold truncate", msg.isRead ? "text-white/60" : "text-white")}>
                    {msg.senderName}
                  </span>
                  {!msg.isRead && (
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 shrink-0" />
                  )}
                  <span className="text-xs text-white/25 truncate">{msg.senderEmail}</span>
                </div>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="flex items-center gap-1 text-xs text-white/20">
                    <Clock className="w-3 h-3" />
                    {formatDate(msg.createdAt, "d MMM yyyy")}
                  </span>
                </div>
              </div>
              <div className="shrink-0 mt-0.5 sm:mt-0">
                {expanded === msg.id
                  ? <ChevronUp className="w-4 h-4 text-white/20" />
                  : <ChevronDown className="w-4 h-4 text-white/20" />
                }
              </div>
            </button>

            {/* Expanded content */}
            {expanded === msg.id && (
              <div className="px-4 pb-4 pt-0 border-t border-white/6">
                <p className="text-sm text-white/60 leading-relaxed mt-3 whitespace-pre-wrap">{msg.message}</p>
                <div className="flex items-center gap-3 mt-4">
                  <a
                    href={`mailto:${msg.senderEmail}?subject=${encodeURIComponent("Re: votre message")}`}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    Répondre
                  </a>
                  <button
                    onClick={() => handleDelete(msg.id)}
                    disabled={deleting === msg.id}
                    className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-white/8 text-white/30 hover:text-red-400 hover:border-red-500/30 text-xs transition-colors disabled:opacity-50"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Supprimer
                  </button>
                  <span className="sm:hidden ml-auto text-xs text-white/20">
                    {formatDate(msg.createdAt, "d MMM yyyy à HH:mm")}
                  </span>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
