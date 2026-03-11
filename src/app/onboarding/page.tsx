"use client"

import { useState, useTransition, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useSession } from "next-auth/react"
import { motion, AnimatePresence } from "framer-motion"
import { completeOnboardingAction, checkUsernameAvailability } from "@/actions/profile"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { toast } from "sonner"
import { Check, ChevronRight, ChevronLeft, Loader2, Plus, X } from "lucide-react"
import { cn } from "@/lib/utils"

const TEMPLATES = [
  { id: "minimal", name: "Minimal", desc: "Épuré et professionnel", color: "from-gray-50 to-white" },
  { id: "creative", name: "Créatif", desc: "Couleurs vives et animations", color: "from-purple-50 to-pink-50" },
  { id: "business", name: "Business", desc: "Formel et sérieux", color: "from-blue-50 to-indigo-50" },
  { id: "developer", name: "Développeur", desc: "Terminal et code", color: "from-gray-900 to-gray-800 text-white" },
  { id: "artist", name: "Artiste", desc: "Galerie visuelle", color: "from-amber-50 to-orange-50" },
]

const STEPS = ["Profil", "Compétences", "Username", "Template"]

export default function OnboardingPage() {
  const router = useRouter()
  const { update } = useSession()
  const [step, setStep] = useState(0)
  const [isPending, startTransition] = useTransition()

  // Step 1 — Profile
  const [name, setName] = useState("")
  const [profession, setProfession] = useState("")
  const [bio, setBio] = useState("")

  // Step 2 — Skills
  const [skills, setSkills] = useState<{ name: string; level: number }[]>([])
  const [skillInput, setSkillInput] = useState("")

  // Step 3 — Username
  const [username, setUsername] = useState("")
  const [usernameStatus, setUsernameStatus] = useState<"idle" | "checking" | "available" | "taken" | "invalid">("idle")

  // Step 4 — Template
  const [template, setTemplate] = useState("minimal")
  const [themeColor, setThemeColor] = useState("#4F46E5")

  useEffect(() => {
    if (!username || username.length < 3) {
      setUsernameStatus("idle")
      return
    }
    setUsernameStatus("checking")
    const timer = setTimeout(async () => {
      const result = await checkUsernameAvailability(username)
      if (result.error) {
        setUsernameStatus("invalid")
      } else {
        setUsernameStatus(result.available ? "available" : "taken")
      }
    }, 500)
    return () => clearTimeout(timer)
  }, [username])

  function addSkill() {
    if (!skillInput.trim()) return
    setSkills((prev) => [...prev, { name: skillInput.trim(), level: 80 }])
    setSkillInput("")
  }

  function removeSkill(index: number) {
    setSkills((prev) => prev.filter((_, i) => i !== index))
  }

  function canProceed() {
    if (step === 0) return name.trim().length >= 2
    if (step === 1) return true
    if (step === 2) return usernameStatus === "available"
    if (step === 3) return true
    return false
  }

  function handleSubmit() {
    startTransition(async () => {
      const result = await completeOnboardingAction({
        profile: { name, profession, bio },
        skills,
        username,
        template,
        themeColor,
        font: "inter",
      })
      if (result?.error) {
        toast.error(result.error)
        return
      }
      toast.success("Portfolio créé !")
      // Rafraîchir le JWT pour que onboardingCompleted = true
      await update({ onboardingCompleted: true })
      router.push("/dashboard")
    })
  }

  const progress = ((step + 1) / STEPS.length) * 100

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-white dark:from-gray-900 dark:to-gray-800">
      <div className="max-w-2xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Créons votre portfolio
          </h1>
          <p className="text-muted-foreground mt-2">
            Étape {step + 1} sur {STEPS.length} — {STEPS[step]}
          </p>
          <Progress value={progress} className="mt-4 h-2" />
        </div>

        {/* Step indicators */}
        <div className="flex items-center justify-center gap-2 mb-8">
          {STEPS.map((s, i) => (
            <div key={s} className="flex items-center gap-2">
              <div
                className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-all",
                  i < step
                    ? "bg-indigo-600 text-white"
                    : i === step
                    ? "bg-indigo-600 text-white ring-4 ring-indigo-200"
                    : "bg-gray-200 text-gray-500 dark:bg-gray-700"
                )}
              >
                {i < step ? <Check className="w-4 h-4" /> : i + 1}
              </div>
              {i < STEPS.length - 1 && (
                <div className={cn("w-8 h-0.5", i < step ? "bg-indigo-600" : "bg-gray-200")} />
              )}
            </div>
          ))}
        </div>

        {/* Steps */}
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.2 }}
            className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border p-8"
          >
            {/* Step 0 — Profile */}
            {step === 0 && (
              <div className="space-y-4">
                <h2 className="text-xl font-semibold">Vos informations</h2>
                <div className="space-y-2">
                  <Label>Nom complet *</Label>
                  <Input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Jean Dupont"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Profession</Label>
                  <Input
                    value={profession}
                    onChange={(e) => setProfession(e.target.value)}
                    placeholder="Développeur Full-Stack"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Bio</Label>
                  <Textarea
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    placeholder="Parlez de vous en quelques mots..."
                    rows={4}
                    maxLength={500}
                  />
                  <p className="text-xs text-muted-foreground text-right">{bio.length}/500</p>
                </div>
              </div>
            )}

            {/* Step 1 — Skills */}
            {step === 1 && (
              <div className="space-y-4">
                <h2 className="text-xl font-semibold">Vos compétences</h2>
                <p className="text-sm text-muted-foreground">Ajoutez vos compétences techniques et créatives</p>
                <div className="flex gap-2">
                  <Input
                    value={skillInput}
                    onChange={(e) => setSkillInput(e.target.value)}
                    placeholder="React, Figma, Python..."
                    onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addSkill())}
                  />
                  <Button type="button" onClick={addSkill} size="icon">
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
                <div className="flex flex-wrap gap-2 min-h-[60px]">
                  {skills.map((skill, i) => (
                    <Badge key={i} variant="secondary" className="px-3 py-1 text-sm gap-1">
                      {skill.name}
                      <button onClick={() => removeSkill(i)}>
                        <X className="w-3 h-3" />
                      </button>
                    </Badge>
                  ))}
                  {skills.length === 0 && (
                    <p className="text-sm text-muted-foreground">Aucune compétence ajoutée</p>
                  )}
                </div>
              </div>
            )}

            {/* Step 2 — Username */}
            {step === 2 && (
              <div className="space-y-4">
                <h2 className="text-xl font-semibold">Choisissez votre URL</h2>
                <p className="text-sm text-muted-foreground">
                  Votre portfolio sera accessible à cette adresse
                </p>
                <div className="space-y-2">
                  <Label>Nom d'utilisateur *</Label>
                  <div className="flex items-center gap-0">
                    <span className="bg-muted border border-r-0 rounded-l-md px-3 py-2 text-sm text-muted-foreground whitespace-nowrap">
                      portflow.site/
                    </span>
                    <Input
                      value={username}
                      onChange={(e) => setUsername(e.target.value.toLowerCase())}
                      placeholder="jean-dupont"
                      className="rounded-l-none"
                    />
                  </div>
                  <div className="text-sm">
                    {usernameStatus === "checking" && (
                      <span className="text-muted-foreground flex items-center gap-1">
                        <Loader2 className="w-3 h-3 animate-spin" /> Vérification...
                      </span>
                    )}
                    {usernameStatus === "available" && (
                      <span className="text-green-600 flex items-center gap-1">
                        <Check className="w-3 h-3" /> Disponible !
                      </span>
                    )}
                    {usernameStatus === "taken" && (
                      <span className="text-destructive">Ce nom est déjà pris</span>
                    )}
                    {usernameStatus === "invalid" && (
                      <span className="text-destructive">3-30 caractères, lettres minuscules et tirets uniquement</span>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Step 3 — Template */}
            {step === 3 && (
              <div className="space-y-4">
                <h2 className="text-xl font-semibold">Choisissez un template</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {TEMPLATES.map((t) => (
                    <button
                      key={t.id}
                      onClick={() => setTemplate(t.id)}
                      className={cn(
                        "p-4 rounded-xl border-2 text-left transition-all",
                        template === t.id
                          ? "border-indigo-600 bg-indigo-50 dark:bg-indigo-950"
                          : "border-gray-200 hover:border-gray-300 dark:border-gray-700"
                      )}
                    >
                      <div className={cn("h-16 rounded-lg mb-3 bg-gradient-to-br", t.color)} />
                      <div className="font-medium text-sm">{t.name}</div>
                      <div className="text-xs text-muted-foreground">{t.desc}</div>
                      {template === t.id && (
                        <Check className="w-4 h-4 text-indigo-600 mt-2" />
                      )}
                    </button>
                  ))}
                </div>
                <div className="space-y-2">
                  <Label>Couleur principale</Label>
                  <div className="flex items-center gap-3">
                    <input
                      type="color"
                      value={themeColor}
                      onChange={(e) => setThemeColor(e.target.value)}
                      className="w-10 h-10 rounded cursor-pointer border"
                    />
                    <span className="text-sm font-mono">{themeColor}</span>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Navigation */}
        <div className="flex justify-between mt-6">
          <Button
            variant="outline"
            onClick={() => setStep((s) => s - 1)}
            disabled={step === 0}
          >
            <ChevronLeft className="w-4 h-4 mr-1" />
            Précédent
          </Button>

          {step < STEPS.length - 1 ? (
            <Button
              onClick={() => setStep((s) => s + 1)}
              disabled={!canProceed()}
              className="bg-indigo-600 hover:bg-indigo-700"
            >
              Suivant
              <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          ) : (
            <Button
              onClick={handleSubmit}
              disabled={isPending}
              className="bg-indigo-600 hover:bg-indigo-700"
            >
              {isPending ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : null}
              Créer mon portfolio
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}
