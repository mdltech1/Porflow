// All features are free — no plan restrictions
export type PlanName = "free" | "pro" | "business"

export const ALL_TEMPLATES = [
  "minimal", "creative", "business", "developer", "artist",
  "consultant", "founder", "photographer",
  "academic", "video", "designer", "agency",
]

export const FREE_TEMPLATES = ALL_TEMPLATES

export function getPlanLimits(_plan: string) {
  return { projects: Infinity, skills: Infinity, templates: ALL_TEMPLATES }
}

export function canUseTemplate(_plan: string, _templateId: string): boolean {
  return true
}

export function canAddProject(_plan: string, _currentCount: number): boolean {
  return true
}

export function canAddSkill(_plan: string, _currentCount: number): boolean {
  return true
}

export function hasAnalytics(_plan: string): boolean {
  return true
}

export function canRemoveBranding(_plan: string): boolean {
  return true
}

export function canUseCustomDomain(_plan: string): boolean {
  return true
}
