import { z } from "zod"

export const projectSchema = z.object({
  title: z.string().min(1, "Titre requis").max(100),
  description: z.string().max(1000).optional(),
  imageUrl: z.string().url("URL invalide").optional().or(z.literal("")),
  link: z.string().url("URL invalide").optional().or(z.literal("")),
  technologies: z.array(z.string()).default([]),
})

export type ProjectInput = z.infer<typeof projectSchema>
