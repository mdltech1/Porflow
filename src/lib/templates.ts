/** Source unique des identifiants de templates (validation serveur + rendu). */
export const TEMPLATE_IDS = [
  "minimal", "creative", "business", "developer", "artist",
  "consultant", "founder", "photographer",
  "academic", "video", "designer", "agency",
] as const

export type TemplateName = (typeof TEMPLATE_IDS)[number]
