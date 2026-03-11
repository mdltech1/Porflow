"use client"

import { useState, useTransition } from "react"
import { updatePortfolioDesign } from "@/actions/profile"
import type { Portfolio, User, Project, Skill, Experience } from "@/db/schema"
import { PortfolioTemplate } from "@/components/templates"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { toast } from "sonner"
import { Loader2, Eye, Save } from "lucide-react"
import { cn } from "@/lib/utils"

const TEMPLATES = [
  { id: "minimal", name: "Minimal", emoji: "✦" },
  { id: "creative", name: "Créatif", emoji: "✿" },
  { id: "business", name: "Business", emoji: "◈" },
  { id: "developer", name: "Dev", emoji: "</>" },
  { id: "artist", name: "Artiste", emoji: "◎" },
]

const FONTS = [
  { id: "inter", name: "Inter", style: "font-sans" },
  { id: "poppins", name: "Poppins", style: "font-sans" },
  { id: "outfit", name: "Outfit", style: "font-sans" },
]

const PRESET_COLORS = [
  "#4F46E5", "#7C3AED", "#DB2777", "#DC2626",
  "#EA580C", "#CA8A04", "#16A34A", "#0891B2",
  "#0284C7", "#1D4ED8", "#374151", "#111827",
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
    projects,
    skills,
    experiences,
  }

  function handleSave() {
    startTransition(async () => {
      const result = await updatePortfolioDesign({ template, themeColor, font, sectionsVisible: sections })
      if (result?.error) toast.error(result.error)
      else toast.success("Design enregistré !")
    })
  }

  return (
    <div className="space-y-6">
      <Tabs defaultValue="template">
        <TabsList>
          <TabsTrigger value="template">Template</TabsTrigger>
          <TabsTrigger value="theme">Thème</TabsTrigger>
          <TabsTrigger value="sections">Sections</TabsTrigger>
        </TabsList>

        {/* Template */}
        <TabsContent value="template" className="mt-4">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
            {TEMPLATES.map((t) => (
              <button
                key={t.id}
                onClick={() => setTemplate(t.id)}
                className={cn(
                  "p-4 rounded-xl border-2 flex flex-col items-center gap-2 transition-all hover:border-indigo-300",
                  template === t.id
                    ? "border-indigo-600 bg-indigo-50 dark:bg-indigo-950"
                    : "border-gray-200 dark:border-gray-700"
                )}
              >
                <span className="text-2xl">{t.emoji}</span>
                <span className="text-sm font-medium">{t.name}</span>
              </button>
            ))}
          </div>
        </TabsContent>

        {/* Theme */}
        <TabsContent value="theme" className="mt-4 space-y-6">
          <Card>
            <CardHeader><CardTitle className="text-base">Couleur principale</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-wrap gap-2">
                {PRESET_COLORS.map((c) => (
                  <button
                    key={c}
                    onClick={() => setThemeColor(c)}
                    className={cn(
                      "w-8 h-8 rounded-full border-2 transition-transform hover:scale-110",
                      themeColor === c ? "border-gray-900 dark:border-white scale-110" : "border-transparent"
                    )}
                    style={{ backgroundColor: c }}
                    title={c}
                  />
                ))}
              </div>
              <div className="flex items-center gap-3">
                <input type="color" value={themeColor} onChange={(e) => setThemeColor(e.target.value)}
                  className="w-10 h-10 rounded cursor-pointer border" />
                <span className="text-sm font-mono">{themeColor}</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle className="text-base">Police</CardTitle></CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-3">
                {FONTS.map((f) => (
                  <button
                    key={f.id}
                    onClick={() => setFont(f.id)}
                    className={cn(
                      "p-3 rounded-lg border-2 text-sm font-medium transition-all",
                      font === f.id
                        ? "border-indigo-600 bg-indigo-50 dark:bg-indigo-950"
                        : "border-gray-200 dark:border-gray-700"
                    )}
                  >
                    {f.name}
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Sections */}
        <TabsContent value="sections" className="mt-4">
          <Card>
            <CardHeader><CardTitle className="text-base">Sections visibles</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              {(Object.entries(sections) as [keyof typeof sections, boolean][]).map(([key, val]) => (
                <div key={key} className="flex items-center justify-between">
                  <Label className="capitalize">{
                    key === "projects" ? "Projets" :
                    key === "skills" ? "Compétences" :
                    key === "experience" ? "Expérience" : "Contact"
                  }</Label>
                  <Switch
                    checked={val}
                    onCheckedChange={(checked) => setSections((s) => ({ ...s, [key]: checked }))}
                  />
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Actions */}
      <div className="flex gap-3 flex-wrap">
        <Button onClick={() => setShowPreview(!showPreview)} variant="outline">
          <Eye className="w-4 h-4 mr-2" />
          {showPreview ? "Masquer" : "Prévisualiser"}
        </Button>
        <Button onClick={handleSave} disabled={isPending} className="bg-indigo-600 hover:bg-indigo-700">
          {isPending ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Save className="w-4 h-4 mr-2" />}
          Enregistrer
        </Button>
      </div>

      {/* Live Preview */}
      {showPreview && (
        <div className="border rounded-xl overflow-hidden shadow-sm">
          <div className="bg-gray-100 dark:bg-gray-800 px-4 py-2 flex items-center gap-2 border-b">
            <div className="w-3 h-3 rounded-full bg-red-400" />
            <div className="w-3 h-3 rounded-full bg-yellow-400" />
            <div className="w-3 h-3 rounded-full bg-green-400" />
            <span className="ml-2 text-xs text-muted-foreground">Prévisualisation</span>
          </div>
          <div className="overflow-auto max-h-[600px] scale-[0.75] origin-top-left w-[133%]">
            <PortfolioTemplate data={previewData} />
          </div>
        </div>
      )}
    </div>
  )
}
