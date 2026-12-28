"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { LayoutDashboard, Users, Globe, Zap, LogOut, Shield, ExternalLink, Mail, Menu, X } from "lucide-react"
import { signOut } from "next-auth/react"
import Image from "@/components/ui/SafeImage"
import { cn } from "@/lib/utils"

const NAV = [
  { href: "/admin",            icon: LayoutDashboard, label: "Vue d'ensemble", exact: true },
  { href: "/admin/users",      icon: Users,           label: "Utilisateurs" },
  { href: "/admin/portfolios", icon: Globe,           label: "Portfolios" },
  { href: "/admin/messages",   icon: Mail,            label: "Messages" },
]

interface Props {
  admin: { name?: string | null; email?: string | null; image?: string | null }
}

function SidebarContent({ admin, onClose }: Props & { onClose?: () => void }) {
  const pathname = usePathname()

  return (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="px-5 py-5 border-b border-white/6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-indigo-600 flex items-center justify-center shadow-[0_0_12px_rgba(99,102,241,0.4)]">
            <Zap className="w-4 h-4 text-white" />
          </div>
          <div>
            <span className="font-bold text-white text-sm">Portflow</span>
            <div className="flex items-center gap-1.5 mt-0.5">
              <Shield className="w-3 h-3 text-indigo-400" />
              <span className="text-[10px] text-indigo-400 font-bold uppercase tracking-widest">Admin</span>
            </div>
          </div>
        </div>
        {onClose && (
          <button onClick={onClose} className="md:hidden text-white/55 hover:text-white/80 transition-colors" aria-label="Fermer">
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
        <p className="text-[10px] text-white/55 font-bold uppercase tracking-widest px-3 mb-3">Gestion</p>
        {NAV.map(({ href, icon: Icon, label, exact }) => {
          const active = exact ? pathname === href : pathname.startsWith(href)
          return (
            <Link key={href} href={href} onClick={onClose}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all",
                active
                  ? "bg-indigo-600/20 text-indigo-300 border border-indigo-500/20"
                  : "text-white/55 hover:text-white/80 hover:bg-white/5"
              )}>
              <Icon className={cn("w-4 h-4 shrink-0", active && "text-indigo-400")} />
              {label}
              {active && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-indigo-400" />}
            </Link>
          )
        })}

        <div className="pt-4 mt-4 border-t border-white/6 space-y-0.5">
          <p className="text-[10px] text-white/55 font-bold uppercase tracking-widest px-3 mb-3">Accès rapide</p>
          <Link href="/dashboard" onClick={onClose}
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-white/55 hover:text-white/80 hover:bg-white/5 transition-all">
            <LayoutDashboard className="w-4 h-4 shrink-0" />
            Mon dashboard
          </Link>
          <Link href="/" target="_blank"
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-white/55 hover:text-white/80 hover:bg-white/5 transition-all">
            <ExternalLink className="w-4 h-4 shrink-0" />
            Voir le site
          </Link>
        </div>
      </nav>

      {/* Admin user */}
      <div className="px-3 py-4 border-t border-white/6">
        <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-white/3 border border-white/6">
          {admin.image ? (
            <div className="w-8 h-8 rounded-full overflow-hidden relative shrink-0">
              <Image src={admin.image} alt="" fill className="object-cover" />
            </div>
          ) : (
            <div className="w-8 h-8 rounded-full bg-indigo-900 flex items-center justify-center shrink-0">
              <span className="text-indigo-300 text-sm font-bold">{admin.name?.[0]?.toUpperCase() ?? "A"}</span>
            </div>
          )}
          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold text-white/80 truncate">{admin.name}</p>
            <p className="text-[10px] text-white/55 truncate">{admin.email}</p>
          </div>
          <button type="button" aria-label="Se déconnecter" onClick={() => signOut({ callbackUrl: "/login" })}
            className="text-white/55 hover:text-red-400 transition-colors shrink-0 p-1 rounded-lg hover:bg-red-500/10">
            <LogOut className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  )
}

export function AdminSidebar({ admin }: Props) {
  const [open, setOpen] = useState(false)

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden md:flex fixed top-0 left-0 h-screen w-64 bg-[#0D1117] border-r border-white/6 flex-col z-30">
        <SidebarContent admin={admin} />
      </aside>

      {/* Mobile top bar */}
      <header className="md:hidden fixed top-0 left-0 right-0 h-14 bg-[#0D1117] border-b border-white/6 flex items-center justify-between px-4 z-30">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-indigo-600 flex items-center justify-center">
            <Zap className="w-3.5 h-3.5 text-white" />
          </div>
          <div className="flex items-center gap-1.5">
            <span className="font-bold text-white text-sm">Portflow</span>
            <Shield className="w-3 h-3 text-indigo-400" />
            <span className="text-[10px] text-indigo-400 font-bold uppercase tracking-widest">Admin</span>
          </div>
        </div>
        <button onClick={() => setOpen(true)}
          className="w-9 h-9 rounded-xl border border-white/10 flex items-center justify-center text-white/55 hover:text-white hover:border-white/20 transition-all" aria-label="Ouvrir le menu">
          <Menu className="w-4.5 h-4.5" />
        </button>
      </header>

      {/* Mobile overlay */}
      {open && (
        <div className="md:hidden fixed inset-0 z-40 flex">
          <div className="absolute inset-0 bg-black/70" onClick={() => setOpen(false)} />
          <aside className="relative w-72 max-w-[85vw] h-full bg-[#0D1117] border-r border-white/6 flex flex-col z-50">
            <SidebarContent admin={admin} onClose={() => setOpen(false)} />
          </aside>
        </div>
      )}
    </>
  )
}
