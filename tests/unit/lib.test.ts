import { readableTextOn } from "@/lib/color"
import { formatDate } from "@/lib/dates"
import { describe, expect, it } from "vitest"
import { toCsv } from "@/lib/csv"
import { contactMessageEmail } from "@/lib/email-templates"
import { isOptimizableImage } from "@/lib/image-hosts"
import { safeHttpUrl } from "@/lib/urls"

describe("safeHttpUrl", () => {
  it("accepte http et https", () => {
    expect(safeHttpUrl("https://example.com/a")).toBe("https://example.com/a")
    expect(safeHttpUrl("http://example.com")).toBe("http://example.com")
  })
  it.each(["javascript:alert(1)", "JaVaScRiPt:alert(1)", " javascript:alert(1)", "data:text/html,x", "/relatif", "", null])(
    "rejette %s", (url) => expect(safeHttpUrl(url)).toBeNull()
  )
})

describe("toCsv", () => {
  it("neutralise les formules et échappe les guillemets", () => {
    const csv = toCsv([{ Nom: '=HYPERLINK("http://x")', Total: -3 }])
    expect(csv).toBe('"Nom";"Total"\r\n"\'=HYPERLINK(""http://x"")";"-3"')
  })
})

describe("contactMessageEmail", () => {
  it("échappe tout ce que saisit le visiteur", () => {
    const html = contactMessageEmail({
      name: "<img src=x onerror=alert(1)>", email: 'a"b@example.com', message: "<script>x</script>",
      username: "alice", appUrl: "http://localhost:3000",
    })
    expect(html).not.toMatch(/<img|<script/)
    expect(html).toContain("&lt;script&gt;")
    expect(html).toContain("a&quot;b@example.com")
  })
})

describe("isOptimizableImage", () => {
  it.each([
    ["https://images.unsplash.com/x", true],
    ["https://abc.ufs.sh/f/x", true],
    ["/local.png", true],
    ["https://evil.example/x.png", false],
    ["https://ufs.sh.evil.example/x", false],
    ["https://evilufs.sh/x", false],
    ["http://images.unsplash.com/x", false],
    ["//evil.example/x", false],
  ])("%s → %s", (url, expected) => expect(isOptimizableImage(url)).toBe(expected))
})

describe("formatDate", () => {
  it("donne le même texte quel que soit le fuseau de la machine", () => {
    const previous = process.env.TZ
    try {
      for (const tz of ["UTC", "America/New_York", "Asia/Tokyo"]) {
        process.env.TZ = tz
        expect(formatDate("2026-03-05T23:30:00Z", "dd/MM/yyyy HH:mm")).toBe("05/03/2026 23:30")
      }
    } finally {
      if (previous === undefined) delete process.env.TZ
      else process.env.TZ = previous
    }
  })
})

describe("readableTextOn", () => {
  it("choisit un texte lisible selon la couleur de fond", () => {
    expect(readableTextOn("#1D4ED8")).toBe("#ffffff")
    expect(readableTextOn("#000000")).toBe("#ffffff")
    expect(readableTextOn("#F59E0B")).toBe("#000000")
    expect(readableTextOn("#10B981")).toBe("#000000")
    expect(readableTextOn("couleur invalide")).toBe("#ffffff")
  })
})
