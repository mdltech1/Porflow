"use client"

import { useState, useTransition, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useSession } from "next-auth/react"
import { motion, AnimatePresence } from "framer-motion"
import { completeOnboardingAction, checkUsernameAvailability } from "@/actions/profile"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { toast } from "sonner"
import { Check, ChevronRight, ChevronLeft, Loader2, Plus, X, Zap } from "lucide-react"
import { cn } from "@/lib/utils"

const TEMPLATES = [
  { id: "minimal",      name: "Minimal",       desc: "Épuré, typographique" },
  { id: "creative",     name: "Créatif",       desc: "Couleurs, animations" },
  { id: "business",     name: "Business",      desc: "Professionnel, sérieux" },
  { id: "developer",    name: "Développeur",   desc: "Terminal, dark mode" },
  { id: "artist",       name: "Artiste",       desc: "Galerie visuelle" },
  { id: "consultant",   name: "Consultant",    desc: "Services & CTA" },
  { id: "founder",      name: "Founder",       desc: "Métriques, sombre" },
  { id: "photographer", name: "Photographe",   desc: "Galerie plein écran" },
  { id: "academic",     name: "Académique",    desc: "Publications, recherche" },
  { id: "video",        name: "Vidéaste",      desc: "Réels, dark cinema" },
  { id: "designer",     name: "Designer",      desc: "Bento, case studies" },
  { id: "agency",       name: "Agence",        desc: "Éditorial, featured" },
]

function TemplatePreview({ id }: { id: string }) {
  if (id === "minimal") return (
    <div className="h-20 bg-white rounded-lg overflow-hidden">
      <div className="px-3 pt-3 pb-2 border-b border-gray-100 flex items-center gap-1.5">
        <div className="w-5 h-5 rounded-full bg-gray-200 shrink-0" />
        <div className="space-y-0.5">
          <div className="w-10 h-1 bg-gray-800 rounded" />
          <div className="w-7 h-0.5 bg-gray-300 rounded" />
        </div>
        <div className="ml-auto flex gap-1.5">
          <div className="w-4 h-0.5 bg-gray-200 rounded" />
          <div className="w-4 h-0.5 bg-gray-200 rounded" />
        </div>
      </div>
      <div className="px-3 pt-2 space-y-1">
        <div className="w-full h-0.5 bg-gray-100 rounded" />
        <div className="w-4/5 h-0.5 bg-gray-100 rounded" />
        <div className="flex gap-1 mt-1.5">
          <div className="w-6 h-1.5 bg-gray-100 rounded" />
          <div className="w-5 h-1.5 bg-gray-100 rounded" />
          <div className="w-7 h-1.5 bg-gray-100 rounded" />
        </div>
      </div>
    </div>
  )
  if (id === "creative") return (
    <div className="h-20 rounded-lg overflow-hidden bg-linear-to-br from-violet-500 to-fuchsia-500 relative">
      <div className="absolute top-0 right-0 w-10 h-10 bg-white/10 rounded-full -translate-y-3 translate-x-3" />
      <div className="relative px-3 pt-3">
        <div className="w-6 h-6 rounded-full bg-white/30 mb-1.5" />
        <div className="w-12 h-1.5 bg-white/80 rounded mb-1" />
        <div className="w-8 h-0.5 bg-white/40 rounded mb-2" />
        <div className="flex gap-1">
          <div className="px-1.5 py-0.5 bg-white/20 rounded-full">
            <div className="w-4 h-0.5 bg-white/70 rounded" />
          </div>
          <div className="px-1.5 py-0.5 bg-white/20 rounded-full">
            <div className="w-3 h-0.5 bg-white/70 rounded" />
          </div>
        </div>
      </div>
    </div>
  )
  if (id === "business") return (
    <div className="h-20 rounded-lg overflow-hidden">
      <div className="h-8 bg-slate-900 px-2.5 flex items-center gap-1.5">
        <div className="w-4 h-4 rounded-sm bg-blue-500/50 shrink-0" />
        <div className="w-8 h-1 bg-white/60 rounded" />
        <div className="ml-auto flex gap-2">
          <div className="w-3 h-0.5 bg-white/30 rounded" />
          <div className="w-3 h-0.5 bg-white/30 rounded" />
          <div className="w-3 h-0.5 bg-white/30 rounded" />
        </div>
      </div>
      <div className="bg-white px-2.5 pt-1.5 space-y-1">
        <div className="w-16 h-1 bg-blue-600 rounded" />
        <div className="w-full h-0.5 bg-gray-100 rounded" />
        <div className="flex gap-1.5 mt-1">
          <div className="flex-1 h-4 bg-blue-50 border border-blue-100 rounded" />
          <div className="flex-1 h-4 bg-blue-50 border border-blue-100 rounded" />
          <div className="flex-1 h-4 bg-blue-50 border border-blue-100 rounded" />
        </div>
      </div>
    </div>
  )
  if (id === "developer") return (
    <div className="h-20 bg-[#0d1117] rounded-lg overflow-hidden">
      <div className="h-5 bg-[#161b22] border-b border-[#30363d] flex items-center px-2 gap-1">
        <div className="w-1.5 h-1.5 rounded-full bg-red-500/60" />
        <div className="w-1.5 h-1.5 rounded-full bg-yellow-500/60" />
        <div className="w-1.5 h-1.5 rounded-full bg-green-500/60" />
        <div className="ml-2 w-10 h-1 bg-[#30363d] rounded" />
      </div>
      <div className="px-2.5 pt-2 space-y-1.5">
        <div className="flex items-center gap-1">
          <div className="w-1.5 h-1.5 bg-emerald-400 rounded-sm shrink-0" />
          <div className="w-12 h-1 bg-emerald-400/70 rounded" />
        </div>
        <div className="w-20 h-0.5 bg-[#30363d] rounded" />
        <div className="flex gap-1">
          <div className="w-8 h-2 bg-emerald-500/15 border border-emerald-500/30 rounded" />
          <div className="w-6 h-2 bg-emerald-500/15 border border-emerald-500/30 rounded" />
          <div className="w-7 h-2 bg-emerald-500/15 border border-emerald-500/30 rounded" />
        </div>
      </div>
    </div>
  )
  if (id === "artist") return (
    <div className="h-20 bg-amber-50 rounded-lg overflow-hidden">
      <div className="px-3 pt-2.5">
        <div className="w-12 h-1.5 bg-amber-900/60 rounded mb-1" />
        <div className="w-7 h-0.5 bg-amber-400/60 rounded mb-2" />
        <div className="grid grid-cols-3 gap-0.5">
          <div className="h-6 bg-amber-200 rounded-sm" />
          <div className="h-6 bg-amber-300 rounded-sm" />
          <div className="h-6 bg-amber-100 rounded-sm" />
        </div>
      </div>
    </div>
  )
  if (id === "consultant") return (
    <div className="h-20 bg-stone-50 rounded-lg overflow-hidden">
      <div className="h-5 bg-white border-b border-stone-100 px-2 flex items-center justify-between">
        <div className="w-8 h-1 bg-stone-800 rounded" />
        <div className="w-6 h-2 bg-indigo-500 rounded-sm" />
      </div>
      <div className="px-2.5 pt-1.5 grid grid-cols-3 gap-1">
        <div className="col-span-2 space-y-1">
          <div className="w-full h-1 bg-stone-200 rounded" />
          <div className="w-3/4 h-0.5 bg-stone-100 rounded" />
        </div>
        <div className="bg-indigo-50 border border-indigo-100 rounded p-1 flex items-center justify-center">
          <div className="w-3 h-3 rounded-full bg-indigo-200" />
        </div>
      </div>
      <div className="px-2.5 pt-1 flex gap-1">
        <div className="flex-1 h-4 bg-white border border-stone-100 rounded" />
        <div className="flex-1 h-4 bg-white border border-stone-100 rounded" />
        <div className="flex-1 h-4 bg-white border border-stone-100 rounded" />
      </div>
    </div>
  )
  if (id === "founder") return (
    <div className="h-20 bg-[#080810] rounded-lg overflow-hidden relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-16 h-8 rounded-full opacity-20"
        style={{ background: "radial-gradient(ellipse, #10B981, transparent)" }} />
      <div className="px-2.5 pt-2.5 relative">
        <div className="w-14 h-1.5 bg-white/70 rounded mb-1" />
        <div className="w-8 h-0.5 bg-emerald-400/50 rounded mb-2" />
        <div className="flex gap-1">
          <div className="flex-1 h-5 bg-white/4 border border-white/8 rounded-md" />
          <div className="flex-1 h-5 bg-white/4 border border-white/8 rounded-md" />
          <div className="flex-1 h-5 bg-white/4 border border-white/8 rounded-md" />
        </div>
      </div>
    </div>
  )
  if (id === "photographer") return (
    <div className="h-20 bg-black rounded-lg overflow-hidden relative">
      <div className="absolute inset-0 grid grid-cols-3 grid-rows-2 gap-0.5 p-1">
        <div className="bg-zinc-800 rounded-sm row-span-2" />
        <div className="bg-zinc-700 rounded-sm" />
        <div className="bg-zinc-800 rounded-sm" />
        <div className="bg-zinc-600 rounded-sm" />
        <div className="bg-zinc-700 rounded-sm" />
      </div>
      <div className="absolute bottom-2 left-2">
        <div className="w-8 h-0.5 bg-white/30 rounded" />
      </div>
    </div>
  )
  if (id === "academic") return (
    <div className="h-20 bg-[#FAFAF8] rounded-lg overflow-hidden border border-stone-100">
      <div className="h-6 bg-white border-b border-stone-100 px-2.5 flex items-center gap-1.5">
        <div className="w-3 h-3 rounded-full bg-stone-200 shrink-0" />
        <div className="w-10 h-1 bg-stone-700 rounded" />
      </div>
      <div className="px-2.5 pt-2 space-y-1.5">
        <div className="flex items-start gap-1.5">
          <div className="w-3 h-0.5 bg-stone-300 mt-0.5 shrink-0" />
          <div className="flex-1 space-y-0.5">
            <div className="w-full h-0.5 bg-stone-300 rounded" />
            <div className="w-2/3 h-0.5 bg-stone-200 rounded" />
          </div>
        </div>
        <div className="flex items-start gap-1.5">
          <div className="w-3 h-0.5 bg-stone-300 mt-0.5 shrink-0" />
          <div className="flex-1 space-y-0.5">
            <div className="w-full h-0.5 bg-stone-300 rounded" />
            <div className="w-3/4 h-0.5 bg-stone-200 rounded" />
          </div>
        </div>
      </div>
    </div>
  )
  if (id === "video") return (
    <div className="h-20 bg-[#0A0A0A] rounded-lg overflow-hidden relative">
      <div className="h-5 border-b border-white/8 px-2 flex items-center gap-1.5">
        <div className="w-0.5 h-3 bg-red-500 rounded-sm shrink-0" />
        <div className="w-10 h-1 bg-white/50 rounded" />
      </div>
      <div className="p-2 grid grid-cols-2 gap-1.5">
        <div className="h-7 bg-zinc-800 rounded relative overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-3 h-3 rounded-full bg-white/20 flex items-center justify-center">
              <div className="w-0 h-0 border-t-[3px] border-b-[3px] border-l-[5px] border-t-transparent border-b-transparent border-l-white/60 ml-0.5" />
            </div>
          </div>
        </div>
        <div className="h-7 bg-zinc-900 rounded" />
      </div>
    </div>
  )
  if (id === "designer") return (
    <div className="h-20 bg-[#F7F7F5] rounded-lg overflow-hidden">
      <div className="h-5 bg-white border-b border-black/5 px-2 flex items-center justify-between">
        <div className="w-8 h-1 bg-black/70 rounded" />
        <div className="w-5 h-2 bg-violet-500 rounded-sm" />
      </div>
      <div className="p-1.5 grid grid-cols-3 grid-rows-2 gap-1">
        <div className="bg-white col-span-2 rounded-md border border-black/5" />
        <div className="bg-violet-50 border border-violet-100 rounded-md" />
        <div className="bg-white rounded-md border border-black/5" />
        <div className="bg-white rounded-md border border-black/5" />
        <div className="bg-white rounded-md border border-black/5" />
      </div>
    </div>
  )
  // agency
  return (
    <div className="h-20 bg-white rounded-lg overflow-hidden border border-black/8">
      <div className="h-6 border-b border-black/6 px-2.5 flex items-center justify-between">
        <div className="w-8 h-1 bg-black rounded" />
        <div className="w-6 h-2 bg-black rounded-full" />
      </div>
      <div className="px-2.5 pt-2 space-y-1">
        <div className="w-14 h-2 bg-black rounded" />
        <div className="w-10 h-1 bg-black/20 rounded" />
        <div className="flex gap-1 mt-1.5">
          <div className="flex-1 h-3 bg-black/6 border border-black/8 rounded-sm" />
          <div className="flex-1 h-3 bg-black/6 border border-black/8 rounded-sm" />
          <div className="flex-1 h-3 bg-black/6 border border-black/8 rounded-sm" />
        </div>
      </div>
    </div>
  )
}

const PRESET_COLORS = ["#4F46E5","#7C3AED","#DB2777","#DC2626","#EA580C","#16A34A","#0891B2","#374151"]
const STEPS = ["Profil", "Compétences", "URL", "Template"]

export default function OnboardingPage() {
  const router = useRouter()
  const { data: session, update } = useSession()
  const [step, setStep] = useState(0)
  const [isPending, startTransition] = useTransition()

  const [name, setName] = useState(session?.user?.name ?? "")
  const [profession, setProfession] = useState("")
  const [bio, setBio] = useState("")
  const [skills, setSkills] = useState<{ name: string; level: number }[]>([])
  const [skillInput, setSkillInput] = useState("")
  const [username, setUsername] = useState("")
  const [usernameStatus, setUsernameStatus] = useState<"idle"|"checking"|"available"|"taken"|"invalid">("idle")
  const [template, setTemplate] = useState("minimal")
  const [themeColor, setThemeColor] = useState("#4F46E5")

  useEffect(() => {
    const delay = username && username.length >= 3 ? 500 : 0
    const t = setTimeout(async () => {
      if (!username || username.length < 3) { setUsernameStatus("idle"); return }
      setUsernameStatus("checking")
      const r = await checkUsernameAvailability(username)
      setUsernameStatus(r.error ? "invalid" : r.available ? "available" : "taken")
    }, delay)
    return () => clearTimeout(t)
  }, [username])

  function addSkill() {
    if (!skillInput.trim()) return
    setSkills((p) => [...p, { name: skillInput.trim(), level: 80 }])
    setSkillInput("")
  }

  const canProceed = step === 0 ? name.trim().length >= 2
    : step === 1 ? true
    : step === 2 ? usernameStatus === "available"
    : true

  function handleSubmit() {
    startTransition(async () => {
      const result = await completeOnboardingAction({ profile: { name, profession, bio }, skills, username, template, themeColor, font: "inter" })
      if (result?.error) { toast.error(result.error); return }
      toast.success("Portfolio créé !")
      await update({ onboardingCompleted: true })
      router.push("/dashboard")
    })
  }

  return (
    <div className="min-h-screen bg-[#0A0A0F] flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(to right, rgba(255,255,255,0.02) 1px, transparent 1px),
                            linear-gradient(to bottom, rgba(255,255,255,0.02) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }} />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-125 h-125 rounded-full opacity-10 blur-[120px] pointer-events-none"
        style={{ background: "radial-gradient(circle, #6366f1, transparent)" }} />

      <div className="relative w-full max-w-lg">
        {/* Logo */}
        <div className="flex items-center justify-center gap-2.5 mb-10">
          <div className="w-8 h-8 rounded-xl bg-indigo-600 flex items-center justify-center shadow-[0_0_15px_rgba(99,102,241,0.5)]">
            <Zap className="w-4 h-4 text-white" />
          </div>
          <span className="font-bold text-white text-lg">Portflow</span>
        </div>

        {/* Step indicators */}
        <div className="flex items-center justify-center gap-1.5 mb-8">
          {STEPS.map((s, i) => (
            <div key={s} className="flex items-center gap-1.5">
              <div className={cn(
                "w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold transition-all duration-300",
                i < step  ? "bg-indigo-600 text-white" :
                i === step ? "bg-indigo-600 text-white ring-2 ring-indigo-400/40 ring-offset-2 ring-offset-[#0A0A0F]" :
                             "bg-white/8 text-white/25"
              )}>
                {i < step ? <Check className="w-3.5 h-3.5" /> : i + 1}
              </div>
              {i < STEPS.length - 1 && (
                <div className={cn("w-8 h-px transition-colors duration-300", i < step ? "bg-indigo-600" : "bg-white/10")} />
              )}
            </div>
          ))}
        </div>

        {/* Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -16 }}
            transition={{ duration: 0.18 }}
            className="bg-white/3 border border-white/8 rounded-2xl p-8"
          >
            {/* Step 0 */}
            {step === 0 && (
              <div className="space-y-5">
                <div>
                  <h2 className="text-xl font-bold text-white">Vos informations</h2>
                  <p className="text-sm text-white/35 mt-1">La base de votre portfolio</p>
                </div>
                <div className="space-y-1.5">
                  <Label className="text-white/40 text-xs">Nom d&apos;affichage *</Label>
                  <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Jean Dupont"
                    className="bg-white/5 border-white/8 text-white placeholder:text-white/20 focus-visible:ring-indigo-500" />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-white/40 text-xs">Profession</Label>
                  <Input value={profession} onChange={(e) => setProfession(e.target.value)} placeholder="Développeur Full-Stack"
                    className="bg-white/5 border-white/8 text-white placeholder:text-white/20 focus-visible:ring-indigo-500" />
                </div>
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <Label className="text-white/40 text-xs">Bio</Label>
                    <span className="text-xs text-white/20">{bio.length}/500</span>
                  </div>
                  <Textarea value={bio} onChange={(e) => setBio(e.target.value)}
                    placeholder="Parlez de vous en quelques mots..." rows={3} maxLength={500}
                    className="bg-white/5 border-white/8 text-white placeholder:text-white/20 focus-visible:ring-indigo-500 resize-none" />
                </div>
              </div>
            )}

            {/* Step 1 */}
            {step === 1 && (
              <div className="space-y-5">
                <div>
                  <h2 className="text-xl font-bold text-white">Vos compétences</h2>
                  <p className="text-sm text-white/35 mt-1">Optionnel — vous pouvez en ajouter plus tard</p>
                </div>
                <div className="flex gap-2">
                  <Input value={skillInput} onChange={(e) => setSkillInput(e.target.value)}
                    placeholder="React, Figma, Python..."
                    onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addSkill())}
                    className="bg-white/5 border-white/8 text-white placeholder:text-white/20 focus-visible:ring-indigo-500" />
                  <button type="button" onClick={addSkill}
                    className="w-10 h-10 rounded-xl bg-indigo-600 hover:bg-indigo-500 flex items-center justify-center shrink-0 transition-all">
                    <Plus className="w-4 h-4 text-white" />
                  </button>
                </div>
                <div className="flex flex-wrap gap-2 min-h-12">
                  {skills.length === 0 ? (
                    <p className="text-sm text-white/20 self-center">Aucune compétence ajoutée</p>
                  ) : skills.map((s, i) => (
                    <span key={i} className="inline-flex items-center gap-1.5 text-sm px-3 py-1.5 bg-indigo-500/15 text-indigo-300 rounded-lg border border-indigo-500/20">
                      {s.name}
                      <button onClick={() => setSkills((p) => p.filter((_, j) => j !== i))} className="text-indigo-400/60 hover:text-indigo-300">
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Step 2 */}
            {step === 2 && (
              <div className="space-y-5">
                <div>
                  <h2 className="text-xl font-bold text-white">Votre URL publique</h2>
                  <p className="text-sm text-white/35 mt-1">L&apos;adresse de votre portfolio</p>
                </div>
                <div className="space-y-2">
                  <Label className="text-white/40 text-xs">Nom d&apos;utilisateur *</Label>
                  <div className="flex items-center">
                    <span className="bg-white/5 border border-white/8 border-r-0 rounded-l-xl px-3 py-2.5 text-xs text-white/30 whitespace-nowrap">
                      portflow.site/
                    </span>
                    <Input value={username} onChange={(e) => setUsername(e.target.value.toLowerCase())}
                      placeholder="jean-dupont"
                      className="rounded-l-none bg-white/5 border-white/8 text-white placeholder:text-white/20 focus-visible:ring-indigo-500" />
                  </div>
                  <div className="text-xs h-4">
                    {usernameStatus === "checking" && <span className="text-white/30 flex items-center gap-1"><Loader2 className="w-3 h-3 animate-spin" />Vérification...</span>}
                    {usernameStatus === "available" && <span className="text-emerald-400 flex items-center gap-1"><Check className="w-3 h-3" />Disponible !</span>}
                    {usernameStatus === "taken" && <span className="text-red-400">Ce nom est déjà pris</span>}
                    {usernameStatus === "invalid" && <span className="text-red-400">3-30 caractères, lettres minuscules et tirets uniquement</span>}
                  </div>
                </div>
              </div>
            )}

            {/* Step 3 */}
            {step === 3 && (
              <div className="space-y-5">
                <div>
                  <h2 className="text-xl font-bold text-white">Choisissez un template</h2>
                  <p className="text-sm text-white/35 mt-1">Vous pourrez le changer à tout moment</p>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {TEMPLATES.map((t) => (
                    <button key={t.id} onClick={() => setTemplate(t.id)}
                      className={cn(
                        "p-3 rounded-xl border-2 text-left transition-all",
                        template === t.id ? "border-indigo-500 bg-indigo-500/10" : "border-white/8 bg-white/3 hover:border-white/20"
                      )}>
                      <div className="mb-2.5">
                        <TemplatePreview id={t.id} />
                      </div>
                      <p className="text-xs font-semibold text-white/80">{t.name}</p>
                      <p className="text-[10px] text-white/30 mt-0.5">{t.desc}</p>
                      {template === t.id && <div className="w-1.5 h-1.5 rounded-full bg-indigo-400 mt-1.5" />}
                    </button>
                  ))}
                </div>
                <div className="space-y-2">
                  <Label className="text-white/40 text-xs">Couleur principale</Label>
                  <div className="flex items-center gap-2 flex-wrap">
                    {PRESET_COLORS.map((c) => (
                      <button key={c} onClick={() => setThemeColor(c)}
                        className={cn("w-7 h-7 rounded-full border-2 transition-all hover:scale-110",
                          themeColor === c ? "border-white scale-110" : "border-transparent")}
                        style={{ backgroundColor: c }} />
                    ))}
                    <input type="color" value={themeColor} onChange={(e) => setThemeColor(e.target.value)}
                      className="w-7 h-7 rounded-full cursor-pointer border border-white/20 bg-transparent" />
                    <span className="text-xs font-mono text-white/30">{themeColor}</span>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Nav */}
        <div className="flex items-center justify-between mt-5">
          <button onClick={() => setStep((s) => s - 1)} disabled={step === 0}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-white/10 text-white/40 hover:text-white hover:border-white/20 text-sm font-medium transition-all disabled:opacity-20 disabled:cursor-not-allowed">
            <ChevronLeft className="w-4 h-4" /> Précédent
          </button>

          {step < STEPS.length - 1 ? (
            <button onClick={() => setStep((s) => s + 1)} disabled={!canProceed}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold transition-all disabled:opacity-30 disabled:cursor-not-allowed shadow-[0_0_20px_rgba(99,102,241,0.3)]">
              Suivant <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <button onClick={handleSubmit} disabled={isPending}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold transition-all disabled:opacity-50 shadow-[0_0_20px_rgba(99,102,241,0.3)]">
              {isPending && <Loader2 className="w-4 h-4 animate-spin" />}
              Créer mon portfolio
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
