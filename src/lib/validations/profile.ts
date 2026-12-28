import { z } from "zod"
import { TEMPLATE_IDS } from "@/lib/templates"
import { imageUrl } from "./common"
import { skillSchema } from "./portfolio-items"

export const profileSchema = z.object({
  name: z.string().trim().min(2, "Nom trop court").max(50),
  profession: z.string().trim().max(100).optional(),
  bio: z.string().trim().max(500).optional(),
  image: imageUrl.optional().or(z.literal("")),
})

/** Segments d'URL déjà utilisés par l'application (ou à protéger de l'usurpation). */
export const RESERVED_USERNAMES: ReadonlySet<string> = new Set([
  "dashboard", "login", "signup", "admin", "api", "onboarding", "forgot-password",
  "reset-password", "blog", "docs", "support", "cgu", "confidentialite", "cookies",
  "mentions-legales", "portflow", "www", "static", "assets",
])

export const usernameSchema = z
  .string()
  .min(3, "Minimum 3 caractères")
  .max(30, "Maximum 30 caractères")
  .regex(/^[a-z0-9-]+$/, "Uniquement lettres minuscules, chiffres et tirets")
  .refine((v) => !RESERVED_USERNAMES.has(v), "Ce nom d'utilisateur est réservé")

const SECTION_IDS = ["projects", "skills", "experience", "contact", "education", "services"] as const
const sectionId = z.enum(SECTION_IDS)

export const designSchema = z.object({
  template: z.enum(TEMPLATE_IDS),
  themeColor: z.string().regex(/^#[0-9A-Fa-f]{6}$/, "Couleur invalide"),
  font: z.enum(["inter", "poppins", "outfit"]),
})

export const portfolioDesignSchema = designSchema.extend({
  sectionsVisible: z.object({
    projects: z.boolean(),
    skills: z.boolean(),
    experience: z.boolean(),
    contact: z.boolean(),
    education: z.boolean(),
    services: z.boolean(),
    order: z.array(sectionId).max(SECTION_IDS.length),
    titles: z.partialRecord(sectionId, z.string().max(60)),
  }),
  designOptions: z.object({
    fontSize: z.enum(["sm", "md", "lg"]),
    textAlign: z.enum(["left", "center", "right"]),
    spacing: z.enum(["compact", "normal", "spacious"]),
    borderRadius: z.enum(["sharp", "rounded", "pill"]),
    showDividers: z.boolean(),
    projectsLayout: z.enum(["list", "grid-2", "grid-3"]),
    skillsDisplay: z.enum(["bars", "tags", "grid"]),
    animSpeed: z.enum(["none", "subtle", "full"]),
  }).optional(),
})

export const onboardingSchema = designSchema.extend({
  profile: profileSchema,
  skills: z.array(skillSchema).max(50),
  username: usernameSchema,
})

export type ProfileInput = z.infer<typeof profileSchema>
