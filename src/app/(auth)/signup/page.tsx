"use client"

import { useState, useTransition } from "react"
import { useForm, useWatch } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import Link from "next/link"
import { signIn } from "next-auth/react"
import { signupSchema, type SignupInput } from "@/lib/validations/auth"
import { signupAction } from "@/actions/auth"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Loader2, Eye, EyeOff, Zap, Check, AlertCircle } from "lucide-react"

const GitHubIcon = () => (
  <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
)

export default function SignupPage() {
  const [isPending, startTransition] = useTransition()
  const [showPassword, setShowPassword] = useState(false)
  const [serverError, setServerError] = useState<string | null>(null)

  const form = useForm<SignupInput>({
    resolver: zodResolver(signupSchema),
    defaultValues: { name: "", email: "", password: "" },
  })

  function onSubmit(data: SignupInput) {
    setServerError(null)
    startTransition(async () => {
      const result = await signupAction(data)
      if (result?.error) setServerError(result.error)
    })
  }

  const password = useWatch({ control: form.control, name: "password" }) ?? ""
  const checks = [
    { label: "8+ caractères", ok: password.length >= 8 },
    { label: "1 majuscule", ok: /[A-Z]/.test(password) },
    { label: "1 chiffre", ok: /\d/.test(password) },
  ]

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
          <p className="text-white/55 text-sm mt-3">Créez votre portfolio en 5 minutes</p>
        </div>

        <div className="bg-white/3 border border-white/8 rounded-2xl p-7 shadow-2xl">
          <h1 className="text-xl font-bold text-white mb-5">Créer un compte</h1>

          {serverError && (
            <div className="flex items-start gap-3 bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3 mb-5">
              <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
              <p className="text-sm text-red-300">{serverError}</p>
            </div>
          )}

          <div className="grid grid-cols-2 gap-3 mb-5">
            <button onClick={() => signIn("google", { callbackUrl: "/onboarding" })}
              className="flex items-center justify-center gap-2 h-10 rounded-xl border border-white/8 bg-white/4 text-white/70 hover:bg-white/8 hover:text-white text-sm font-medium transition-all">
              <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              Google
            </button>
            <button onClick={() => signIn("github", { callbackUrl: "/onboarding" })}
              className="flex items-center justify-center gap-2 h-10 rounded-xl border border-white/8 bg-white/4 text-white/70 hover:bg-white/8 hover:text-white text-sm font-medium transition-all">
              <GitHubIcon />
              GitHub
            </button>
          </div>

          <div className="flex items-center gap-3 mb-5">
            <div className="flex-1 h-px bg-white/8" />
            <span className="text-xs text-white/55">ou</span>
            <div className="flex-1 h-px bg-white/8" />
          </div>

          <form method="post" onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="signup-nom-complet" className="text-white/55 text-xs">Nom complet</Label>
              <Input id="signup-nom-complet" placeholder="Jean Dupont" {...form.register("name")}
                className="bg-white/5 border-white/8 text-white placeholder:text-white/50 focus-visible:ring-indigo-500 h-10" />
              {form.formState.errors.name && <p className="text-xs text-red-400">{form.formState.errors.name.message}</p>}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="signup-email" className="text-white/55 text-xs">Email</Label>
              <Input id="signup-email" type="email" placeholder="vous@exemple.com" {...form.register("email")}
                className="bg-white/5 border-white/8 text-white placeholder:text-white/50 focus-visible:ring-indigo-500 h-10" />
              {form.formState.errors.email && <p className="text-xs text-red-400">{form.formState.errors.email.message}</p>}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="signup-mot-de-passe" className="text-white/55 text-xs">Mot de passe</Label>
              <div className="relative">
                <Input id="signup-mot-de-passe" type={showPassword ? "text" : "password"} placeholder="••••••••" {...form.register("password")}
                  className="bg-white/5 border-white/8 text-white placeholder:text-white/50 focus-visible:ring-indigo-500 h-10 pr-10" />
                <button type="button" onClick={() => setShowPassword(!showPassword)} aria-label="Afficher ou masquer le mot de passe"
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 p-1.5 text-white/55 hover:text-white/80 transition-colors">
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {password.length > 0 && (
                <div className="flex gap-3 pt-0.5">
                  {checks.map((c) => (
                    <span key={c.label} className={`flex items-center gap-1 text-[10px] transition-colors ${c.ok ? "text-emerald-400" : "text-white/55"}`}>
                      <Check className="w-3 h-3" />{c.label}
                    </span>
                  ))}
                </div>
              )}
            </div>

            <button type="submit" disabled={isPending}
              className="w-full h-10 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold transition-all disabled:opacity-50 shadow-[0_0_20px_rgba(99,102,241,0.3)] flex items-center justify-center gap-2 mt-2">
              {isPending && <Loader2 className="w-4 h-4 animate-spin" />}
              Créer mon compte
            </button>
          </form>
        </div>

        <p className="text-center text-sm text-white/55 mt-6">
          Déjà un compte ?{" "}
          <Link href="/login" className="text-indigo-400 hover:text-indigo-300 font-medium transition-colors">
            Se connecter
          </Link>
        </p>
      </div>
    </main>
  )
}
