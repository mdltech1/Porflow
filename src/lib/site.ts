/** Adresse publique du site, sans slash final. */
export const SITE_URL = (process.env.NEXT_PUBLIC_APP_URL ?? "https://porflow.vercel.app").replace(/\/$/, "")

/** Forme courte affichée à l'utilisateur : `porflow.vercel.app/jean-dupont`. */
export const SITE_HOST = SITE_URL.replace(/^https?:\/\//, "")

export const WHATSAPP_URL = "https://wa.me/221762301483"
