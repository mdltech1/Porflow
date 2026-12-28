import { z } from "zod"

/** Texte facultatif : une chaîne vide devient `null`, ce qui efface la valeur en base. */
export const optionalText = (max: number) =>
  z.string().trim().max(max, `Maximum ${max} caractères`).nullish().transform((v) => v || null)

export const requiredText = (label: string, max: number) =>
  z.string().trim().min(1, `${label} requis`).max(max, `${label} : maximum ${max} caractères`)

export const httpUrl = z.url({ protocol: /^https?$/, error: "URL invalide (http ou https)" }).max(2048)
export const imageUrl = z.url({ protocol: /^https$/, error: "URL d'image invalide (https requis)" }).max(2048)
