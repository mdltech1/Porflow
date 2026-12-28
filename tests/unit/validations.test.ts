import { describe, expect, it } from "vitest"
import { emailSchema, passwordSchema } from "@/lib/validations/auth"
import { experienceSchema } from "@/lib/validations/portfolio-items"
import { designSchema, usernameSchema } from "@/lib/validations/profile"
import { projectSchema } from "@/lib/validations/project"

describe("usernameSchema", () => {
  it("accepte un nom valide", () => expect(usernameSchema.parse("jean-dupont")).toBe("jean-dupont"))
  it.each(["ab", "Jean", "a b c", "admin", "forgot-password", "cgu", "../etc"])(
    "rejette %s", (name) => expect(usernameSchema.safeParse(name).success).toBe(false)
  )
})

describe("passwordSchema", () => {
  it("applique la politique de mot de passe", () => {
    expect(passwordSchema.safeParse("Motdepasse1").success).toBe(true)
    expect(passwordSchema.safeParse("motdepasse1").success).toBe(false)
    expect(passwordSchema.safeParse("Motdepasse").success).toBe(false)
  })
  it("refuse ce que bcrypt tronquerait", () => {
    expect(passwordSchema.safeParse(`A1${"é".repeat(36)}`).success).toBe(false)
  })
})

it("normalise l'email", () => expect(emailSchema.parse("  Jean@Example.COM ")).toBe("jean@example.com"))

describe("projectSchema", () => {
  it("refuse un lien javascript:", () => {
    expect(projectSchema.safeParse({ title: "x", link: "javascript:alert(1)" }).success).toBe(false)
  })
  it("convertit les champs vides en null", () => {
    expect(projectSchema.parse({ title: "x", link: "", imageUrl: "" })).toMatchObject({ link: null, imageUrl: null })
  })
})

it("effacer une date de fin produit null", () => {
  const value = experienceSchema.parse({ company: "A", role: "B", startDate: "2020", endDate: "", description: " " })
  expect(value).toMatchObject({ endDate: null, description: null })
})

it("refuse un thème ou un template inconnu", () => {
  expect(designSchema.safeParse({ template: "agency", themeColor: "#112233", font: "inter" }).success).toBe(true)
  expect(designSchema.safeParse({ template: "nope", themeColor: "#112233", font: "inter" }).success).toBe(false)
  expect(designSchema.safeParse({ template: "agency", themeColor: "red;x", font: "inter" }).success).toBe(false)
})
