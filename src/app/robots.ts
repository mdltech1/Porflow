import type { MetadataRoute } from "next"

export default function robots(): MetadataRoute.Robots {
  const url = process.env.NEXT_PUBLIC_APP_URL ?? "https://portflow.site"
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin", "/api/", "/dashboard", "/onboarding"],
      },
    ],
    sitemap: `${url}/sitemap.xml`,
  }
}
