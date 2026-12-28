"use client"

import { useState, useTransition } from "react"
import { useRouter } from "next/navigation"
import {
  DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors, type DragEndEvent,
} from "@dnd-kit/core"
import {
  SortableContext, sortableKeyboardCoordinates, verticalListSortingStrategy, arrayMove, useSortable,
} from "@dnd-kit/sortable"
import { CSS } from "@dnd-kit/utilities"
import { createSkillAction, updateSkillAction, deleteSkillAction, reorderSkillsAction } from "@/actions/skills"
import type { Skill } from "@/db/schema"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { toast } from "sonner"
import { GripVertical, Plus, Pencil, Trash2, Loader2, Zap, Search } from "lucide-react"

interface SkillFormData { name: string; level: number; category: string }
const EMPTY_FORM: SkillFormData = { name: "", level: 80, category: "" }

function SortableSkillCard({ skill, onEdit, onDelete }: { skill: Skill; onEdit: (s: Skill) => void; onDelete: (id: string) => void }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: skill.id })
  const style = { transform: CSS.Transform.toString(transform), transition, opacity: isDragging ? 0.4 : 1 }

  return (
    <div ref={setNodeRef} style={style}>
      <div className="group flex items-center gap-4 p-4 bg-white/3 border border-white/6 rounded-2xl hover:bg-white/5 hover:border-white/10 transition-all">
        <button className="touch-none cursor-grab active:cursor-grabbing text-white/55 hover:text-white/80 transition-colors" {...attributes} {...listeners} aria-label="Réordonner">
          <GripVertical className="w-4 h-4" />
        </button>

        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <p className="text-sm font-semibold text-white/80">{skill.name}</p>
              {skill.category && (
                <span className="text-[10px] px-1.5 py-0.5 bg-indigo-500/10 text-indigo-400 rounded-md">{skill.category}</span>
              )}
            </div>
            <span className="text-xs text-white/55 font-mono">{skill.level}%</span>
          </div>
          <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
            <div className="h-full rounded-full bg-indigo-500 transition-all" style={{ width: `${skill.level}%` }} />
          </div>
        </div>

        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 focus-within:opacity-100 [@media(hover:none)]:opacity-100 transition-opacity shrink-0">
          <button onClick={() => onEdit(skill)}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-white/55 hover:text-white/80 hover:bg-white/5 transition-all" aria-label="Modifier">
            <Pencil className="w-4 h-4" />
          </button>
          <button onClick={() => onDelete(skill.id)}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-white/55 hover:text-red-400 hover:bg-red-500/5 transition-all" aria-label="Supprimer">
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  )
}

export function SkillsClient({ initialSkills }: { initialSkills: Skill[] }) {
  const router = useRouter()
  const LIMIT = 15
  const [skills, setSkills] = useState(initialSkills)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editingSkill, setEditingSkill] = useState<Skill | null>(null)
  const [form, setForm] = useState<SkillFormData>(EMPTY_FORM)
  const [isPending, startTransition] = useTransition()
  const [searchQuery, setSearchQuery] = useState("")
  const [groupByCategory, setGroupByCategory] = useState(false)
  const [showAll, setShowAll] = useState(false)

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  )

  function openCreate() { setEditingSkill(null); setForm(EMPTY_FORM); setDialogOpen(true) }
  function openEdit(skill: Skill) {
    setEditingSkill(skill)
    setForm({ name: skill.name, level: skill.level, category: skill.category ?? "" })
    setDialogOpen(true)
  }

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event
    if (!over || active.id === over.id) return
    const oldIndex = visibleItems.findIndex((s) => s.id === active.id)
    const newIndex = visibleItems.findIndex((s) => s.id === over.id)
    const reorderedVisible = arrayMove(visibleItems, oldIndex, newIndex)
    const reordered = [...reorderedVisible, ...skills.slice(visibleItems.length)]
    setSkills(reordered)
    startTransition(async () => { await reorderSkillsAction(reordered.map((s) => s.id)) })
  }

  function handleDelete(id: string) {
    startTransition(async () => {
      const result = await deleteSkillAction(id)
      if (result?.error) { toast.error(result.error); return }
      setSkills((s) => s.filter((x) => x.id !== id))
      toast.success("Compétence supprimée")
    })
  }

  function handleSubmit() {
    if (!form.name.trim()) return
    startTransition(async () => {
      const result = editingSkill
        ? await updateSkillAction(editingSkill.id, form)
        : await createSkillAction(form)
      if (result?.error) { toast.error(result.error); return }
      toast.success(editingSkill ? "Compétence mise à jour" : "Compétence ajoutée !")
      setDialogOpen(false)
      router.refresh()
    })
  }

  const isSearching = searchQuery.trim().length > 0
  const filteredSkills = isSearching
    ? skills.filter(s => s.name.toLowerCase().includes(searchQuery.toLowerCase()) || s.category?.toLowerCase().includes(searchQuery.toLowerCase()))
    : skills

  const grouped = groupByCategory
    ? filteredSkills.reduce<Record<string, Skill[]>>((acc, s) => {
        const cat = s.category || "Sans catégorie"
        acc[cat] = [...(acc[cat] ?? []), s]
        return acc
      }, {})
    : null

  const visibleItems = (!isSearching && !showAll) ? skills.slice(0, LIMIT) : skills
  const hasMore = !isSearching && !showAll && skills.length > LIMIT
  const hiddenCount = skills.length - LIMIT

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold text-white">Compétences</h1>
            {skills.length > 0 && <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-white/8 text-white/55">{skills.length}</span>}
          </div>
          <p className="text-white/55 text-sm mt-1">Ajoutez et organisez vos compétences techniques et soft skills</p>
        </div>
        <button onClick={openCreate}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold transition-all shadow-[0_0_20px_rgba(99,102,241,0.3)] shrink-0">
          <Plus className="w-4 h-4" />
          Ajouter une compétence
        </button>
      </div>

      {skills.length > 0 && (
        <div className="flex items-center gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20 pointer-events-none" />
            <input
              type="text"
              placeholder="Rechercher une compétence..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 bg-white/4 border border-white/8 rounded-xl text-sm text-white placeholder:text-white/50 outline-none focus:border-white/20 transition-colors"
            />
          </div>
          <button
            onClick={() => setGroupByCategory(g => !g)}
            className={`px-4 py-2.5 rounded-xl text-sm font-medium border transition-colors shrink-0 ${groupByCategory ? "bg-indigo-600 border-indigo-500 text-white" : "bg-white/4 border-white/8 text-white/55 hover:text-white/80"}`}
          >
            Par catégorie
          </button>
        </div>
      )}

      {isSearching || groupByCategory ? (
        filteredSkills.length === 0 ? (
          <div className="text-center py-12 text-white/55 text-sm">
            Aucune compétence ne correspond à &quot;{searchQuery}&quot;
          </div>
        ) : grouped ? (
          <div className="space-y-6">
            {Object.entries(grouped).map(([cat, catSkills]) => (
              <div key={cat}>
                <p className="text-xs font-semibold uppercase tracking-widest text-white/55 mb-2 px-1">{cat} <span className="font-normal">({catSkills.length})</span></p>
                <div className="space-y-2">
                  {catSkills.map(skill => (
                    <SortableSkillCard key={skill.id} skill={skill} onEdit={openEdit} onDelete={handleDelete} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-2">
            {filteredSkills.map(skill => (
              <SortableSkillCard key={skill.id} skill={skill} onEdit={openEdit} onDelete={handleDelete} />
            ))}
          </div>
        )
      ) : (
        skills.length === 0 ? (
          <div className="bg-white/3 border border-white/6 rounded-2xl py-20 text-center">
            <Zap className="w-10 h-10 text-white/10 mx-auto mb-3" />
            <p className="text-white/55 text-sm">Aucune compétence pour le moment</p>
            <button onClick={openCreate}
              className="mt-4 inline-flex items-center gap-1.5 text-sm text-indigo-400 hover:text-indigo-300 transition-colors">
              <Plus className="w-4 h-4" /> Ajouter ma première compétence
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
              <SortableContext items={visibleItems.map((s) => s.id)} strategy={verticalListSortingStrategy}>
                <div className="space-y-3">
                  {visibleItems.map((skill) => (
                    <SortableSkillCard key={skill.id} skill={skill} onEdit={openEdit} onDelete={handleDelete} />
                  ))}
                </div>
              </SortableContext>
            </DndContext>
            {hasMore && (
              <button
                onClick={() => setShowAll(true)}
                className="w-full py-3 rounded-xl border border-white/6 text-sm text-white/55 hover:text-white/80 hover:border-white/12 hover:bg-white/3 transition-all"
              >
                Afficher {hiddenCount} de plus
              </button>
            )}
            {showAll && skills.length > LIMIT && (
              <button
                onClick={() => setShowAll(false)}
                className="w-full py-3 rounded-xl border border-white/6 text-sm text-white/55 hover:text-white/80 hover:border-white/12 hover:bg-white/3 transition-all"
              >
                Réduire
              </button>
            )}
          </div>
        )
      )}

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="bg-[#111118] border border-white/10 text-white w-[calc(100%-2rem)] max-w-lg">
          <DialogHeader>
            <DialogTitle className="text-white">{editingSkill ? "Modifier la compétence" : "Nouvelle compétence"}</DialogTitle>
          </DialogHeader>

          <div className="space-y-4 py-2">
            <div className="space-y-1.5">
              <Label htmlFor="skillsclient-nom" className="text-white/55 text-xs">Nom *</Label>
              <Input id="skillsclient-nom" value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                placeholder="React, Python, Figma..."
                className="bg-white/5 border-white/8 text-white placeholder:text-white/50 focus-visible:ring-indigo-500" />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="skillsclient-categorie" className="text-white/55 text-xs">Catégorie</Label>
              <Input id="skillsclient-categorie" value={form.category} onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
                placeholder="Frontend, Backend, Design..."
                className="bg-white/5 border-white/8 text-white placeholder:text-white/50 focus-visible:ring-indigo-500" />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="skillsclient-niveau" className="text-white/55 text-xs">Niveau</Label>
                <span className="text-sm font-bold text-indigo-400">{form.level}%</span>
              </div>
              <input id="skillsclient-niveau"
                type="range" min={10} max={100} step={5}
                value={form.level}
                onChange={(e) => setForm((f) => ({ ...f, level: Number(e.target.value) }))}
                className="w-full h-1.5 bg-white/10 rounded-full appearance-none cursor-pointer accent-indigo-500"
              />
              <div className="flex justify-between text-[10px] text-white/55">
                <span>Débutant</span>
                <span>Intermédiaire</span>
                <span>Expert</span>
              </div>
            </div>
          </div>

          <DialogFooter>
            <button onClick={() => setDialogOpen(false)}
              className="px-4 py-2 rounded-xl border border-white/10 text-white/55 hover:text-white text-sm transition-all">
              Annuler
            </button>
            <button onClick={handleSubmit} disabled={isPending || !form.name}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold transition-all disabled:opacity-40">
              {isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
              {editingSkill ? "Enregistrer" : "Ajouter"}
            </button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
