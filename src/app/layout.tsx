import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/ThemeProvider"
import { SessionProvider } from "next-auth/react"
import { Toaster } from "@/components/ui/sonner"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
})

export const metadata: Metadata = {
  title: {
    default: "Portflow — Créez votre portfolio professionnel",
    template: "%s | Portflow",
  },
  description: "Créez un portfolio professionnel en quelques minutes, sans compétences techniques.",
  keywords: ["portfolio", "professionnel", "créateur", "CV en ligne"],
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: process.env.NEXT_PUBLIC_APP_URL,
    siteName: "Portflow",
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`}>
        <SessionProvider>
          <ThemeProvider>
            {children}
          </ThemeProvider>
          <Toaster richColors position="top-center" duration={4000} />
        </SessionProvider>
      </body>
    </html>
  )
}
