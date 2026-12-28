"use client"

import Link from "next/link"
import { SessionProvider, useSession } from "next-auth/react"
import { ArrowRight } from "lucide-react"
import { LandingUserNav } from "./LandingUserNav"
import { MobileNav } from "./MobileNav"

/** La session est lue côté client pour que la landing reste une page statique. */
export function LandingNavActions() {
  return (
    <SessionProvider refetchOnWindowFocus={false}>
      <NavActions />
    </SessionProvider>
  )
}

function NavActions() {
  const { status } = useSession()
  if (status === "authenticated") return <LandingUserNav />

  return (
    <>
      <Link href="/login" className="hidden sm:block text-sm text-white/55 hover:text-white transition-colors px-4 py-2">
        Se connecter
      </Link>
      <Link href="/signup"
        className="group inline-flex items-center gap-1.5 px-4 sm:px-5 py-2.5 rounded-xl bg-white text-gray-900 hover:bg-white/90 font-semibold text-sm transition-all"
      >
        Commencer
        <ArrowRight className="hidden sm:block w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
      </Link>
      <MobileNav />
    </>
  )
}
