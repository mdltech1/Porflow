/** Hôtes autorisés pour l'optimiseur d'images. Partagé avec next.config.ts. */
export const IMAGE_HOSTS = [
  "images.unsplash.com",
  "lh3.googleusercontent.com",
  "avatars.githubusercontent.com",
  "img.youtube.com",
  "utfs.io",
  "*.ufs.sh",
]

export function isOptimizableImage(src: string): boolean {
  if (src.startsWith("/") && !src.startsWith("//")) return true
  try {
    const { protocol, hostname } = new URL(src)
    return protocol === "https:" && IMAGE_HOSTS.some((host) =>
      host.startsWith("*.")
        ? hostname.endsWith(host.slice(1)) && !hostname.slice(0, -host.length + 1).includes(".")
        : hostname === host
    )
  } catch {
    return false
  }
}
