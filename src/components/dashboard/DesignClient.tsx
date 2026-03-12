"use client"

import { useState, useTransition } from "react"
import { updatePortfolioDesign } from "@/actions/profile"
import type { Portfolio, User, Project, Skill, Experience } from "@/db/schema"
import { PortfolioTemplate } from "@/components/templates"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { toast } from "sonner"
import { Loader2, Eye, Save, X } from "lucide-react"
import { cn } from "@/lib/utils"

const TEMPLATES = [
  { id: "minimal", name: "Minimal", emoji: "✦", desc: "Épuré, typographique" },
  { id: "creative", name: "Créatif", emoji: "✿", desc: "Couleurs, animations" },
  { id: "business", name: "Business", emoji: "◈", desc: "Professionnel" },
  { id: "developer", name: "Dev", emoji: "</>", desc: "Terminal, code" },
  { id: "artist", name: "Artiste", emoji: "◎", desc: "Galerie, cinéma" },
]

const FONTS = [
  { id: "inter", name: "Inter", preview: "Aa" },
  { id: "poppins", name: "Poppins", preview: "Aa" },
  { id: "outfit", name: "Outfit", preview: "Aa" },
]

const PRESET_COLORS = [
  "#4F46E5", "#7C3AED", "#DB2777", "#DC2626",
  "#EA580C", "#16A34A", "#0891B2", "#1D4ED8",
  "#374151", "#9333EA", "#059669", "#B45309",
]

interface DesignClientProps {
  portfolio: Portfolio
  user: User
  projects: Project[]
  skills: Skill[]
  experiences: Experience[]
}

export function DesignClient({ portfolio, user, projects, skills, experiences }: DesignClientProps) {
  const [template, setTemplate] = useState(portfolio.template)
  const [themeColor, setThemeColor] = useState(portfolio.themeColor)
  const [font, setFont] = useState(portfolio.font)
  const [sections, setSections] = useState(portfolio.sectionsVisible as {
    projects: boolean; skills: boolean; experience: boolean; contact: boolean
  })
  const [showPreview, setShowPreview] = useState(false)
  const [isPending, startTransition] = useTransition()

  const previewData = {
    user,
    portfolio: { ...portfolio, template, themeColor, font, sectionsVisible: sections },
    projects, skills, experiences,
  }

  function handleSave() {
    startTransition(async () => {
      const result = await updatePortfolioDesign({ template, themeColor, font, sectionsVisible: sections })
      if (result?.error) toast.error(result.error)
      else toast.success("Design enregistré !")
    })
  }

  return (
    <div className="space-y-5">
      <Tabs defaultValue="template">
        <TabsList className="bg-white/5 border border-white/8 p-1 rounded-xl">
          {["template", "theme", "sections"].map((tab) => (
            <TabsTrigger key={tab} value={tab}
              className="rounded-lg data-[state=active]:bg-white/10 data-[state=active]:text-white text-white/40 text-sm capitalize">
              {tab === "template" ? "Template" : tab === "theme" ? "Thème" : "Sections"}
            </TabsTrigger>
          ))}
        </TabsList>

        {/* Templates */}
        <TabsContent value="template" className="mt-4">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
            {TEMPLATES.map((t) => (
              <button key={t.id} onClick={() => setTemplate(t.id)}
                className={cn(
                  "p-4 rounded-xl border-2 flex flex-col items-center gap-2 transition-all text-center",
                  template === t.id
                    ? "border-indigo-500 bg-indigo-500/10"
                    : "border-white/8 hover:border-white/20 bg-white/3"
                )}
              >
                <span className="text-2xl">{t.emoji}</span>
                <div>
                  <p className="text-xs font-semibold text-white/80">{t.name}</p>
                  <p className="text-[10px] text-white/30 mt-0.5">{t.desc}</p>
                </div>
                {template === t.id && <div className="w-1.5 h-1.5 rounded-full bg-indigo-400" />}
              </button>
            ))}
          </div>
        </TabsContent>

        {/* Theme */}
        <TabsContent value="theme" className="mt-4 space-y-5">
          <div className="bg-white/3 border border-white/6 rounded-2xl p-6 space-y-4">
            <p className="text-sm font-semibold text-white/50">Couleur principale</p>
            <div className="flex flex-wrap gap-2.5">
              {PRESET_COLORS.map((c) => (
                <button key={c} onClick={() => setThemeColor(c)}
                  className={cn("w-8 h-8 rounded-full border-2 transition-all hover:scale-110",
                    themeColor === c ? "border-white scale-110" : "border-transparent")}
                  style={{ backgroundColor: c }}
                />
              ))}
            </div>
            <div className="flex items-center gap-3 pt-1">
              <input type="color" value={themeColor} onChange={(e) => setThemeColor(e.target.value)}
                className="w-10 h-10 rounded-xl cursor-pointer border border-white/10 bg-transparent" />
              <span className="text-sm font-mono text-white/60">{themeColor}</span>
              <div className="w-6 h-6 rounded-lg" style={{ backgroundColor: themeColor }} />
            </div>
          </div>

          <div className="bg-white/3 border border-white/6 rounded-2xl p-6 space-y-3">
            <p className="text-sm font-semibold text-white/50">Police</p>
            <div className="grid grid-cols-3 gap-3">
              {FONTS.map((f) => (
                <button key={f.id} onClick={() => setFont(f.id)}
                  className={cn("p-4 rounded-xl border-2 text-center transition-all",
                    font === f.id ? "border-indigo-500 bg-indigo-500/10" : "border-white/8 bg-white/3 hover:border-white/20"
                  )}
                >
                  <p className="text-2xl font-bold text-white/60">{f.preview}</p>
                  <p className="text-xs text-white/40 mt-1">{f.name}</p>
                </button>
              ))}
            </div>
          </div>
        </TabsContent>

        {/* Sections */}
        <TabsContent value="sections" className="mt-4">
          <div className="bg-white/3 border border-white/6 rounded-2xl p-6 space-y-4">
            <p className="text-sm font-semibold text-white/50">Sections visibles</p>
            {(Object.entries(sections) as [keyof typeof sections, boolean][]).map(([key, val]) => (
              <div key={key} className="flex items-center justify-between py-1">
                <Label className="text-white/60 text-sm capitalize">
                  {key === "projects" ? "Projets" : key === "skills" ? "Compétences" : key === "experience" ? "Expérience" : "Contact"}
                </Label>
                <Switch checked={val} onCheckedChange={(checked) => setSections((s) => ({ ...s, [key]: checked }))}
                  className="data-[state=checked]:bg-indigo-600" />
              </div>
            ))}
          </div>
        </TabsContent>
      </Tabs>

      {/* Actions */}
      <div className="flex gap-3">
        <button onClick={() => setShowPreview(!showPreview)}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-white/10 text-white/60 hover:text-white hover:border-white/20 text-sm font-medium transition-all"
        >
          {showPreview ? <X className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          {showPreview ? "Fermer" : "Prévisualiser"}
        </button>
        <button onClick={handleSave} disabled={isPending}
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold transition-all disabled:opacity-50 shadow-[0_0_20px_rgba(99,102,241,0.3)]"
        >
          {isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
          Enregistrer
        </button>
      </div>

      {/* Live Preview */}
      {showPreview && (
        <div className="border border-white/10 rounded-2xl overflow-hidden shadow-2xl">
          <div className="bg-white/5 border-b border-white/8 px-4 py-2.5 flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500/60" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
            <div className="w-3 h-3 rounded-full bg-green-500/60" />
            <span className="ml-2 text-xs text-white/30 font-mono">portflow.site/{portfolio.username}</span>
          </div>
          <div className="overflow-auto max-h-[600px]" style={{ transform: "scale(0.75)", transformOrigin: "top left", width: "133%", height: "133%" }}>
            <PortfolioTemplate data={previewData} />
          </div>
        </div>
      )}
    </div>
  )
}
