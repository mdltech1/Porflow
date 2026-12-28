"use client"

import { ThemeProvider as NextThemesProvider } from "next-themes"

/** L'interface est conçue en sombre ; les templates rétablissent leur propre palette claire. */
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  return (
    <NextThemesProvider attribute="class" forcedTheme="dark" disableTransitionOnChange>
      {children}
    </NextThemesProvider>
  )
}
