/**
 * Convertit les designOptions en classes CSS / valeurs CSS applicables aux templates.
 */

type DesignOptions = {
  fontSize?: "sm" | "md" | "lg"
  textAlign?: "left" | "center" | "right"
  spacing?: "compact" | "normal" | "spacious"
  borderRadius?: "sharp" | "rounded" | "pill"
  showDividers?: boolean
  projectsLayout?: "list" | "grid-2" | "grid-3"
  skillsDisplay?: "bars" | "tags" | "grid"
  animSpeed?: "none" | "subtle" | "full"
}

export function getDesignTokens(opts?: DesignOptions | null) {
  const o = opts ?? {}

  const fontSizeBase = {
    sm: { hero: "text-4xl sm:text-5xl", heading: "text-2xl", body: "text-sm", label: "text-xs" },
    md: { hero: "text-5xl sm:text-6xl", heading: "text-3xl", body: "text-base", label: "text-sm" },
    lg: { hero: "text-6xl sm:text-7xl", heading: "text-4xl", body: "text-lg",  label: "text-base" },
  }[o.fontSize ?? "md"]

  const align = {
    left:   { text: "text-left",   items: "items-start",  justify: "justify-start" },
    center: { text: "text-center", items: "items-center", justify: "justify-center" },
    right:  { text: "text-right",  items: "items-end",    justify: "justify-end" },
  }[o.textAlign ?? "left"]

  const gap = {
    compact:  { section: "py-12", card: "gap-3", inner: "space-y-4" },
    normal:   { section: "py-20", card: "gap-5", inner: "space-y-6" },
    spacious: { section: "py-28", card: "gap-7", inner: "space-y-10" },
  }[o.spacing ?? "normal"]

  const radius = {
    sharp:   { card: "rounded-none",  button: "rounded-sm",   badge: "rounded-sm" },
    rounded: { card: "rounded-2xl",   button: "rounded-xl",   badge: "rounded-lg" },
    pill:    { card: "rounded-3xl",   button: "rounded-full", badge: "rounded-full" },
  }[o.borderRadius ?? "rounded"]

  const dividers = o.showDividers ?? true

  const projectsGrid = {
    "list":   "grid-cols-1",
    "grid-2": "grid-cols-1 sm:grid-cols-2",
    "grid-3": "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
  }[o.projectsLayout ?? "grid-2"]

  const projectsIsList = (o.projectsLayout ?? "grid-2") === "list"

  const skillsDisplay = o.skillsDisplay ?? "tags"

  const anim = {
    none:   { duration: 0,    stagger: 0 },
    subtle: { duration: 0.3,  stagger: 0.05 },
    full:   { duration: 0.55, stagger: 0.08 },
  }[o.animSpeed ?? "full"]

  return { fontSizeBase, align, gap, radius, dividers, projectsGrid, projectsIsList, skillsDisplay, anim }
}

export type DesignTokens = ReturnType<typeof getDesignTokens>
