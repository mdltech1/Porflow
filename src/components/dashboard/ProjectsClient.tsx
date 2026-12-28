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
import { createProjectAction, updateProjectAction, deleteProjectAction, reorderProjectsAction } from "@/actions/projects"
import type { Project } from "@/db/schema"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter,
} from "@/components/ui/dialog"
import { toast } from "sonner"
import { GripVertical, Plus, Pencil, Trash2, ExternalLink, Loader2, X, Image as ImageIcon, Search } from "lucide-react"
import Image from "@/components/ui/SafeImage"
import { ImageUpload } from "@/components/ui/ImageUpload"

interface ProjectFormData {
  title: string; description: string; imageUrl: string; link: string; technologies: string[]
}
const EMPTY_FORM: ProjectFormData = { title: "", description: "", imageUrl: "", link: "", technologies: [] }

function SortableCard({ project, onEdit, onDelete }: { project: Project; onEdit: (p: Project) => void; onDelete: (id: string) => void }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: project.id })
  const style = { transform: CSS.Transform.toString(transform), transition, opacity: isDragging ? 0.4 : 1 }

  return (
    <div ref={setNodeRef} style={style}>
      <div className="group flex items-center gap-4 p-4 bg-white/3 border border-white/6 rounded-2xl hover:bg-white/5 hover:border-white/10 transition-all">
        <button className="touch-none cursor-grab active:cursor-grabbing text-white/55 hover:text-white/80 transition-colors" {...attributes} {...listeners} aria-label="Réordonner">
          <GripVertical className="w-4 h-4" />
        </button>

        {project.imageUrl ? (
          <div className="w-12 h-12 rounded-xl overflow-hidden shrink-0 relative">
            <Image src={project.imageUrl} alt={project.title} fill className="object-cover" />
          </div>
        ) : (
          <div className="w-12 h-12 rounded-xl bg-indigo-500/15 flex items-center justify-center shrink-0 text-indigo-400 font-bold">
            {project.title[0].toUpperCase()}
          </div>
        )}

        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-white/80 truncate">{project.title}</p>
          {project.description && <p className="text-xs text-white/55 truncate mt-0.5">{project.description}</p>}
          {project.technologies.length > 0 && (
            <div className="flex flex-wrap gap-1 mt-1.5">
              {project.technologies.slice(0, 4).map((t) => (
                <span key={t} className="text-[10px] px-1.5 py-0.5 bg-indigo-500/10 text-indigo-400 rounded-md">{t}</span>
              ))}
              {project.technologies.length > 4 && (
                <span className="text-[10px] px-1.5 py-0.5 bg-white/5 text-white/55 rounded-md">+{project.technologies.length - 4}</span>
              )}
            </div>
          )}
        </div>

        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 focus-within:opacity-100 [@media(hover:none)]:opacity-100 transition-opacity shrink-0">
          {project.link && (
            <a href={project.link} aria-label={`Ouvrir ${project.title}`} target="_blank" rel="noopener noreferrer"
              className="w-8 h-8 rounded-lg flex items-center justify-center text-white/55 hover:text-white/80 hover:bg-white/5 transition-all">
              <ExternalLink className="w-4 h-4" />
            </a>
          )}
          <button onClick={() => onEdit(project)}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-white/55 hover:text-white/80 hover:bg-white/5 transition-all" aria-label="Modifier">
            <Pencil className="w-4 h-4" />
          </button>
          <button onClick={() => onDelete(project.id)}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-white/55 hover:text-red-400 hover:bg-red-500/5 transition-all" aria-label="Supprimer">
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  )
}

export function ProjectsClient({ initialProjects }: { initialProjects: Project[] }) {
  const router = useRouter()
  const LIMIT = 15
  const [projects, setProjects] = useState(initialProjects)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editingProject, setEditingProject] = useState<Project | null>(null)
  const [form, setForm] = useState<ProjectFormData>(EMPTY_FORM)
  const [techInput, setTechInput] = useState("")
  const [isPending, startTransition] = useTransition()
  const [searchQuery, setSearchQuery] = useState("")
  const [showAll, setShowAll] = useState(false)

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  )

  function openCreate() { setEditingProject(null); setForm(EMPTY_FORM); setTechInput(""); setDialogOpen(true) }
  function openEdit(project: Project) {
    setEditingProject(project)
    setForm({ title: project.title, description: project.description ?? "", imageUrl: project.imageUrl ?? "", link: project.link ?? "", technologies: project.technologies })
    setTechInput("")
    setDialogOpen(true)
  }

  function addTech() {
    if (!techInput.trim()) return
    setForm((f) => ({ ...f, technologies: [...f.technologies, techInput.trim()] }))
    setTechInput("")
  }

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event
    if (!over || active.id === over.id) return
    const oldIndex = visibleItems.findIndex((p) => p.id === active.id)
    const newIndex = visibleItems.findIndex((p) => p.id === over.id)
    const reorderedVisible = arrayMove(visibleItems, oldIndex, newIndex)
    const reordered = [...reorderedVisible, ...projects.slice(visibleItems.length)]
    setProjects(reordered)
    startTransition(async () => { await reorderProjectsAction(reordered.map((p) => p.id)) })
  }

  function handleDelete(id: string) {
    startTransition(async () => {
      const result = await deleteProjectAction(id)
      if (result?.error) { toast.error(result.error); return }
      setProjects((p) => p.filter((x) => x.id !== id))
      toast.success("Projet supprimé")
    })
  }

  function handleSubmit() {
    startTransition(async () => {
      const result = editingProject ? await updateProjectAction(editingProject.id, form) : await createProjectAction(form)
      if (result?.error) { toast.error(result.error); return }
      toast.success(editingProject ? "Projet mis à jour" : "Projet créé !")
      setDialogOpen(false)
      router.refresh()
    })
  }

  const isSearching = searchQuery.trim().length > 0
  const filteredProjects = isSearching
    ? projects.filter(p =>
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.technologies.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()))
      )
    : projects

  const visibleItems = (!isSearching && !showAll) ? projects.slice(0, LIMIT) : projects
  const hasMore = !isSearching && !showAll && projects.length > LIMIT
  const hiddenCount = projects.length - LIMIT

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold text-white">Projets</h1>
            {projects.length > 0 && (
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-white/8 text-white/55 ml-2">{projects.length}</span>
            )}
          </div>
          <p className="text-white/55 text-sm mt-1">Gérez et organisez vos projets</p>
        </div>
        <button onClick={openCreate}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold transition-all shadow-[0_0_20px_rgba(99,102,241,0.3)] shrink-0">
          <Plus className="w-4 h-4" />
          Ajouter un projet
        </button>
      </div>

      {projects.length > 0 && (
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20 pointer-events-none" />
          <input
            type="text"
            placeholder="Rechercher un projet..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 bg-white/4 border border-white/8 rounded-xl text-sm text-white placeholder:text-white/50 outline-none focus:border-white/20 transition-colors"
          />
        </div>
      )}

      {isSearching ? (
        filteredProjects.length === 0 ? (
          <div className="text-center py-12 text-white/55 text-sm">
            Aucun projet ne correspond à &quot;{searchQuery}&quot;
          </div>
        ) : (
          <div className="space-y-3">
            {filteredProjects.map(project => (
              <SortableCard key={project.id} project={project} onEdit={openEdit} onDelete={handleDelete} />
            ))}
          </div>
        )
      ) : (
        projects.length === 0 ? (
          <div className="bg-white/3 border border-white/6 rounded-2xl py-20 text-center">
            <ImageIcon className="w-10 h-10 text-white/10 mx-auto mb-3" />
            <p className="text-white/55 text-sm">Aucun projet pour le moment</p>
            <button onClick={openCreate}
              className="mt-4 inline-flex items-center gap-1.5 text-sm text-indigo-400 hover:text-indigo-300 transition-colors">
              <Plus className="w-4 h-4" /> Créer mon premier projet
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
              <SortableContext items={visibleItems.map((p) => p.id)} strategy={verticalListSortingStrategy}>
                <div className="space-y-3">
                  {visibleItems.map((project) => (
                    <SortableCard key={project.id} project={project} onEdit={openEdit} onDelete={handleDelete} />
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
            {showAll && projects.length > LIMIT && (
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

      {/* Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="bg-[#111118] border border-white/10 text-white w-[calc(100%-2rem)] max-w-lg">
          <DialogHeader>
            <DialogTitle className="text-white">{editingProject ? "Modifier le projet" : "Nouveau projet"}</DialogTitle>
          </DialogHeader>

          <div className="space-y-4 py-2">
            <div className="space-y-1.5">
              <Label htmlFor="projectsclient-titre" className="text-white/55 text-xs">Titre *</Label>
              <Input id="projectsclient-titre" value={form.title} onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
                placeholder="Mon super projet"
                className="bg-white/5 border-white/8 text-white placeholder:text-white/50 focus-visible:ring-indigo-500" />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="projectsclient-description" className="text-white/55 text-xs">Description</Label>
              <Textarea id="projectsclient-description" value={form.description} onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
                placeholder="Décrivez votre projet..." rows={3}
                className="bg-white/5 border-white/8 text-white placeholder:text-white/50 focus-visible:ring-indigo-500 resize-none" />
            </div>
            <ImageUpload
              value={form.imageUrl}
              onChange={(url) => setForm((f) => ({ ...f, imageUrl: url }))}
              endpoint="projectImage"
              label="Image du projet"
              aspectRatio="video"
            />
            <div className="space-y-1.5">
              <Label htmlFor="projectsclient-lien-du-projet" className="text-white/55 text-xs">Lien du projet</Label>
              <Input id="projectsclient-lien-du-projet" value={form.link} onChange={(e) => setForm((f) => ({ ...f, link: e.target.value }))}
                placeholder="https://github.com/..."
                className="bg-white/5 border-white/8 text-white placeholder:text-white/50 focus-visible:ring-indigo-500" />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="projectsclient-technologies" className="text-white/55 text-xs">Technologies</Label>
              <div className="flex gap-2">
                <Input id="projectsclient-technologies" value={techInput} onChange={(e) => setTechInput(e.target.value)}
                  placeholder="React, TypeScript..."
                  onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addTech())}
                  className="bg-white/5 border-white/8 text-white placeholder:text-white/50 focus-visible:ring-indigo-500" />
                <button type="button" aria-label="Ajouter la technologie" onClick={addTech}
                  className="w-10 h-10 rounded-lg bg-white/5 border border-white/8 flex items-center justify-center text-white/55 hover:text-white hover:bg-white/10 transition-all shrink-0">
                  <Plus className="w-4 h-4" />
                </button>
              </div>
              {form.technologies.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {form.technologies.map((t) => (
                    <span key={t} className="inline-flex items-center gap-1 text-xs px-2.5 py-1 bg-indigo-500/15 text-indigo-400 rounded-lg">
                      {t}
                      <button onClick={() => setForm((f) => ({ ...f, technologies: f.technologies.filter((x) => x !== t) }))} aria-label="Retirer">
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>

          <DialogFooter>
            <button onClick={() => setDialogOpen(false)}
              className="px-4 py-2 rounded-xl border border-white/10 text-white/55 hover:text-white text-sm transition-all">
              Annuler
            </button>
            <button onClick={handleSubmit} disabled={isPending || !form.title}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold transition-all disabled:opacity-40">
              {isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
              {editingProject ? "Enregistrer" : "Créer"}
            </button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
