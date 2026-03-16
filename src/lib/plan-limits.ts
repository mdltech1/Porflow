// Client-safe — no Stripe SDK import
const FREE_LIMITS = {
  projects: 6,
  skills: 8,
  templates: ["minimal", "creative"],
}

export type PlanName = "free" | "pro"

export function getPlanLimits(plan: string) {
  if (plan === "pro") {
    return { projects: Infinity, skills: Infinity, templates: ALL_TEMPLATES }
  }
  return FREE_LIMITS
}

export function canUseTemplate(plan: string, templateId: string): boolean {
  if (plan === "pro") return true
  return FREE_LIMITS.templates.includes(templateId)
}

export function canAddProject(plan: string, currentCount: number): boolean {
  if (plan === "pro") return true
  return currentCount < FREE_LIMITS.projects
}

export function canAddSkill(plan: string, currentCount: number): boolean {
  if (plan === "pro") return true
  return currentCount < FREE_LIMITS.skills
}

export function hasAnalytics(plan: string): boolean {
  return plan === "pro"
}

export function canRemoveBranding(plan: string): boolean {
  return plan === "pro"
}

export function canUseCustomDomain(plan: string): boolean {
  return plan === "pro"
}

// Templates disponibles par plan
export const FREE_TEMPLATES = ["minimal", "creative"]
export const ALL_TEMPLATES = [
  "minimal", "creative", "business", "developer", "artist",
  "consultant", "founder", "photographer",
  "academic", "video", "designer", "agency",
]
