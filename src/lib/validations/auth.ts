import { z } from "zod"

export const emailSchema = z.string().trim().toLowerCase().pipe(z.email("Email invalide").max(254))

export const passwordSchema = z
  .string()
  .min(8, "Minimum 8 caractères")
  .regex(/[A-Z]/, "Au moins une majuscule")
  .regex(/[0-9]/, "Au moins un chiffre")
  // bcrypt ignore silencieusement tout ce qui dépasse 72 octets.
  .refine((v) => new TextEncoder().encode(v).length <= 72, "Maximum 72 octets")

export const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, "Mot de passe requis").max(200),
})

export const signupSchema = z.object({
  name: z.string().trim().min(2, "Nom trop court").max(50),
  email: emailSchema,
  password: passwordSchema,
})

export type LoginInput = z.infer<typeof loginSchema>
export type SignupInput = z.infer<typeof signupSchema>
