"use client"

import { useState, useTransition } from "react"
import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors, type DragEndEvent } from "@dnd-kit/core"
import { SortableContext, sortableKeyboardCoordinates, verticalListSortingStrategy, arrayMove, useSortable } from "@dnd-kit/sortable"
import { CSS } from "@dnd-kit/utilities"
import { updatePortfolioDesign } from "@/actions/profile"
import type { Portfolio, User, Project, Skill, Experience, Education, Service } from "@/db/schema"
import { PortfolioTemplate } from "@/components/templates"
import { Switch } from "@/components/ui/switch"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { toast } from "sonner"
import { Loader2, Eye, Save, X, AlignLeft, AlignCenter, AlignRight, Type, Maximize2, Circle, Square, GripVertical, Plus, LayoutList, LayoutGrid, Zap, Wind, Minus, BarChart2, Tag, Grid3x3, Lock, Crown } from "lucide-react"
import { cn } from "@/lib/utils"
import { FREE_TEMPLATES } from "@/lib/plan-limits"
import Link from "next/link"

type DesignOptions = {
  fontSize: "sm" | "md" | "lg"
  textAlign: "left" | "center" | "right"
  spacing: "compact" | "normal" | "spacious"
  borderRadius: "sharp" | "rounded" | "pill"
  showDividers: boolean
  projectsLayout: "list" | "grid-2" | "grid-3"
  skillsDisplay: "bars" | "tags" | "grid"
  animSpeed: "none" | "subtle" | "full"
}

type SectionsConfig = {
  projects: boolean; skills: boolean; experience: boolean; contact: boolean
  education: boolean; services: boolean
  order: string[]; titles: Record<string, string>
}

const DEFAULT_DESIGN: DesignOptions = {
  fontSize: "md", textAlign: "left", spacing: "normal",
  borderRadius: "rounded", showDividers: true,
  projectsLayout: "grid-2", skillsDisplay: "tags", animSpeed: "full",
}

const ALL_SECTIONS = ["projects", "skills", "experience", "contact", "education", "services"]

const SECTION_META: Record<string, { label: string; desc: string }> = {
  projects:   { label: "Projets",      desc: "Vos réalisations et travaux" },
  skills:     { label: "Compétences",  desc: "Vos compétences et niveaux" },
  experience: { label: "Expériences",  desc: "Votre parcours professionnel" },
  contact:    { label: "Contact",      desc: "Vos coordonnées" },
  education:  { label: "Formation",    desc: "Votre parcours académique" },
  services:   { label: "Services",     desc: "Vos prestations et tarifs" },
}

const TEMPLATES = [
  { id: "minimal",      name: "Minimal",     emoji: "✦",  desc: "Épuré, typographique" },
  { id: "creative",     name: "Créatif",     emoji: "✿",  desc: "Couleurs, animations" },
  { id: "business",     name: "Business",    emoji: "◈",  desc: "Professionnel" },
  { id: "developer",    name: "Dev",         emoji: "</>", desc: "Sombre, moderne" },
  { id: "artist",       name: "Artiste",     emoji: "◎",  desc: "Galerie, cinéma" },
  { id: "consultant",   name: "Consultant",  emoji: "◇",  desc: "Services & CTA" },
  { id: "founder",      name: "Founder",     emoji: "⬡",  desc: "Métriques, sombre" },
  { id: "photographer", name: "Photographe", emoji: "⬤",  desc: "Galerie plein écran" },
  { id: "academic",     name: "Académique",  emoji: "⊞",  desc: "Publications" },
  { id: "video",        name: "Vidéaste",    emoji: "▶",  desc: "Réels & cinéma" },
  { id: "designer",     name: "Designer",    emoji: "⊡",  desc: "Bento grid" },
  { id: "agency",       name: "Agence",      emoji: "◉",  desc: "Éditorial" },
]

const FONTS = [
  { id: "inter",   name: "Inter",   preview: "Aa" },
  { id: "poppins", name: "Poppins", preview: "Aa" },
  { id: "outfit",  name: "Outfit",  preview: "Aa" },
]

const PRESET_COLORS = [
  "#4F46E5", "#7C3AED", "#DB2777", "#DC2626",
  "#EA580C", "#16A34A", "#0891B2", "#1D4ED8",
  "#374151", "#9333EA", "#059669", "#B45309",
]

function SortableSectionRow({
  id, sections, onToggle, onTitleChange,
}: {
  id: string
  sections: SectionsConfig
  onToggle: (id: string) => void
  onTitleChange: (id: string, title: string) => void
}) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id })
  const style = { transform: CSS.Transform.toString(transform), transition, opacity: isDragging ? 0.4 : 1 }
  const meta = SECTION_META[id]
  const visible = !!(sections as Record<string, unknown>)[id]
  const customTitle = sections.titles[id] ?? ""

  return (
    <div ref={setNodeRef} style={style} className={cn(
      "flex items-center gap-3 p-3.5 rounded-xl border transition-all",
      visible ? "bg-white/4 border-white/8" : "bg-white/2 border-white/4 opacity-60"
    )}>
      <button className="cursor-grab active:cursor-grabbing text-white/20 hover:text-white/50 transition-colors shrink-0" {...attributes} {...listeners}>
        <GripVertical className="w-4 h-4" />
      </button>
      <div className="flex-1 min-w-0">
        <Input
          value={customTitle}
          onChange={(e) => onTitleChange(id, e.target.value)}
          placeholder={meta.label}
          className="bg-transparent border-0 border-b border-white/8 rounded-none px-0 h-auto py-0.5 text-sm font-semibold text-white/80 placeholder:text-white/40 focus-visible:ring-0 focus-visible:border-indigo-500/60 transition-colors"
        />
        <p className="text-xs text-white/25 mt-0.5">{meta.desc}</p>
      </div>
      <Switch
        checked={visible}
        onCheckedChange={() => onToggle(id)}
        className="data-[state=checked]:bg-indigo-600 shrink-0"
      />
    </div>
  )
}

interface DesignClientProps {
  portfolio: Portfolio
  user: User
  projects: Project[]
  skills: Skill[]
  experiences: Experience[]
  education: Education[]
  services: Service[]
}

export function DesignClient({ portfolio, user, projects, skills, experiences, education, services }: DesignClientProps) {
  const [template, setTemplate]     = useState(portfolio.template)
  const [themeColor, setThemeColor] = useState(portfolio.themeColor)
  const [font, setFont]             = useState(portfolio.font)

  const rawSections = portfolio.sectionsVisible as Partial<SectionsConfig>
  const [sections, setSections] = useState<SectionsConfig>({
    projects: rawSections.projects ?? true,
    skills: rawSections.skills ?? true,
    experience: rawSections.experience ?? true,
    contact: rawSections.contact ?? true,
    education: rawSections.education ?? false,
    services: rawSections.services ?? false,
    order: rawSections.order ?? ["projects", "skills", "experience", "contact"],
    titles: rawSections.titles ?? {},
  })

  const [design, setDesign] = useState<DesignOptions>({
    ...DEFAULT_DESIGN,
    ...(portfolio.designOptions as Partial<DesignOptions> ?? {}),
  })
  const [showPreview, setShowPreview] = useState(false)
  const [isPending, startTransition]  = useTransition()

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  )

  const inactiveSections = ALL_SECTIONS.filter(id => !sections.order.includes(id))

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event
    if (!over || active.id === over.id) return
    const oldIndex = sections.order.indexOf(active.id as string)
    const newIndex = sections.order.indexOf(over.id as string)
    setSections(s => ({ ...s, order: arrayMove(s.order, oldIndex, newIndex) }))
  }

  function toggleSection(id: string) {
    setSections(s => {
      const isVisible = !!(s as Record<string, unknown>)[id]
      if (isVisible) {
        return { ...s, [id]: false, order: s.order.filter(x => x !== id) }
      } else {
        return { ...s, [id]: true, order: [...s.order, id] }
      }
    })
  }

  function setTitle(id: string, title: string) {
    setSections(s => ({ ...s, titles: { ...s.titles, [id]: title } }))
  }

  function addSection(id: string) {
    setSections(s => ({ ...s, [id]: true, order: [...s.order, id] }))
  }

  const previewData = {
    user,
    portfolio: { ...portfolio, template, themeColor, font, sectionsVisible: sections as Portfolio["sectionsVisible"], designOptions: design },
    projects, skills, experiences, education, services,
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
        <TabsContent value="template" className="mt-4 space-y-4">
          {user.plan !== "pro" && (
            <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-indigo-500/10 border border-indigo-500/20">
              <Crown className="w-4 h-4 text-indigo-400 shrink-0" />
              <p className="text-sm text-white/60 flex-1">
                10 templates verrouillés.{" "}
                <Link href="/dashboard/billing" className="text-indigo-400 font-semibold hover:text-indigo-300 transition-colors">
                  Passer à Pro →
                </Link>
              </p>
            </div>
          )}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
            {TEMPLATES.map((t) => {
              const isFree = FREE_TEMPLATES.includes(t.id)
              const isLocked = user.plan !== "pro" && !isFree
              const isSelected = template === t.id
              return (
                <button key={t.id}
                  onClick={() => !isLocked && setTemplate(t.id)}
                  disabled={isLocked}
                  title={isLocked ? "Réservé au plan Pro" : t.desc}
                  className={cn(
                    "relative p-4 rounded-xl border-2 flex flex-col items-center gap-2 transition-all text-center",
                    isSelected ? "border-indigo-500 bg-indigo-500/10" : "border-white/8 bg-white/3",
                    isLocked ? "opacity-50 cursor-not-allowed" : "hover:border-white/20",
                  )}>
                  {isLocked && (
                    <div className="absolute top-2 right-2 w-5 h-5 rounded-md bg-white/8 flex items-center justify-center">
                      <Lock className="w-3 h-3 text-white/40" />
                    </div>
                  )}
                  <span className="text-2xl">{t.emoji}</span>
                  <div>
                    <p className="text-xs font-semibold text-white/80">{t.name}</p>
                    <p className="text-[10px] text-white/30 mt-0.5">{t.desc}</p>
                  </div>
                  {isSelected && <div className="w-1.5 h-1.5 rounded-full bg-indigo-400" />}
                </button>
              )
            })}
          </div>
        </TabsContent>

        {/* ── Thème & Police ── */}
        <TabsContent value="theme" className="mt-4 space-y-5">
          <div className="bg-white/3 border border-white/6 rounded-2xl p-6 space-y-4">
            <p className="text-sm font-semibold text-white/50">Couleur principale</p>
            <div className="flex flex-wrap gap-2.5">
              {PRESET_COLORS.map((c) => (
                <button key={c} onClick={() => setThemeColor(c)}
                  className={cn("w-8 h-8 rounded-full border-2 transition-all hover:scale-110", themeColor === c ? "border-white scale-110" : "border-transparent")}
                  style={{ backgroundColor: c }} />
              ))}
            </div>
            <div className="flex items-center gap-3 pt-1">
              <input type="color" value={themeColor} onChange={e => setThemeColor(e.target.value)}
                className="w-10 h-10 rounded-xl cursor-pointer border border-white/10 bg-transparent" />
              <span className="text-sm font-mono text-white/60">{themeColor}</span>
            </div>
          </div>

          <div className="bg-white/3 border border-white/6 rounded-2xl p-6 space-y-3">
            <div className="flex items-center gap-2 mb-1"><Type className="w-4 h-4 text-white/30" /><p className="text-sm font-semibold text-white/50">Police</p></div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {FONTS.map((f) => (
                <button key={f.id} onClick={() => setFont(f.id)}
                  className={cn("p-4 rounded-xl border-2 text-center transition-all",
                    font === f.id ? "border-indigo-500 bg-indigo-500/10" : "border-white/8 bg-white/3 hover:border-white/20")}>
                  <p className="text-2xl font-bold text-white/60">{f.preview}</p>
                  <p className="text-xs text-white/40 mt-1">{f.name}</p>
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white/3 border border-white/6 rounded-2xl p-6 space-y-3">
            <div className="flex items-center gap-2 mb-1"><Type className="w-4 h-4 text-white/30" /><p className="text-sm font-semibold text-white/50">Taille du texte</p></div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {([{ id: "sm", label: "Compact", preview: "aA" }, { id: "md", label: "Normal", preview: "aA" }, { id: "lg", label: "Large", preview: "aA" }] as const).map((s) => (
                <button key={s.id} onClick={() => setD("fontSize", s.id)}
                  className={cn("p-4 rounded-xl border-2 text-center transition-all",
                    design.fontSize === s.id ? "border-indigo-500 bg-indigo-500/10" : "border-white/8 bg-white/3 hover:border-white/20")}>
                  <p className={cn("font-bold text-white/60 mb-1", s.id === "sm" ? "text-base" : s.id === "md" ? "text-xl" : "text-2xl")}>{s.preview}</p>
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
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {([
                { id: "left",   label: "Gauche",  icon: AlignLeft,   demo: "items-start" },
                { id: "center", label: "Centré",  icon: AlignCenter, demo: "items-center" },
                { id: "right",  label: "Droite",  icon: AlignRight,  demo: "items-end" },
              ] as const).map(({ id, label, icon: Icon, demo }) => (
                <button key={id} onClick={() => setD("textAlign", id)}
                  className={cn("flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all",
                    design.textAlign === id ? "border-indigo-500 bg-indigo-500/10" : "border-white/8 bg-white/3 hover:border-white/20")}>
                  <Icon className={cn("w-5 h-5", design.textAlign === id ? "text-indigo-400" : "text-white/30")} />
                  <div className={cn("w-full flex flex-col gap-1", demo)}>
                    <div className="h-1 bg-white/25 rounded-full w-10" />
                    <div className="h-1 bg-white/15 rounded-full w-7" />
                    <div className="h-1 bg-white/10 rounded-full w-8" />
                  </div>
                  <p className="text-xs text-white/50">{label}</p>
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
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {([
                { id: "compact",  label: "Compact", bars: [2, 2, 2] },
                { id: "normal",   label: "Normal",  bars: [2, 3, 2] },
                { id: "spacious", label: "Aéré",    bars: [2, 5, 2] },
              ] as const).map((s) => (
                <button key={s.id} onClick={() => setD("spacing", s.id)}
                  className={cn("p-4 rounded-xl border-2 text-center transition-all",
                    design.spacing === s.id ? "border-indigo-500 bg-indigo-500/10" : "border-white/8 bg-white/3 hover:border-white/20")}>
                  <div className="flex flex-col items-center gap-0.5 mb-2">
                    {s.bars.map((h, i) => <div key={i} className="w-8 bg-white/20 rounded-full" style={{ height: h * 2 }} />)}
                  </div>
                  <p className="text-xs text-white/50">{s.label}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Coins */}
          <div className="bg-white/3 border border-white/6 rounded-2xl p-6 space-y-3">
            <div className="flex items-center gap-2 mb-1">
              <Square className="w-4 h-4 text-white/30" />
              <p className="text-sm font-semibold text-white/50">Style des coins</p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {([
                { id: "sharp",   label: "Carré",  radius: "0px" },
                { id: "rounded", label: "Arrondi", radius: "12px" },
                { id: "pill",    label: "Doux",    radius: "999px" },
              ] as const).map((r) => (
                <button key={r.id} onClick={() => setD("borderRadius", r.id)}
                  className={cn("p-4 rounded-xl border-2 text-center transition-all",
                    design.borderRadius === r.id ? "border-indigo-500 bg-indigo-500/10" : "border-white/8 bg-white/3 hover:border-white/20")}>
                  <div className="flex justify-center mb-2">
                    <div className="w-10 h-6 border-2 border-white/30" style={{ borderRadius: r.radius }} />
                  </div>
                  <p className="text-xs text-white/50">{r.label}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Disposition des projets */}
          <div className="bg-white/3 border border-white/6 rounded-2xl p-6 space-y-3">
            <div className="flex items-center gap-2 mb-1">
              <LayoutGrid className="w-4 h-4 text-white/30" />
              <p className="text-sm font-semibold text-white/50">Disposition des projets</p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {([
                { id: "list",   label: "Liste",     icon: LayoutList,
                  preview: <div className="flex flex-col gap-1 w-full">{[1,2,3].map(i => <div key={i} className="h-1.5 bg-white/20 rounded w-full" />)}</div> },
                { id: "grid-2", label: "Grille ×2",  icon: LayoutGrid,
                  preview: <div className="grid grid-cols-2 gap-1 w-full">{[1,2,3,4].map(i => <div key={i} className="h-4 bg-white/20 rounded" />)}</div> },
                { id: "grid-3", label: "Grille ×3",  icon: LayoutGrid,
                  preview: <div className="grid grid-cols-3 gap-1 w-full">{[1,2,3,4,5,6].map(i => <div key={i} className="h-3 bg-white/20 rounded" />)}</div> },
              ] as const).map((l) => (
                <button key={l.id} onClick={() => setD("projectsLayout", l.id)}
                  className={cn("p-4 rounded-xl border-2 text-center transition-all",
                    design.projectsLayout === l.id ? "border-indigo-500 bg-indigo-500/10" : "border-white/8 bg-white/3 hover:border-white/20")}>
                  <div className="mb-2">{l.preview}</div>
                  <p className="text-xs text-white/50">{l.label}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Affichage des compétences */}
          <div className="bg-white/3 border border-white/6 rounded-2xl p-6 space-y-3">
            <div className="flex items-center gap-2 mb-1">
              <Tag className="w-4 h-4 text-white/30" />
              <p className="text-sm font-semibold text-white/50">Affichage des compétences</p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {([
                { id: "bars",  label: "Barres",  preview:
                  <div className="flex flex-col gap-1.5 w-full">
                    {[80,60,90].map((w,i) => <div key={i} className="flex items-center gap-1"><div className="flex-1 h-1 bg-white/10 rounded-full"><div className="h-full bg-indigo-400/60 rounded-full" style={{width:`${w}%`}}/></div></div>)}
                  </div> },
                { id: "tags",  label: "Badges",  preview:
                  <div className="flex flex-wrap gap-1">
                    {["React","Node","CSS"].map(t => <span key={t} className="text-[8px] px-1.5 py-0.5 bg-indigo-500/20 text-indigo-300 rounded-md">{t}</span>)}
                  </div> },
                { id: "grid",  label: "Grille",  preview:
                  <div className="grid grid-cols-2 gap-1 w-full">
                    {[1,2,3,4].map(i => <div key={i} className="h-4 bg-white/10 rounded flex items-center justify-center"><div className="w-1 h-1 rounded-full bg-indigo-400/60"/></div>)}
                  </div> },
              ] as const).map((s) => (
                <button key={s.id} onClick={() => setD("skillsDisplay", s.id)}
                  className={cn("p-4 rounded-xl border-2 text-center transition-all",
                    design.skillsDisplay === s.id ? "border-indigo-500 bg-indigo-500/10" : "border-white/8 bg-white/3 hover:border-white/20")}>
                  <div className="mb-2 h-8 flex items-center justify-center">{s.preview}</div>
                  <p className="text-xs text-white/50">{s.label}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Vitesse des animations */}
          <div className="bg-white/3 border border-white/6 rounded-2xl p-6 space-y-3">
            <div className="flex items-center gap-2 mb-1">
              <Zap className="w-4 h-4 text-white/30" />
              <p className="text-sm font-semibold text-white/50">Animations</p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {([
                { id: "none",   label: "Aucune",   icon: Minus, desc: "Statique" },
                { id: "subtle", label: "Subtile",  icon: Wind,  desc: "Discrètes" },
                { id: "full",   label: "Vives",    icon: Zap,   desc: "Dynamiques" },
              ] as const).map(({ id, label, icon: Icon, desc }) => (
                <button key={id} onClick={() => setD("animSpeed", id)}
                  className={cn("flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all",
                    design.animSpeed === id ? "border-indigo-500 bg-indigo-500/10" : "border-white/8 bg-white/3 hover:border-white/20")}>
                  <Icon className={cn("w-5 h-5", design.animSpeed === id ? "text-indigo-400" : "text-white/25")} />
                  <div>
                    <p className="text-xs font-semibold text-white/60">{label}</p>
                    <p className="text-[10px] text-white/25">{desc}</p>
                  </div>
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
              <Switch checked={design.showDividers} onCheckedChange={v => setD("showDividers", v)} className="data-[state=checked]:bg-indigo-600" />
            </div>
          </div>
        </TabsContent>

        {/* ── Sections ── */}
        <TabsContent value="sections" className="mt-4 space-y-5">
          <div className="bg-white/3 border border-white/6 rounded-2xl p-5">
            <div className="flex items-center justify-between mb-1">
              <p className="text-sm font-semibold text-white/70">Sections actives</p>
              <p className="text-xs text-white/30">Glissez pour réorganiser</p>
            </div>
            <p className="text-xs text-white/30 mb-4">Renommez chaque section en cliquant sur son titre</p>

            <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
              <SortableContext items={sections.order} strategy={verticalListSortingStrategy}>
                <div className="space-y-2">
                  {sections.order.map((id) => (
                    <SortableSectionRow key={id} id={id} sections={sections} onToggle={toggleSection} onTitleChange={setTitle} />
                  ))}
                </div>
              </SortableContext>
            </DndContext>
          </div>

          {inactiveSections.length > 0 && (
            <div className="bg-white/2 border border-white/5 rounded-2xl p-5">
              <p className="text-sm font-semibold text-white/40 mb-4">Sections disponibles</p>
              <div className="space-y-2">
                {inactiveSections.map((id) => {
                  const meta = SECTION_META[id]
                  return (
                    <div key={id} className="flex items-center justify-between p-3.5 rounded-xl border border-white/5 bg-white/2">
                      <div>
                        <p className="text-sm font-semibold text-white/40">{meta.label}</p>
                        <p className="text-xs text-white/20">{meta.desc}</p>
                      </div>
                      <button onClick={() => addSection(id)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-indigo-500/30 text-indigo-400 hover:bg-indigo-500/10 text-xs font-semibold transition-all">
                        <Plus className="w-3.5 h-3.5" /> Ajouter
                      </button>
                    </div>
                  )
                })}
              </div>
            </div>
          )}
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
