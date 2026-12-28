import { z } from "zod"
import { httpUrl, imageUrl, optionalText, requiredText } from "./common"

export const projectSchema = z.object({
  title: requiredText("Titre", 100),
  description: optionalText(1000),
  imageUrl: imageUrl.or(z.literal("")).nullish().transform((v) => v || null),
  link: httpUrl.or(z.literal("")).nullish().transform((v) => v || null),
  technologies: z.array(z.string().trim().min(1).max(40)).max(30).default([]),
})

export type ProjectInput = z.input<typeof projectSchema>
