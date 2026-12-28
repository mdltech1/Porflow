"use client"

import { useState } from "react"
import { sendContactMessageAction } from "@/actions/contact"
import { Send, CheckCircle2, AlertCircle, Loader2 } from "lucide-react"
import { cn } from "@/lib/utils"

interface ContactFormProps {
  portfolioId: string
  primaryColor: string
  /** Tailwind classes for input/card background — adapt to template bg */
  theme?: "light" | "dark"
}

export function ContactForm({ portfolioId, primaryColor, theme = "light" }: ContactFormProps) {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [message, setMessage] = useState("")
  const [website, setWebsite] = useState("")
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle")
  const [errorMsg, setErrorMsg] = useState("")

  const isDark = theme === "dark"

  const inputClass = cn(
    "w-full px-4 py-2.5 text-sm rounded-xl border outline-none transition-all",
    isDark
      ? "bg-white/5 border-white/10 text-white placeholder:text-white/30 focus:border-white/30"
      : "bg-gray-50 border-gray-200 text-gray-900 placeholder:text-gray-400 focus:border-gray-400"
  )

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setStatus("loading")
    setErrorMsg("")

    const result = await sendContactMessageAction(portfolioId, { name, email, message, website })

    if (result.success) {
      setStatus("success")
      setName("")
      setEmail("")
      setMessage("")
    } else {
      setStatus("error")
      setErrorMsg(result.error ?? "Une erreur est survenue.")
      setTimeout(() => setStatus("idle"), 4000)
    }
  }

  if (status === "success") {
    return (
      <div className={cn(
        "flex flex-col items-center justify-center gap-3 py-10 rounded-2xl text-center",
        isDark ? "bg-white/4 border border-white/8" : "bg-gray-50 border border-gray-100"
      )}>
        <CheckCircle2 className="w-10 h-10" style={{ color: primaryColor }} />
        <p className={cn("font-semibold text-sm", isDark ? "text-white" : "text-gray-900")}>
          Message envoyé !
        </p>
        <p className={cn("text-xs", isDark ? "text-white/40" : "text-gray-500")}>
          Je vous répondrai dans les plus brefs délais.
        </p>
        <button
          onClick={() => setStatus("idle")}
          className="mt-1 text-xs underline underline-offset-2 opacity-50 hover:opacity-80 transition-opacity"
        >
          Envoyer un autre message
        </button>
      </div>
    )
  }

  return (
    <form method="post" onSubmit={handleSubmit} className="space-y-3">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <input
          type="text"
          placeholder="Votre nom" aria-label="Votre nom" autoComplete="name" maxLength={100}
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          className={inputClass}
        />
        <input
          type="email"
          placeholder="Votre email" aria-label="Votre email" autoComplete="email" maxLength={254}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className={inputClass}
        />
      </div>
      <textarea
        placeholder="Votre message..." aria-label="Votre message" minLength={10} maxLength={2000}
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        required
        rows={4}
        className={cn(inputClass, "resize-none")}
      />

      {/* Champ piège pour les robots */}
      <div className="hidden" aria-hidden="true">
        <input
          type="text" name="website" tabIndex={-1} autoComplete="off"
          value={website} onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      {status === "error" && (
        <div role="alert" className="flex items-center gap-2 text-xs text-red-400">
          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
          {errorMsg}
        </div>
      )}

      <button
        type="submit"
        disabled={status === "loading"}
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white transition-all disabled:opacity-60"
        style={{ backgroundColor: primaryColor }}
      >
        {status === "loading" ? (
          <Loader2 className="w-4 h-4 animate-spin" />
        ) : (
          <Send className="w-4 h-4" />
        )}
        {status === "loading" ? "Envoi…" : "Envoyer"}
      </button>
    </form>
  )
}
