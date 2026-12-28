import "server-only"
import { createHmac } from "node:crypto"
import { headers } from "next/headers"

/**
 * IP du client telle que transmise par la plateforme. Ces en-têtes ne sont fiables
 * que derrière un proxy qui les réécrit (Vercel, nginx, etc.).
 */
export async function getClientIp(): Promise<string | undefined> {
  const h = await headers()
  return (
    h.get("x-vercel-forwarded-for") ??
    h.get("x-real-ip") ??
    h.get("x-forwarded-for")?.split(",")[0].trim() ??
    undefined
  )
}

/** Empreinte à clé : permet de comparer des valeurs sans stocker la donnée personnelle. */
export function fingerprint(value: string): string {
  const secret = process.env.AUTH_SECRET
  if (!secret) throw new Error("AUTH_SECRET manquant")
  return createHmac("sha256", secret).update(value).digest("hex")
}
