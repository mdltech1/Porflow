"use server"

import {
  createOwned, deleteOwned, reorderOwned, updateOwned,
} from "@/services/owned-items.service"
import { educationSchema, type EducationInput } from "@/lib/validations/portfolio-items"

export async function createEducationAction(data: EducationInput) {
  return createOwned("education", educationSchema, data)
}

export async function updateEducationAction(id: string, data: EducationInput) {
  return updateOwned("education", educationSchema, id, data)
}

export async function deleteEducationAction(id: string) {
  return deleteOwned("education", id)
}

export async function reorderEducationAction(ids: string[]) {
  return reorderOwned("education", ids)
}
