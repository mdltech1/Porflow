"use server"

import {
  createOwned, deleteOwned, reorderOwned, updateOwned,
} from "@/services/owned-items.service"
import { experienceSchema, type ExperienceInput } from "@/lib/validations/portfolio-items"

export async function createExperienceAction(data: ExperienceInput) {
  return createOwned("experiences", experienceSchema, data)
}

export async function updateExperienceAction(id: string, data: ExperienceInput) {
  return updateOwned("experiences", experienceSchema, id, data)
}

export async function deleteExperienceAction(id: string) {
  return deleteOwned("experiences", id)
}

export async function reorderExperiencesAction(ids: string[]) {
  return reorderOwned("experiences", ids)
}
