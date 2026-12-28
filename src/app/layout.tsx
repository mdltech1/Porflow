import { SITE_URL } from "@/lib/site"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/ThemeProvider"
import { Toaster } from "@/components/ui/sonner"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Portflow — Créez votre portfolio professionnel",
    template: "%s | Portflow",
  },
  description: "Créez un portfolio professionnel en quelques minutes, sans compétences techniques.",
  keywords: ["portfolio", "professionnel", "créateur", "CV en ligne"],
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: SITE_URL,
    siteName: "Portflow",
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={inter.variable} suppressHydrationWarning>
      <body className="font-sans antialiased">
        <ThemeProvider>{children}</ThemeProvider>
        <Toaster richColors position="top-center" duration={4000} />
      </body>
    </html>
  )
}
