"use client"

import { useState, useTransition } from "react"
import { updatePortfolioDesign } from "@/actions/profile"
import type { Portfolio, User, Project, Skill, Experience } from "@/db/schema"
import { PortfolioTemplate } from "@/components/templates"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { toast } from "sonner"
import { Loader2, Eye, Save, X, AlignLeft, AlignCenter, Type, Maximize2, Circle, Square } from "lucide-react"
import { cn } from "@/lib/utils"

type DesignOptions = {
  fontSize: "sm" | "md" | "lg"
  textAlign: "left" | "center"
  spacing: "compact" | "normal" | "spacious"
  borderRadius: "sharp" | "rounded" | "pill"
  showDividers: boolean
}

const DEFAULT_DESIGN: DesignOptions = {
  fontSize: "md", textAlign: "left", spacing: "normal",
  borderRadius: "rounded", showDividers: true,
}

const TEMPLATES = [
  { id: "minimal",   name: "Minimal",    emoji: "✦", desc: "Épuré, typographique" },
  { id: "creative",  name: "Créatif",    emoji: "✿", desc: "Couleurs, animations" },
  { id: "business",  name: "Business",   emoji: "◈", desc: "Professionnel" },
  { id: "developer", name: "Dev",        emoji: "</>", desc: "Sombre, moderne" },
  { id: "artist",    name: "Artiste",    emoji: "◎", desc: "Galerie, cinéma" },
]

const FONTS = [
  { id: "inter",   name: "Inter",   preview: "Aa", style: "font-sans" },
  { id: "poppins", name: "Poppins", preview: "Aa", style: "font-sans" },
  { id: "outfit",  name: "Outfit",  preview: "Aa", style: "font-sans" },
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
  const [template, setTemplate]     = useState(portfolio.template)
  const [themeColor, setThemeColor] = useState(portfolio.themeColor)
  const [font, setFont]             = useState(portfolio.font)
  const [sections, setSections]     = useState(portfolio.sectionsVisible as {
    projects: boolean; skills: boolean; experience: boolean; contact: boolean
  })
  const [design, setDesign] = useState<DesignOptions>({
    ...DEFAULT_DESIGN,
    ...(portfolio.designOptions as Partial<DesignOptions> ?? {}),
  })
  const [showPreview, setShowPreview] = useState(false)
  const [isPending, startTransition]  = useTransition()

  const previewData = {
    user,
    portfolio: {
      ...portfolio, template, themeColor, font,
      sectionsVisible: sections, designOptions: design,
    },
    projects, skills, experiences,
  }

  function handleSave() {
    startTransition(async () => {
      const result = await updatePortfolioDesign({
        template, themeColor, font, sectionsVisible: sections, designOptions: design,
      })
      if (result?.error) toast.error(result.error)
      else toast.success("Design enregistré !")
    })
  }

  function setD<K extends keyof DesignOptions>(key: K, val: DesignOptions[K]) {
    setDesign(d => ({ ...d, [key]: val }))
  }

  return (
    <div className="space-y-5">
      <Tabs defaultValue="template">
        <TabsList className="bg-white/5 border border-white/8 p-1 rounded-xl flex-wrap h-auto gap-1">
          {[
            { id: "template", label: "Template" },
            { id: "theme",    label: "Thème & Police" },
            { id: "layout",   label: "Mise en page" },
            { id: "sections", label: "Sections" },
          ].map((tab) => (
            <TabsTrigger key={tab.id} value={tab.id}
              className="rounded-lg data-[state=active]:bg-white/10 data-[state=active]:text-white text-white/40 text-sm">
              {tab.label}
            </TabsTrigger>
          ))}
        </TabsList>

        {/* ── Templates ── */}
        <TabsContent value="template" className="mt-4">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
            {TEMPLATES.map((t) => (
              <button key={t.id} onClick={() => setTemplate(t.id)}
                className={cn(
                  "p-4 rounded-xl border-2 flex flex-col items-center gap-2 transition-all text-center",
                  template === t.id ? "border-indigo-500 bg-indigo-500/10" : "border-white/8 hover:border-white/20 bg-white/3"
                )}>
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

        {/* ── Thème & Police ── */}
        <TabsContent value="theme" className="mt-4 space-y-5">
          {/* Couleur */}
          <div className="bg-white/3 border border-white/6 rounded-2xl p-6 space-y-4">
            <p className="text-sm font-semibold text-white/50">Couleur principale</p>
            <div className="flex flex-wrap gap-2.5">
              {PRESET_COLORS.map((c) => (
                <button key={c} onClick={() => setThemeColor(c)}
                  className={cn("w-8 h-8 rounded-full border-2 transition-all hover:scale-110",
                    themeColor === c ? "border-white scale-110" : "border-transparent")}
                  style={{ backgroundColor: c }} />
              ))}
            </div>
            <div className="flex items-center gap-3 pt-1">
              <input type="color" value={themeColor} onChange={e => setThemeColor(e.target.value)}
                className="w-10 h-10 rounded-xl cursor-pointer border border-white/10 bg-transparent" />
              <span className="text-sm font-mono text-white/60">{themeColor}</span>
              <div className="w-6 h-6 rounded-lg" style={{ backgroundColor: themeColor }} />
            </div>
          </div>

          {/* Police */}
          <div className="bg-white/3 border border-white/6 rounded-2xl p-6 space-y-3">
            <div className="flex items-center gap-2 mb-1">
              <Type className="w-4 h-4 text-white/30" />
              <p className="text-sm font-semibold text-white/50">Police</p>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {FONTS.map((f) => (
                <button key={f.id} onClick={() => setFont(f.id)}
                  className={cn("p-4 rounded-xl border-2 text-center transition-all",
                    font === f.id ? "border-indigo-500 bg-indigo-500/10" : "border-white/8 bg-white/3 hover:border-white/20"
                  )}>
                  <p className="text-2xl font-bold text-white/60">{f.preview}</p>
                  <p className="text-xs text-white/40 mt-1">{f.name}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Taille de police */}
          <div className="bg-white/3 border border-white/6 rounded-2xl p-6 space-y-3">
            <div className="flex items-center gap-2 mb-1">
              <Type className="w-4 h-4 text-white/30" />
              <p className="text-sm font-semibold text-white/50">Taille du texte</p>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {([
                { id: "sm", label: "Compact",  preview: "aA" },
                { id: "md", label: "Normal",   preview: "aA" },
                { id: "lg", label: "Large",    preview: "aA" },
              ] as const).map((s) => (
                <button key={s.id} onClick={() => setD("fontSize", s.id)}
                  className={cn("p-4 rounded-xl border-2 text-center transition-all",
                    design.fontSize === s.id ? "border-indigo-500 bg-indigo-500/10" : "border-white/8 bg-white/3 hover:border-white/20"
                  )}>
                  <p className={cn("font-bold text-white/60 mb-1",
                    s.id === "sm" ? "text-base" : s.id === "md" ? "text-xl" : "text-2xl"
                  )}>{s.preview}</p>
                  <p className="text-xs text-white/40">{s.label}</p>
                </button>
              ))}
            </div>
          </div>
        </TabsContent>

        {/* ── Mise en page ── */}
        <TabsContent value="layout" className="mt-4 space-y-5">

          {/* Alignement */}
          <div className="bg-white/3 border border-white/6 rounded-2xl p-6 space-y-3">
            <div className="flex items-center gap-2 mb-1">
              <AlignLeft className="w-4 h-4 text-white/30" />
              <p className="text-sm font-semibold text-white/50">Alignement du texte</p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {([
                { id: "left",   label: "Gauche",  icon: AlignLeft },
                { id: "center", label: "Centré",  icon: AlignCenter },
              ] as const).map(({ id, label, icon: Icon }) => (
                <button key={id} onClick={() => setD("textAlign", id)}
                  className={cn(
                    "flex items-center gap-3 p-4 rounded-xl border-2 transition-all",
                    design.textAlign === id ? "border-indigo-500 bg-indigo-500/10" : "border-white/8 bg-white/3 hover:border-white/20"
                  )}>
                  <Icon className={cn("w-5 h-5 shrink-0", design.textAlign === id ? "text-indigo-400" : "text-white/30")} />
                  <div className="text-left">
                    <p className="text-xs font-semibold text-white/70">{label}</p>
                    <div className={cn("mt-1.5 space-y-1", id === "center" && "flex flex-col items-center")}>
                      <div className="h-1 bg-white/20 rounded-full w-12" />
                      <div className="h-1 bg-white/10 rounded-full w-8" />
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Espacement */}
          <div className="bg-white/3 border border-white/6 rounded-2xl p-6 space-y-3">
            <div className="flex items-center gap-2 mb-1">
              <Maximize2 className="w-4 h-4 text-white/30" />
              <p className="text-sm font-semibold text-white/50">Espacement des sections</p>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {([
                { id: "compact",   label: "Compact",   bars: [2, 2, 2] },
                { id: "normal",    label: "Normal",    bars: [2, 3, 2] },
                { id: "spacious",  label: "Aéré",      bars: [2, 5, 2] },
              ] as const).map((s) => (
                <button key={s.id} onClick={() => setD("spacing", s.id)}
                  className={cn("p-4 rounded-xl border-2 text-center transition-all",
                    design.spacing === s.id ? "border-indigo-500 bg-indigo-500/10" : "border-white/8 bg-white/3 hover:border-white/20"
                  )}>
                  <div className="flex flex-col items-center gap-0.5 mb-2">
                    {s.bars.map((h, i) => (
                      <div key={i} className="w-8 bg-white/20 rounded-full" style={{ height: h * 2 }} />
                    ))}
                  </div>
                  <p className="text-xs text-white/50">{s.label}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Bordures */}
          <div className="bg-white/3 border border-white/6 rounded-2xl p-6 space-y-3">
            <div className="flex items-center gap-2 mb-1">
              <Square className="w-4 h-4 text-white/30" />
              <p className="text-sm font-semibold text-white/50">Style des coins</p>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {([
                { id: "sharp",   label: "Carré",   radius: "0px" },
                { id: "rounded", label: "Arrondi",  radius: "12px" },
                { id: "pill",    label: "Doux",     radius: "999px" },
              ] as const).map((r) => (
                <button key={r.id} onClick={() => setD("borderRadius", r.id)}
                  className={cn("p-4 rounded-xl border-2 text-center transition-all",
                    design.borderRadius === r.id ? "border-indigo-500 bg-indigo-500/10" : "border-white/8 bg-white/3 hover:border-white/20"
                  )}>
                  <div className="flex justify-center mb-2">
                    <div className="w-10 h-6 border-2 border-white/30"
                      style={{ borderRadius: r.radius }} />
                  </div>
                  <p className="text-xs text-white/50">{r.label}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Séparateurs */}
          <div className="bg-white/3 border border-white/6 rounded-2xl p-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-white/5 flex items-center justify-center">
                  <Circle className="w-4 h-4 text-white/30" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white/70">Séparateurs de sections</p>
                  <p className="text-xs text-white/25 mt-0.5">Lignes entre les sections</p>
                </div>
              </div>
              <Switch
                checked={design.showDividers}
                onCheckedChange={v => setD("showDividers", v)}
                className="data-[state=checked]:bg-indigo-600"
              />
            </div>
          </div>
        </TabsContent>

        {/* ── Sections ── */}
        <TabsContent value="sections" className="mt-4">
          <div className="bg-white/3 border border-white/6 rounded-2xl p-6 space-y-4">
            <p className="text-sm font-semibold text-white/50">Sections visibles</p>
            {(Object.entries(sections) as [keyof typeof sections, boolean][]).map(([key, val]) => (
              <div key={key} className="flex items-center justify-between py-1.5 border-b border-white/4 last:border-0">
                <div>
                  <Label className="text-white/70 text-sm font-medium">
                    {key === "projects" ? "Projets" : key === "skills" ? "Compétences" : key === "experience" ? "Expérience" : "Contact"}
                  </Label>
                  <p className="text-xs text-white/25 mt-0.5">
                    {key === "projects" ? "Vos réalisations et travaux"
                      : key === "skills" ? "Vos compétences et niveaux"
                      : key === "experience" ? "Votre parcours professionnel"
                      : "Vos coordonnées"}
                  </p>
                </div>
                <Switch checked={val} onCheckedChange={checked => setSections(s => ({ ...s, [key]: checked }))}
                  className="data-[state=checked]:bg-indigo-600" />
              </div>
            ))}
          </div>
        </TabsContent>
      </Tabs>

      {/* Actions */}
      <div className="flex gap-3">
        <button onClick={() => setShowPreview(!showPreview)}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-white/10 text-white/60 hover:text-white hover:border-white/20 text-sm font-medium transition-all">
          {showPreview ? <X className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          {showPreview ? "Fermer" : "Prévisualiser"}
        </button>
        <button onClick={handleSave} disabled={isPending}
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold transition-all disabled:opacity-50 shadow-[0_0_20px_rgba(99,102,241,0.3)]">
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
          <div className="overflow-auto max-h-[600px]"
            style={{ transform: "scale(0.75)", transformOrigin: "top left", width: "133%", height: "133%" }}>
            <PortfolioTemplate data={previewData} />
          </div>
        </div>
      )}
    </div>
  )
}
