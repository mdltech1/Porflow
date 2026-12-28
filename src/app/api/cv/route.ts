import { renderToBuffer } from "@react-pdf/renderer"
import { auth } from "@/auth"
import { CVDocument } from "@/lib/cv-pdf"
import { getDashboardData } from "@/services/portfolio.service"

export async function GET() {
  const session = await auth()
  if (!session?.user?.id) return new Response("Non authentifié", { status: 401 })

  const data = await getDashboardData(session.user.id)
  if (!data) return new Response("Portfolio introuvable", { status: 404 })

  const buffer = await renderToBuffer(CVDocument({ data }))

  return new Response(new Uint8Array(buffer), {
    headers: {
      "Content-Type": "application/pdf",
      // Le username est restreint à [a-z0-9-] : aucun caractère à échapper dans l'en-tête.
      "Content-Disposition": `attachment; filename="cv-${data.portfolio.username}.pdf"`,
      "Cache-Control": "private, no-store",
    },
  })
}
