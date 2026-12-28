"use client"

import { useState, useTransition } from "react"
import { useRouter } from "next/navigation"
import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors, type DragEndEvent } from "@dnd-kit/core"
import { SortableContext, sortableKeyboardCoordinates, verticalListSortingStrategy, arrayMove, useSortable } from "@dnd-kit/sortable"
import { CSS } from "@dnd-kit/utilities"
import { createEducationAction, updateEducationAction, deleteEducationAction, reorderEducationAction } from "@/actions/education"
import type { Education } from "@/db/schema"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { toast } from "sonner"
import { GripVertical, Plus, Pencil, Trash2, Loader2, GraduationCap, Search } from "lucide-react"

interface EduFormData { school: string; degree: string; field: string; startDate: string; endDate: string; description: string }
const EMPTY_FORM: EduFormData = { school: "", degree: "", field: "", startDate: "", endDate: "", description: "" }

function SortableEduCard({ edu, onEdit, onDelete }: { edu: Education; onEdit: (e: Education) => void; onDelete: (id: string) => void }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: edu.id })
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
              <p className="text-sm font-semibold text-white/80">{edu.degree}{edu.field ? ` — ${edu.field}` : ""}</p>
              <p className="text-sm text-indigo-400 font-medium">{edu.school}</p>
            </div>
            <span className="text-xs text-white/55 shrink-0">{edu.startDate} → {edu.endDate ?? "Présent"}</span>
          </div>
          {edu.description && <p className="text-xs text-white/55 mt-1.5 leading-relaxed line-clamp-2">{edu.description}</p>}
        </div>
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 focus-within:opacity-100 [@media(hover:none)]:opacity-100 transition-opacity shrink-0">
          <button onClick={() => onEdit(edu)} className="w-8 h-8 rounded-lg flex items-center justify-center text-white/55 hover:text-white/80 hover:bg-white/5 transition-all" aria-label="Modifier"><Pencil className="w-4 h-4" /></button>
          <button onClick={() => onDelete(edu.id)} className="w-8 h-8 rounded-lg flex items-center justify-center text-white/55 hover:text-red-400 hover:bg-red-500/5 transition-all" aria-label="Supprimer"><Trash2 className="w-4 h-4" /></button>
        </div>
      </div>
    </div>
  )
}

export function EducationClient({ initialEducation }: { initialEducation: Education[] }) {
  const router = useRouter()
  const LIMIT = 15
  const [items, setItems] = useState(initialEducation)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editingItem, setEditingItem] = useState<Education | null>(null)
  const [form, setForm] = useState<EduFormData>(EMPTY_FORM)
  const [isPending, startTransition] = useTransition()
  const [searchQuery, setSearchQuery] = useState("")
  const [showAll, setShowAll] = useState(false)

  const sensors = useSensors(useSensor(PointerSensor), useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }))

  function openCreate() { setEditingItem(null); setForm(EMPTY_FORM); setDialogOpen(true) }
  function openEdit(edu: Education) {
    setEditingItem(edu)
    setForm({ school: edu.school, degree: edu.degree, field: edu.field ?? "", startDate: edu.startDate, endDate: edu.endDate ?? "", description: edu.description ?? "" })
    setDialogOpen(true)
  }

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event
    if (!over || active.id === over.id) return
    const oldIndex = visibleItems.findIndex((e) => e.id === active.id)
    const newIndex = visibleItems.findIndex((e) => e.id === over.id)
    const reorderedVisible = arrayMove(visibleItems, oldIndex, newIndex)
    const reordered = [...reorderedVisible, ...items.slice(visibleItems.length)]
    setItems(reordered)
    startTransition(async () => { await reorderEducationAction(reordered.map((e) => e.id)) })
  }

  function handleDelete(id: string) {
    startTransition(async () => {
      const result = await deleteEducationAction(id)
      if (result?.error) { toast.error(result.error); return }
      setItems((e) => e.filter((x) => x.id !== id))
      toast.success("Formation supprimée")
    })
  }

  function handleSubmit() {
    if (!form.school.trim() || !form.degree.trim() || !form.startDate.trim()) {
      toast.error("École, diplôme et date de début sont requis"); return
    }
    startTransition(async () => {
      const data = { ...form, field: form.field || undefined, endDate: form.endDate || undefined, description: form.description || undefined }
      const result = editingItem ? await updateEducationAction(editingItem.id, data) : await createEducationAction(data)
      if (result?.error) { toast.error(result.error); return }
      toast.success(editingItem ? "Formation mise à jour" : "Formation ajoutée !")
      setDialogOpen(false)
      router.refresh()
    })
  }

  const isSearching = searchQuery.trim().length > 0
  const filteredItems = isSearching
    ? items.filter(e =>
        e.school.toLowerCase().includes(searchQuery.toLowerCase()) ||
        e.degree.toLowerCase().includes(searchQuery.toLowerCase()) ||
        e.field?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        e.description?.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : items

  const visibleItems = (!isSearching && !showAll) ? items.slice(0, LIMIT) : items
  const hasMore = !isSearching && !showAll && items.length > LIMIT
  const hiddenCount = items.length - LIMIT

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold text-white">Formation</h1>
            {items.length > 0 && <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-white/8 text-white/55">{items.length}</span>}
          </div>
          <p className="text-white/55 text-sm mt-1">Votre parcours académique et vos certifications</p>
        </div>
        <button onClick={openCreate}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold transition-all shadow-[0_0_20px_rgba(99,102,241,0.3)] shrink-0">
          <Plus className="w-4 h-4" /> Ajouter une formation
        </button>
      </div>

      {items.length > 0 && (
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20 pointer-events-none" />
          <input
            type="text"
            placeholder="Rechercher une formation..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 bg-white/4 border border-white/8 rounded-xl text-sm text-white placeholder:text-white/50 outline-none focus:border-white/20 transition-colors"
          />
        </div>
      )}

      {isSearching ? (
        filteredItems.length === 0 ? (
          <div className="text-center py-12 text-white/55 text-sm">
            Aucune formation ne correspond à &quot;{searchQuery}&quot;
          </div>
        ) : (
          <div className="space-y-3">
            {filteredItems.map((edu) => (
              <SortableEduCard key={edu.id} edu={edu} onEdit={openEdit} onDelete={handleDelete} />
            ))}
          </div>
        )
      ) : items.length === 0 ? (
        <div className="bg-white/3 border border-white/6 rounded-2xl py-20 text-center">
          <GraduationCap className="w-10 h-10 text-white/10 mx-auto mb-3" />
          <p className="text-white/55 text-sm">Aucune formation pour le moment</p>
          <button onClick={openCreate} className="mt-4 inline-flex items-center gap-1.5 text-sm text-indigo-400 hover:text-indigo-300 transition-colors">
            <Plus className="w-4 h-4" /> Ajouter ma première formation
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
            <SortableContext items={visibleItems.map((e) => e.id)} strategy={verticalListSortingStrategy}>
              <div className="space-y-3">{visibleItems.map((edu) => <SortableEduCard key={edu.id} edu={edu} onEdit={openEdit} onDelete={handleDelete} />)}</div>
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
          {showAll && items.length > LIMIT && (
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
          <DialogHeader><DialogTitle className="text-white">{editingItem ? "Modifier la formation" : "Nouvelle formation"}</DialogTitle></DialogHeader>
          <div className="space-y-4 py-2">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="educationclient-ecole-universite" className="text-white/55 text-xs">École / Université *</Label>
                <Input id="educationclient-ecole-universite" value={form.school} onChange={(e) => setForm((f) => ({ ...f, school: e.target.value }))} placeholder="MIT, EPITECH..." className="bg-white/5 border-white/8 text-white placeholder:text-white/50 focus-visible:ring-indigo-500" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="educationclient-diplome" className="text-white/55 text-xs">Diplôme *</Label>
                <Input id="educationclient-diplome" value={form.degree} onChange={(e) => setForm((f) => ({ ...f, degree: e.target.value }))} placeholder="Master, Licence..." className="bg-white/5 border-white/8 text-white placeholder:text-white/50 focus-visible:ring-indigo-500" />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="educationclient-domaine" className="text-white/55 text-xs">Domaine</Label>
              <Input id="educationclient-domaine" value={form.field} onChange={(e) => setForm((f) => ({ ...f, field: e.target.value }))} placeholder="Informatique, Design..." className="bg-white/5 border-white/8 text-white placeholder:text-white/50 focus-visible:ring-indigo-500" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="educationclient-date-de-debut" className="text-white/55 text-xs">Date de début *</Label>
                <Input id="educationclient-date-de-debut" value={form.startDate} onChange={(e) => setForm((f) => ({ ...f, startDate: e.target.value }))} placeholder="Sep 2020" className="bg-white/5 border-white/8 text-white placeholder:text-white/50 focus-visible:ring-indigo-500" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="educationclient-date-de-fin" className="text-white/55 text-xs">Date de fin</Label>
                <Input id="educationclient-date-de-fin" value={form.endDate} onChange={(e) => setForm((f) => ({ ...f, endDate: e.target.value }))} placeholder="Présent si vide" className="bg-white/5 border-white/8 text-white placeholder:text-white/50 focus-visible:ring-indigo-500" />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="educationclient-description" className="text-white/55 text-xs">Description</Label>
              <Textarea id="educationclient-description" value={form.description} onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))} placeholder="Mentions, spécialisations..." rows={3} className="bg-white/5 border-white/8 text-white placeholder:text-white/50 focus-visible:ring-indigo-500 resize-none" />
            </div>
          </div>
          <DialogFooter>
            <button onClick={() => setDialogOpen(false)} className="px-4 py-2 rounded-xl border border-white/10 text-white/55 hover:text-white text-sm transition-all">Annuler</button>
            <button onClick={handleSubmit} disabled={isPending} className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold transition-all disabled:opacity-40">
              {isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
              {editingItem ? "Enregistrer" : "Ajouter"}
            </button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
