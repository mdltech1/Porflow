import { SITE_HOST } from "@/lib/site"
import { ImageResponse } from "next/og"
import { getFullPortfolioData } from "@/services/portfolio.service"

export const runtime = "nodejs"

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const username = searchParams.get("username")

  if (!username || username.length > 30) {
    return new Response("Missing username", { status: 400 })
  }

  try {
    const data = await getFullPortfolioData(username)
    // Un portfolio non publié ne doit rien révéler ici non plus.
    if (!data?.portfolio.isPublished) return new Response("Not found", { status: 404 })
    const { user, portfolio } = data

    const name = user.name ?? username
    const profession = user.profession ?? "Portfolio"
    const bio = user.bio ?? ""
    const color = portfolio.themeColor

    return new ImageResponse(
      (
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            justifyContent: "flex-end",
            background: `linear-gradient(135deg, ${color}20 0%, white 100%)`,
            padding: "60px",
            fontFamily: "sans-serif",
          }}
        >
          {/* Decoration */}
          <div style={{
            position: "absolute",
            top: 0,
            right: 0,
            width: "400px",
            height: "400px",
            borderRadius: "50%",
            background: color,
            opacity: 0.1,
            transform: "translate(100px, -100px)",
          }} />

          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <span style={{
              fontSize: "16px",
              color: color,
              fontWeight: 600,
              textTransform: "uppercase",
              letterSpacing: "2px",
            }}>
              {`${SITE_HOST}/${username}`}
            </span>
            <h1 style={{ fontSize: "64px", fontWeight: 800, color: "#111", margin: 0, lineHeight: 1.1 }}>
              {name}
            </h1>
            <p style={{ fontSize: "28px", color: color, margin: 0, fontWeight: 600 }}>
              {profession}
            </p>
            {bio && (
              <p style={{ fontSize: "18px", color: "#666", margin: 0, maxWidth: "700px", lineHeight: 1.5 }}>
                {bio.length > 120 ? `${bio.slice(0, 120)}…` : bio}
              </p>
            )}
          </div>

          <div style={{
            position: "absolute",
            bottom: "40px",
            right: "60px",
            display: "flex",
            alignItems: "center",
            gap: "8px",
          }}>
            <span style={{ fontSize: "20px", fontWeight: 700, color: color }}>Portflow</span>
          </div>
        </div>
      ),
      {
        width: 1200,
        height: 630,
        headers: { "Cache-Control": "public, max-age=3600, s-maxage=3600, stale-while-revalidate=86400" },
      }
    )
  } catch (err) {
    console.error("[og]", err)
    return new Response("Error generating image", { status: 500 })
  }
}
