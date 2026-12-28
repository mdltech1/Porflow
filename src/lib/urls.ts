/**
 * Ne laisse passer que http(s). Bloque notamment `javascript:` et `data:`,
 * que React n'empêche pas dans un attribut `href`.
 */
export function safeHttpUrl(value: string | null | undefined): string | null {
  if (!value) return null
  try {
    const { protocol } = new URL(value)
    return protocol === "https:" || protocol === "http:" ? value : null
  } catch {
    return null
  }
}
