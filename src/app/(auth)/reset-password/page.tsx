"use client"

import { useState, useTransition, Suspense } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import Link from "next/link"
import { resetPasswordAction } from "@/actions/password-reset"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Zap, Loader2, Eye, EyeOff, CheckCircle2, AlertCircle, Lock } from "lucide-react"

function ResetPasswordForm() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const token = searchParams.get("token")

  const [password, setPassword] = useState("")
  const [confirm, setConfirm] = useState("")
  const [showPw, setShowPw] = useState(false)
  const [isPending, startTransition] = useTransition()
  const [done, setDone] = useState(false)
  const [error, setError] = useState<string | null>(null)

  if (!token) {
    return (
      <div className="text-center py-4">
        <div className="w-14 h-14 rounded-2xl bg-red-500/10 flex items-center justify-center mx-auto mb-4">
          <AlertCircle className="w-7 h-7 text-red-400" />
        </div>
        <h1 className="text-xl font-bold text-white mb-2">Lien invalide</h1>
        <p className="text-white/55 text-sm mb-6">Ce lien de réinitialisation est invalide ou a expiré.</p>
        <Link href="/forgot-password" className="text-sm text-indigo-400 hover:text-indigo-300 transition-colors">
          Faire une nouvelle demande
        </Link>
      </div>
    )
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (password !== confirm) { setError("Les mots de passe ne correspondent pas"); return }
    if (password.length < 8) { setError("Le mot de passe doit faire au moins 8 caractères"); return }
    setError(null)
    startTransition(async () => {
      const result = await resetPasswordAction(token!, password)
      if (result?.error) {
        setError(result.error)
      } else {
        setDone(true)
        setTimeout(() => router.push("/login"), 3000)
      }
    })
  }

  if (done) {
    return (
      <div className="text-center py-4">
        <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 flex items-center justify-center mx-auto mb-4">
          <CheckCircle2 className="w-7 h-7 text-emerald-400" />
        </div>
        <h1 className="text-xl font-bold text-white mb-2">Mot de passe modifié !</h1>
        <p className="text-white/55 text-sm mb-6">
          Votre mot de passe a été réinitialisé avec succès.<br />
          Redirection vers la connexion…
        </p>
        <Link href="/login" className="text-sm text-indigo-400 hover:text-indigo-300 transition-colors">
          Se connecter maintenant
        </Link>
      </div>
    )
  }

  return (
    <>
      <div className="flex items-center gap-3 mb-5">
        <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center shrink-0">
          <Lock className="w-5 h-5 text-indigo-400" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-white">Nouveau mot de passe</h1>
          <p className="text-white/55 text-xs mt-0.5">Choisissez un mot de passe sécurisé</p>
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
          <Label htmlFor="reset-password-nouveau-mot-de-passe" className="text-white/55 text-xs">Nouveau mot de passe</Label>
          <div className="relative">
            <Input id="reset-password-nouveau-mot-de-passe"
              type={showPw ? "text" : "password"}
              placeholder="8 caractères minimum"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoFocus
              className="bg-white/5 border-white/8 text-white placeholder:text-white/50 focus-visible:ring-indigo-500 h-10 pr-10"
            />
            <button type="button" onClick={() => setShowPw(!showPw)} aria-label="Afficher ou masquer le mot de passe"
              className="absolute right-1.5 top-1/2 -translate-y-1/2 p-1.5 text-white/55 hover:text-white/80 transition-colors">
              {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
          {password.length > 0 && (
            <div className="flex gap-1 mt-1.5">
              {[password.length >= 8, /[A-Z]/.test(password), /[0-9]/.test(password)].map((ok, i) => (
                <div key={i} className={`h-1 flex-1 rounded-full transition-colors ${ok ? "bg-emerald-500" : "bg-white/10"}`} />
              ))}
            </div>
          )}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="reset-password-confirmer-le-mot-de-passe" className="text-white/55 text-xs">Confirmer le mot de passe</Label>
          <Input id="reset-password-confirmer-le-mot-de-passe"
            type={showPw ? "text" : "password"}
            placeholder="Même mot de passe"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            required
            className={`bg-white/5 border-white/8 text-white placeholder:text-white/50 focus-visible:ring-indigo-500 h-10 ${confirm && confirm !== password ? "border-red-500/50" : ""}`}
          />
        </div>

        <button type="submit" disabled={isPending || !password || !confirm}
          className="w-full h-10 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold transition-all disabled:opacity-50 shadow-[0_0_20px_rgba(99,102,241,0.3)] flex items-center justify-center gap-2 mt-2">
          {isPending && <Loader2 className="w-4 h-4 animate-spin" />}
          Enregistrer le nouveau mot de passe
        </button>
      </form>
    </>
  )
}

export default function ResetPasswordPage() {
  return (
    <main className="min-h-screen bg-[#0A0A0F] flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(to right, rgba(255,255,255,0.02) 1px, transparent 1px),
                            linear-gradient(to bottom, rgba(255,255,255,0.02) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }} />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-100 h-100 rounded-full opacity-15 blur-[100px] pointer-events-none"
        style={{ background: "radial-gradient(circle, #6366f1, transparent)" }} />

      <div className="relative w-full max-w-sm">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center shadow-[0_0_20px_rgba(99,102,241,0.5)]">
              <Zap className="w-4.5 h-4.5 text-white" />
            </div>
            <span className="font-bold text-white text-xl tracking-tight">Portflow</span>
          </Link>
        </div>

        <div className="bg-white/3 border border-white/8 rounded-2xl p-7 shadow-2xl">
          <Suspense fallback={<div className="py-8 text-center text-white/55 text-sm">Chargement…</div>}>
            <ResetPasswordForm />
          </Suspense>
        </div>
      </div>
    </main>
  )
}
