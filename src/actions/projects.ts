"use server"

import {
  createOwned, deleteOwned, reorderOwned, updateOwned,
} from "@/services/owned-items.service"
import { projectSchema, type ProjectInput } from "@/lib/validations/project"

export async function createProjectAction(data: ProjectInput) {
  return createOwned("projects", projectSchema, data)
}

export async function updateProjectAction(id: string, data: ProjectInput) {
  return updateOwned("projects", projectSchema, id, data)
}

export async function deleteProjectAction(id: string) {
  return deleteOwned("projects", id)
}

export async function reorderProjectsAction(ids: string[]) {
  return reorderOwned("projects", ids)
}
