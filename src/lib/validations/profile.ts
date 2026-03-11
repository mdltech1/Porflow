import { z } from "zod"

export const profileSchema = z.object({
  name: z.string().min(2, "Nom trop court").max(50),
  profession: z.string().max(100).optional(),
  bio: z.string().max(500).optional(),
  image: z.string().url().optional().or(z.literal("")),
})

export const usernameSchema = z.object({
  username: z
    .string()
    .min(3, "Minimum 3 caractères")
    .max(30, "Maximum 30 caractères")
    .regex(/^[a-z0-9-]+$/, "Uniquement lettres minuscules, chiffres et tirets"),
})

export const skillsSchema = z.object({
  skills: z.array(
    z.object({
      name: z.string().min(1),
      level: z.number().min(0).max(100),
      category: z.string().optional(),
    })
  ),
})

export const templateSchema = z.object({
  template: z.enum(["minimal", "creative", "business", "developer", "artist"]),
  themeColor: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
  font: z.enum(["inter", "poppins", "outfit"]),
})

export type ProfileInput = z.infer<typeof profileSchema>
export type UsernameInput = z.infer<typeof usernameSchema>
export type SkillsInput = z.infer<typeof skillsSchema>
export type TemplateInput = z.infer<typeof templateSchema>
