"use client"

import { useState, useTransition } from "react"
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core"
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  arrayMove,
  useSortable,
} from "@dnd-kit/sortable"
import { CSS } from "@dnd-kit/utilities"
import { createProjectAction, updateProjectAction, deleteProjectAction, reorderProjectsAction } from "@/actions/projects"
import type { Project } from "@/db/schema"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog"
import { toast } from "sonner"
import { GripVertical, Plus, Pencil, Trash2, ExternalLink, Loader2, X, Image as ImageIcon } from "lucide-react"
import Image from "next/image"

interface ProjectFormData {
  title: string
  description: string
  imageUrl: string
  link: string
  technologies: string[]
}

const EMPTY_FORM: ProjectFormData = { title: "", description: "", imageUrl: "", link: "", technologies: [] }

function SortableProjectCard({
  project,
  onEdit,
  onDelete,
}: {
  project: Project
  onEdit: (p: Project) => void
  onDelete: (id: string) => void
}) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: project.id })
  const style = { transform: CSS.Transform.toString(transform), transition, opacity: isDragging ? 0.5 : 1 }

  return (
    <div ref={setNodeRef} style={style}>
      <Card className="group">
        <CardContent className="p-4 flex items-center gap-4">
          <button className="cursor-grab active:cursor-grabbing text-muted-foreground hover:text-foreground" {...attributes} {...listeners}>
            <GripVertical className="w-5 h-5" />
          </button>

          {project.imageUrl ? (
            <div className="w-14 h-14 rounded-lg overflow-hidden shrink-0 bg-muted relative">
              <Image src={project.imageUrl} alt={project.title} fill className="object-cover" />
            </div>
          ) : (
            <div className="w-14 h-14 rounded-lg bg-indigo-100 dark:bg-indigo-900 flex items-center justify-center shrink-0">
              <ImageIcon className="w-6 h-6 text-indigo-600" />
            </div>
          )}

          <div className="flex-1 min-w-0">
            <p className="font-medium truncate">{project.title}</p>
            {project.description && (
              <p className="text-sm text-muted-foreground truncate">{project.description}</p>
            )}
            {project.technologies.length > 0 && (
              <div className="flex flex-wrap gap-1 mt-1.5">
                {project.technologies.slice(0, 4).map((t) => (
                  <Badge key={t} variant="secondary" className="text-xs px-1.5 py-0">{t}</Badge>
                ))}
                {project.technologies.length > 4 && (
                  <Badge variant="secondary" className="text-xs px-1.5 py-0">+{project.technologies.length - 4}</Badge>
                )}
              </div>
            )}
          </div>

          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
            {project.link && (
              <Button variant="ghost" size="icon" className="w-8 h-8" asChild>
                <a href={project.link} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="w-4 h-4" />
                </a>
              </Button>
            )}
            <Button variant="ghost" size="icon" className="w-8 h-8" onClick={() => onEdit(project)}>
              <Pencil className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="icon" className="w-8 h-8 hover:text-destructive" onClick={() => onDelete(project.id)}>
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export function ProjectsClient({ initialProjects }: { initialProjects: Project[] }) {
  const [projects, setProjects] = useState(initialProjects)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editingProject, setEditingProject] = useState<Project | null>(null)
  const [form, setForm] = useState<ProjectFormData>(EMPTY_FORM)
  const [techInput, setTechInput] = useState("")
  const [isPending, startTransition] = useTransition()

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  )

  function openCreate() {
    setEditingProject(null)
    setForm(EMPTY_FORM)
    setTechInput("")
    setDialogOpen(true)
  }

  function openEdit(project: Project) {
    setEditingProject(project)
    setForm({
      title: project.title,
      description: project.description ?? "",
      imageUrl: project.imageUrl ?? "",
      link: project.link ?? "",
      technologies: project.technologies,
    })
    setTechInput("")
    setDialogOpen(true)
  }

  function addTech() {
    if (!techInput.trim()) return
    setForm((f) => ({ ...f, technologies: [...f.technologies, techInput.trim()] }))
    setTechInput("")
  }

  function removeTech(t: string) {
    setForm((f) => ({ ...f, technologies: f.technologies.filter((x) => x !== t) }))
  }

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event
    if (!over || active.id === over.id) return

    const oldIndex = projects.findIndex((p) => p.id === active.id)
    const newIndex = projects.findIndex((p) => p.id === over.id)
    const reordered = arrayMove(projects, oldIndex, newIndex)
    setProjects(reordered)

    startTransition(async () => {
      await reorderProjectsAction(reordered.map((p) => p.id))
    })
  }

  function handleDelete(id: string) {
    startTransition(async () => {
      const result = await deleteProjectAction(id)
      if (result?.error) {
        toast.error(result.error)
      } else {
        setProjects((p) => p.filter((x) => x.id !== id))
        toast.success("Projet supprimé")
      }
    })
  }

  function handleSubmit() {
    startTransition(async () => {
      const result = editingProject
        ? await updateProjectAction(editingProject.id, form)
        : await createProjectAction(form)

      if (result?.error) {
        toast.error(result.error)
        return
      }

      toast.success(editingProject ? "Projet mis à jour" : "Projet créé !")
      setDialogOpen(false)
      // Refresh by reloading — in production use router.refresh()
      window.location.reload()
    })
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <Button onClick={openCreate} className="bg-indigo-600 hover:bg-indigo-700">
          <Plus className="w-4 h-4 mr-2" />
          Ajouter un projet
        </Button>
      </div>

      {projects.length === 0 ? (
        <Card>
          <CardContent className="py-16 text-center">
            <ImageIcon className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground mb-4">Aucun projet pour le moment</p>
            <Button onClick={openCreate} className="bg-indigo-600 hover:bg-indigo-700">
              <Plus className="w-4 h-4 mr-2" />
              Créer mon premier projet
            </Button>
          </CardContent>
        </Card>
      ) : (
        <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
          <SortableContext items={projects.map((p) => p.id)} strategy={verticalListSortingStrategy}>
            <div className="space-y-3">
              {projects.map((project) => (
                <SortableProjectCard
                  key={project.id}
                  project={project}
                  onEdit={openEdit}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          </SortableContext>
        </DndContext>
      )}

      {/* Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>{editingProject ? "Modifier le projet" : "Nouveau projet"}</DialogTitle>
          </DialogHeader>

          <div className="space-y-4 py-2">
            <div className="space-y-2">
              <Label>Titre *</Label>
              <Input value={form.title} onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))} placeholder="Mon super projet" />
            </div>
            <div className="space-y-2">
              <Label>Description</Label>
              <Textarea
                value={form.description}
                onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
                placeholder="Décrivez votre projet..."
                rows={3}
              />
            </div>
            <div className="space-y-2">
              <Label>Image (URL)</Label>
              <Input value={form.imageUrl} onChange={(e) => setForm((f) => ({ ...f, imageUrl: e.target.value }))} placeholder="https://..." />
            </div>
            <div className="space-y-2">
              <Label>Lien</Label>
              <Input value={form.link} onChange={(e) => setForm((f) => ({ ...f, link: e.target.value }))} placeholder="https://github.com/..." />
            </div>
            <div className="space-y-2">
              <Label>Technologies</Label>
              <div className="flex gap-2">
                <Input
                  value={techInput}
                  onChange={(e) => setTechInput(e.target.value)}
                  placeholder="React, TypeScript..."
                  onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addTech())}
                />
                <Button type="button" variant="outline" size="icon" onClick={addTech}>
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {form.technologies.map((t) => (
                  <Badge key={t} variant="secondary" className="gap-1">
                    {t}
                    <button onClick={() => removeTech(t)}>
                      <X className="w-3 h-3" />
                    </button>
                  </Badge>
                ))}
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setDialogOpen(false)}>Annuler</Button>
            <Button onClick={handleSubmit} disabled={isPending || !form.title} className="bg-indigo-600 hover:bg-indigo-700">
              {isPending ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : null}
              {editingProject ? "Enregistrer" : "Créer"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
