"use client"

import Link from "next/link"
import { signOut } from "next-auth/react"
import { LayoutDashboard, LogOut } from "lucide-react"

export function LandingUserNav() {
  return (
    <div className="flex items-center gap-2">
      <Link
        href="/dashboard"
        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white text-gray-900 hover:bg-white/90 font-semibold text-sm transition-all"
      >
        <LayoutDashboard className="w-3.5 h-3.5" />
        Dashboard
      </Link>
      <button
        onClick={() => signOut({ callbackUrl: "/" })}
        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-white/40 hover:text-white hover:bg-white/6 text-sm transition-all"
        title="Se déconnecter"
      >
        <LogOut className="w-3.5 h-3.5" />
        <span className="hidden sm:inline">Déconnecter</span>
      </button>
    </div>
  )
}
