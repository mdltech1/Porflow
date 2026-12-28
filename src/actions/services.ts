"use server"

import {
  createOwned, deleteOwned, reorderOwned, updateOwned,
} from "@/services/owned-items.service"
import { serviceSchema, type ServiceInput } from "@/lib/validations/portfolio-items"

export async function createServiceAction(data: ServiceInput) {
  return createOwned("services", serviceSchema, data)
}

export async function updateServiceAction(id: string, data: ServiceInput) {
  return updateOwned("services", serviceSchema, id, data)
}

export async function deleteServiceAction(id: string) {
  return deleteOwned("services", id)
}

export async function reorderServicesAction(ids: string[]) {
  return reorderOwned("services", ids)
}
