import { z } from "zod"
import { optionalText, requiredText } from "./common"

export const skillSchema = z.object({
  name: requiredText("Nom", 60),
  level: z.number().int().min(0).max(100),
  category: optionalText(60),
})

export const experienceSchema = z.object({
  company: requiredText("Entreprise", 120),
  role: requiredText("Poste", 120),
  startDate: requiredText("Date de début", 20),
  endDate: optionalText(20),
  description: optionalText(2000),
})

export const educationSchema = z.object({
  school: requiredText("École", 120),
  degree: requiredText("Diplôme", 120),
  field: optionalText(120),
  startDate: requiredText("Date de début", 20),
  endDate: optionalText(20),
  description: optionalText(2000),
})

export const serviceSchema = z.object({
  title: requiredText("Titre", 120),
  description: optionalText(2000),
  price: optionalText(60),
})

export type SkillInput = z.input<typeof skillSchema>
export type ExperienceInput = z.input<typeof experienceSchema>
export type EducationInput = z.input<typeof educationSchema>
export type ServiceInput = z.input<typeof serviceSchema>
