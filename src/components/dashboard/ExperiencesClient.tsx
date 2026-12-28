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
import { createExperienceAction, updateExperienceAction, deleteExperienceAction, reorderExperiencesAction } from "@/actions/experiences"
import type { Experience } from "@/db/schema"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { toast } from "sonner"
import { GripVertical, Plus, Pencil, Trash2, Loader2, Briefcase, Search } from "lucide-react"

interface ExpFormData { company: string; role: string; startDate: string; endDate: string; description: string }
const EMPTY_FORM: ExpFormData = { company: "", role: "", startDate: "", endDate: "", description: "" }

function SortableExpCard({ exp, onEdit, onDelete }: { exp: Experience; onEdit: (e: Experience) => void; onDelete: (id: string) => void }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: exp.id })
  const style = { transform: CSS.Transform.toString(transform), transition, opacity: isDragging ? 0.4 : 1 }

  return (
    <div ref={setNodeRef} style={style}>
      <div className="group flex items-start gap-4 p-4 bg-white/3 border border-white/6 rounded-2xl hover:bg-white/5 hover:border-white/10 transition-all">
        <button className="touch-none cursor-grab active:cursor-grabbing text-white/55 hover:text-white/80 transition-colors mt-1" {...attributes} {...listeners} aria-label="Réordonner">
          <GripVertical className="w-4 h-4" />
        </button>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="text-sm font-semibold text-white/80">{exp.role}</p>
              <p className="text-sm text-indigo-400 font-medium">{exp.company}</p>
            </div>
            <span className="text-xs text-white/55 shrink-0">
              {exp.startDate} → {exp.endDate ?? "Présent"}
            </span>
          </div>
          {exp.description && <p className="text-xs text-white/55 mt-1.5 leading-relaxed line-clamp-2">{exp.description}</p>}
        </div>

        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 focus-within:opacity-100 [@media(hover:none)]:opacity-100 transition-opacity shrink-0">
          <button onClick={() => onEdit(exp)}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-white/55 hover:text-white/80 hover:bg-white/5 transition-all" aria-label="Modifier">
            <Pencil className="w-4 h-4" />
          </button>
          <button onClick={() => onDelete(exp.id)}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-white/55 hover:text-red-400 hover:bg-red-500/5 transition-all" aria-label="Supprimer">
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  )
}

export function ExperiencesClient({ initialExperiences }: { initialExperiences: Experience[] }) {
  const router = useRouter()
  const LIMIT = 15
  const [exps, setExps] = useState(initialExperiences)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editingExp, setEditingExp] = useState<Experience | null>(null)
  const [form, setForm] = useState<ExpFormData>(EMPTY_FORM)
  const [isPending, startTransition] = useTransition()
  const [searchQuery, setSearchQuery] = useState("")
  const [showAll, setShowAll] = useState(false)

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  )

  function openCreate() { setEditingExp(null); setForm(EMPTY_FORM); setDialogOpen(true) }
  function openEdit(exp: Experience) {
    setEditingExp(exp)
    setForm({ company: exp.company, role: exp.role, startDate: exp.startDate, endDate: exp.endDate ?? "", description: exp.description ?? "" })
    setDialogOpen(true)
  }

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event
    if (!over || active.id === over.id) return
    const oldIndex = visibleItems.findIndex((e) => e.id === active.id)
    const newIndex = visibleItems.findIndex((e) => e.id === over.id)
    const reorderedVisible = arrayMove(visibleItems, oldIndex, newIndex)
    const reordered = [...reorderedVisible, ...exps.slice(visibleItems.length)]
    setExps(reordered)
    startTransition(async () => { await reorderExperiencesAction(reordered.map((e) => e.id)) })
  }

  function handleDelete(id: string) {
    startTransition(async () => {
      const result = await deleteExperienceAction(id)
      if (result?.error) { toast.error(result.error); return }
      setExps((e) => e.filter((x) => x.id !== id))
      toast.success("Expérience supprimée")
    })
  }

  function handleSubmit() {
    if (!form.company.trim() || !form.role.trim() || !form.startDate.trim()) {
      toast.error("Entreprise, poste et date de début sont requis")
      return
    }
    startTransition(async () => {
      const data = { ...form, endDate: form.endDate || undefined, description: form.description || undefined }
      const result = editingExp
        ? await updateExperienceAction(editingExp.id, data)
        : await createExperienceAction(data)
      if (result?.error) { toast.error(result.error); return }
      toast.success(editingExp ? "Expérience mise à jour" : "Expérience ajoutée !")
      setDialogOpen(false)
      router.refresh()
    })
  }

  const isSearching = searchQuery.trim().length > 0
  const filteredExps = isSearching
    ? exps.filter(e =>
        e.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
        e.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
        e.description?.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : exps

  const visibleItems = (!isSearching && !showAll) ? exps.slice(0, LIMIT) : exps
  const hasMore = !isSearching && !showAll && exps.length > LIMIT
  const hiddenCount = exps.length - LIMIT

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold text-white">Expériences</h1>
            {exps.length > 0 && <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-white/8 text-white/55">{exps.length}</span>}
          </div>
          <p className="text-white/55 text-sm mt-1">Votre parcours professionnel</p>
        </div>
        <button onClick={openCreate}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold transition-all shadow-[0_0_20px_rgba(99,102,241,0.3)] shrink-0">
          <Plus className="w-4 h-4" />
          Ajouter une expérience
        </button>
      </div>

      {exps.length > 0 && (
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20 pointer-events-none" />
          <input
            type="text"
            placeholder="Rechercher une expérience..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 bg-white/4 border border-white/8 rounded-xl text-sm text-white placeholder:text-white/50 outline-none focus:border-white/20 transition-colors"
          />
        </div>
      )}

      {isSearching ? (
        filteredExps.length === 0 ? (
          <div className="text-center py-12 text-white/55 text-sm">
            Aucune expérience ne correspond à &quot;{searchQuery}&quot;
          </div>
        ) : (
          <div className="space-y-3">
            {filteredExps.map((exp) => (
              <SortableExpCard key={exp.id} exp={exp} onEdit={openEdit} onDelete={handleDelete} />
            ))}
          </div>
        )
      ) : exps.length === 0 ? (
        <div className="bg-white/3 border border-white/6 rounded-2xl py-20 text-center">
          <Briefcase className="w-10 h-10 text-white/10 mx-auto mb-3" />
          <p className="text-white/55 text-sm">Aucune expérience pour le moment</p>
          <button onClick={openCreate}
            className="mt-4 inline-flex items-center gap-1.5 text-sm text-indigo-400 hover:text-indigo-300 transition-colors">
            <Plus className="w-4 h-4" /> Ajouter ma première expérience
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
            <SortableContext items={visibleItems.map((e) => e.id)} strategy={verticalListSortingStrategy}>
              <div className="space-y-3">
                {visibleItems.map((exp) => (
                  <SortableExpCard key={exp.id} exp={exp} onEdit={openEdit} onDelete={handleDelete} />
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
          {showAll && exps.length > LIMIT && (
            <button
              onClick={() => setShowAll(false)}
              className="w-full py-3 rounded-xl border border-white/6 text-sm text-white/55 hover:text-white/80 hover:border-white/12 hover:bg-white/3 transition-all"
            >
              Réduire
            </button>
          )}
        </div>
      )}

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="bg-[#111118] border border-white/10 text-white w-[calc(100%-2rem)] max-w-lg">
          <DialogHeader>
            <DialogTitle className="text-white">{editingExp ? "Modifier l'expérience" : "Nouvelle expérience"}</DialogTitle>
          </DialogHeader>

          <div className="space-y-4 py-2">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="experiencesclient-entreprise" className="text-white/55 text-xs">Entreprise *</Label>
                <Input id="experiencesclient-entreprise" value={form.company} onChange={(e) => setForm((f) => ({ ...f, company: e.target.value }))}
                  placeholder="Google, Freelance..."
                  className="bg-white/5 border-white/8 text-white placeholder:text-white/50 focus-visible:ring-indigo-500" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="experiencesclient-poste" className="text-white/55 text-xs">Poste *</Label>
                <Input id="experiencesclient-poste" value={form.role} onChange={(e) => setForm((f) => ({ ...f, role: e.target.value }))}
                  placeholder="Développeur Senior..."
                  className="bg-white/5 border-white/8 text-white placeholder:text-white/50 focus-visible:ring-indigo-500" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="experiencesclient-date-de-debut" className="text-white/55 text-xs">Date de début *</Label>
                <Input id="experiencesclient-date-de-debut" value={form.startDate} onChange={(e) => setForm((f) => ({ ...f, startDate: e.target.value }))}
                  placeholder="Jan 2023"
                  className="bg-white/5 border-white/8 text-white placeholder:text-white/50 focus-visible:ring-indigo-500" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="experiencesclient-date-de-fin" className="text-white/55 text-xs">Date de fin</Label>
                <Input id="experiencesclient-date-de-fin" value={form.endDate} onChange={(e) => setForm((f) => ({ ...f, endDate: e.target.value }))}
                  placeholder="Présent si vide"
                  className="bg-white/5 border-white/8 text-white placeholder:text-white/50 focus-visible:ring-indigo-500" />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="experiencesclient-description" className="text-white/55 text-xs">Description</Label>
              <Textarea id="experiencesclient-description" value={form.description} onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
                placeholder="Vos missions principales..." rows={3}
                className="bg-white/5 border-white/8 text-white placeholder:text-white/50 focus-visible:ring-indigo-500 resize-none" />
            </div>
          </div>

          <DialogFooter>
            <button onClick={() => setDialogOpen(false)}
              className="px-4 py-2 rounded-xl border border-white/10 text-white/55 hover:text-white text-sm transition-all">
              Annuler
            </button>
            <button onClick={handleSubmit} disabled={isPending}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold transition-all disabled:opacity-40">
              {isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
              {editingExp ? "Enregistrer" : "Ajouter"}
            </button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
