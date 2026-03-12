/**
 * Convertit les designOptions en classes CSS / valeurs CSS applicables aux templates.
 */

type DesignOptions = {
  fontSize?: "sm" | "md" | "lg"
  textAlign?: "left" | "center"
  spacing?: "compact" | "normal" | "spacious"
  borderRadius?: "sharp" | "rounded" | "pill"
  showDividers?: boolean
}

export function getDesignTokens(opts?: DesignOptions | null) {
  const o = opts ?? {}

  const fontSizeBase = {
    sm: { hero: "text-4xl sm:text-5xl", heading: "text-2xl", body: "text-sm", label: "text-xs" },
    md: { hero: "text-5xl sm:text-6xl", heading: "text-3xl", body: "text-base", label: "text-sm" },
    lg: { hero: "text-6xl sm:text-7xl", heading: "text-4xl", body: "text-lg",  label: "text-base" },
  }[o.fontSize ?? "md"]

  const align = {
    left:   { text: "text-left",   items: "items-start", justify: "justify-start" },
    center: { text: "text-center", items: "items-center", justify: "justify-center" },
  }[o.textAlign ?? "left"]

  const gap = {
    compact:  { section: "py-12", card: "gap-3", inner: "space-y-4" },
    normal:   { section: "py-20", card: "gap-5", inner: "space-y-6" },
    spacious: { section: "py-28", card: "gap-7", inner: "space-y-10" },
  }[o.spacing ?? "normal"]

  const radius = {
    sharp:   { card: "rounded-none", button: "rounded-sm",  badge: "rounded-sm" },
    rounded: { card: "rounded-2xl",  button: "rounded-xl",  badge: "rounded-lg" },
    pill:    { card: "rounded-3xl",  button: "rounded-full", badge: "rounded-full" },
  }[o.borderRadius ?? "rounded"]

  const dividers = o.showDividers ?? true

  return { fontSizeBase, align, gap, radius, dividers }
}

export type DesignTokens = ReturnType<typeof getDesignTokens>
