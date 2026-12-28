"use server"

import {
  createOwned, deleteOwned, reorderOwned, updateOwned,
} from "@/services/owned-items.service"
import { skillSchema, type SkillInput } from "@/lib/validations/portfolio-items"

export async function createSkillAction(data: SkillInput) {
  return createOwned("skills", skillSchema, data)
}

export async function updateSkillAction(id: string, data: SkillInput) {
  return updateOwned("skills", skillSchema, id, data)
}

export async function deleteSkillAction(id: string) {
  return deleteOwned("skills", id)
}

export async function reorderSkillsAction(ids: string[]) {
  return reorderOwned("skills", ids)
}
