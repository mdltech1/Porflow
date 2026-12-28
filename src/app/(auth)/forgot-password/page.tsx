"use client"

import { useState, useTransition } from "react"
import Link from "next/link"
import { requestPasswordResetAction } from "@/actions/password-reset"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Zap, Loader2, ArrowLeft, CheckCircle2, AlertCircle, Mail } from "lucide-react"

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("")
  const [isPending, startTransition] = useTransition()
  const [sent, setSent] = useState(false)
  const [error, setError] = useState<string | null>(null)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!email.trim()) return
    setError(null)
    startTransition(async () => {
      const result = await requestPasswordResetAction(email)
      if (result?.error) {
        setError(result.error)
      } else {
        setSent(true)
      }
    })
  }

  return (
    <main className="min-h-screen bg-[#0A0A0F] flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(to right, rgba(255,255,255,0.02) 1px, transparent 1px),
                            linear-gradient(to bottom, rgba(255,255,255,0.02) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }} />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-100 h-100 rounded-full opacity-15 blur-[100px] pointer-events-none"
        style={{ background: "radial-gradient(circle, #6366f1, transparent)" }} />

      <div className="relative w-full max-w-sm">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center shadow-[0_0_20px_rgba(99,102,241,0.5)]">
              <Zap className="w-4.5 h-4.5 text-white" />
            </div>
            <span className="font-bold text-white text-xl tracking-tight">Portflow</span>
          </Link>
        </div>

        <div className="bg-white/3 border border-white/8 rounded-2xl p-7 shadow-2xl">
          {sent ? (
            /* Success state */
            <div className="text-center py-4">
              <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-7 h-7 text-emerald-400" />
              </div>
              <h1 className="text-xl font-bold text-white mb-2">Email envoyé !</h1>
              <p className="text-white/55 text-sm leading-relaxed mb-6">
                Si un compte existe avec <strong className="text-white/60">{email}</strong>, vous recevrez un lien de réinitialisation dans quelques minutes.
              </p>
              <p className="text-white/55 text-xs mb-6">
                Pensez à vérifier vos spams.
              </p>
              <Link href="/login"
                className="inline-flex items-center gap-2 text-sm text-indigo-400 hover:text-indigo-300 transition-colors">
                <ArrowLeft className="w-3.5 h-3.5" />
                Retour à la connexion
              </Link>
            </div>
          ) : (
            /* Form state */
            <>
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-indigo-400" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-white">Mot de passe oublié</h1>
                  <p className="text-white/55 text-xs mt-0.5">On vous envoie un lien de réinitialisation</p>
                </div>
              </div>

              {error && (
                <div className="flex items-start gap-3 bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3 mb-5">
                  <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                  <p className="text-sm text-red-300">{error}</p>
                </div>
              )}

              <form method="post" onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-1.5">
                  <Label htmlFor="forgot-password-adresse-email" className="text-white/55 text-xs">Adresse email</Label>
                  <Input id="forgot-password-adresse-email"
                    type="email"
                    placeholder="vous@exemple.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    autoFocus
                    className="bg-white/5 border-white/8 text-white placeholder:text-white/50 focus-visible:ring-indigo-500 h-10"
                  />
                </div>

                <button type="submit" disabled={isPending || !email.trim()}
                  className="w-full h-10 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold transition-all disabled:opacity-50 shadow-[0_0_20px_rgba(99,102,241,0.3)] flex items-center justify-center gap-2 mt-2">
                  {isPending && <Loader2 className="w-4 h-4 animate-spin" />}
                  Envoyer le lien
                </button>
              </form>
            </>
          )}
        </div>

        <p className="text-center text-sm text-white/55 mt-6">
          <Link href="/login"
            className="inline-flex items-center gap-1.5 text-white/55 hover:text-white/80 transition-colors">
            <ArrowLeft className="w-3.5 h-3.5" />
            Retour à la connexion
          </Link>
        </p>
      </div>
    </main>
  )
}
