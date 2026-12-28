/** Luminance relative WCAG d'une couleur `#rrggbb`. */
function luminance(hex: string): number {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

/** Texte blanc si le contraste atteint 4,5:1 (WCAG AA) sur ce fond, noir sinon. */
export function readableTextOn(background: string): "#ffffff" | "#000000" {
  if (!/^#[0-9a-f]{6}$/i.test(background)) return "#ffffff"
  return 1.05 / (luminance(background) + 0.05) >= 4.5 ? "#ffffff" : "#000000"
}
