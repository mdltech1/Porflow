"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { signOut } from "next-auth/react"
import { cn } from "@/lib/utils"
import {
  LayoutDashboard, User, FolderKanban, Palette,
  BarChart3, Settings, LogOut, ExternalLink, Zap, Sparkles, Briefcase,
  GraduationCap, Package, Inbox, CreditCard, Crown, Shield,
} from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

const NAV_GROUPS = [
  {
    label: "Contenu",
    items: [
      { href: "/dashboard/profile", label: "Profil", icon: User },
      { href: "/dashboard/projects", label: "Projets", icon: FolderKanban },
      { href: "/dashboard/skills", label: "Compétences", icon: Sparkles },
      { href: "/dashboard/experiences", label: "Expériences", icon: Briefcase },
      { href: "/dashboard/education", label: "Formation", icon: GraduationCap },
      { href: "/dashboard/services", label: "Services", icon: Package },
    ],
  },
  {
    label: "Outils",
    items: [
      { href: "/dashboard/messages", label: "Messages", icon: Inbox, badge: true },
      { href: "/dashboard/design", label: "Design", icon: Palette },
      { href: "/dashboard/analytics", label: "Analytics", icon: BarChart3 },
    ],
  },
  {
    label: null,
    items: [
      { href: "/dashboard/billing", label: "Abonnement", icon: CreditCard },
      { href: "/dashboard/settings", label: "Paramètres", icon: Settings },
    ],
  },
]

interface SidebarProps {
  user: { name?: string | null; email?: string | null; image?: string | null }
  username?: string
  plan?: string
  role?: string
  unreadCount?: number
}

export function Sidebar({ user, username, plan, role, unreadCount = 0 }: SidebarProps) {
  const pathname = usePathname()

  function NavLink({ href, label, icon: Icon, badge }: { href: string; label: string; icon: React.ElementType; badge?: boolean }) {
    const active = pathname === href
    return (
      <Link
        href={href}
        className={cn(
          "flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all",
          active
            ? "bg-white/8 text-white font-medium"
            : "text-white/40 hover:text-white/70 hover:bg-white/4"
        )}
      >
        <Icon className={cn("w-4 h-4 shrink-0", active ? "text-indigo-400" : "")} />
        <span className="flex-1">{label}</span>
        {badge && unreadCount > 0 && (
          <span className="text-[10px] font-bold bg-indigo-500 text-white px-1.5 py-0.5 rounded-full min-w-4.5 text-center leading-none">
            {unreadCount > 99 ? "99+" : unreadCount}
          </span>
        )}
        {active && !badge && <div className="w-1.5 h-1.5 rounded-full bg-indigo-400 shrink-0" />}
      </Link>
    )
  }

  return (
    <aside className="fixed inset-y-0 left-0 w-60 bg-[#0F0F13] border-r border-white/6 flex flex-col z-30">
      {/* Logo */}
      <div className="px-5 py-5 border-b border-white/6">
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-7 h-7 rounded-lg bg-indigo-600 flex items-center justify-center shadow-[0_0_12px_rgba(99,102,241,0.5)] group-hover:shadow-[0_0_18px_rgba(99,102,241,0.7)] transition-all">
            <Zap className="w-3.5 h-3.5 text-white" />
          </div>
          <span className="font-bold text-white text-sm tracking-tight">Portflow</span>
        </Link>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 overflow-y-auto space-y-4">
        {/* Overview */}
        <NavLink href="/dashboard" label="Vue d'ensemble" icon={LayoutDashboard} />

        {/* Groups */}
        {NAV_GROUPS.map((group, gi) => (
          <div key={gi}>
            {group.label && (
              <p className="px-3 mb-1 text-[10px] font-semibold uppercase tracking-widest text-white/20">
                {group.label}
              </p>
            )}
            <div className="space-y-0.5">
              {group.items.map((item) => (
                <NavLink key={item.href} {...item} />
              ))}
            </div>
          </div>
        ))}
      </nav>

      {/* Bottom */}
      <div className="px-3 pb-4 space-y-2 border-t border-white/6 pt-4">
        {username && (
          <Link
            href={`/${username}`}
            target="_blank"
            className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs text-white/30 hover:text-white/60 hover:bg-white/4 transition-all"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            portflow.site/{username}
          </Link>
        )}

        {/* Lien Admin */}
        {role === "admin" && (
          <Link
            href="/admin"
            className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs text-indigo-400/60 hover:text-indigo-300 hover:bg-indigo-500/8 transition-all"
          >
            <Shield className="w-3.5 h-3.5" />
            Admin
          </Link>
        )}

        {/* Upgrade prompt pour Free */}
        {plan !== "pro" && (
          <Link
            href="/dashboard/billing"
            className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-indigo-600/10 border border-indigo-500/20 hover:bg-indigo-600/15 transition-colors group"
          >
            <Crown className="w-4 h-4 text-indigo-400 shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold text-indigo-300">Passer à Pro</p>
              <p className="text-[10px] text-indigo-400/60">7€/mois · annuel</p>
            </div>
            <Zap className="w-3 h-3 text-indigo-400/50 group-hover:text-indigo-400 transition-colors" />
          </Link>
        )}

        {/* User card */}
        <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-white/3 border border-white/5">
          <Avatar className="w-7 h-7 shrink-0">
            <AvatarImage src={user.image ?? ""} />
            <AvatarFallback className="bg-indigo-900 text-indigo-200 text-xs font-bold">
              {user.name?.[0]?.toUpperCase() ?? "U"}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold text-white/80 truncate">{user.name}</p>
            <div className="flex items-center gap-1.5 mt-0.5">
              {role === "admin"
                ? <span className="flex items-center gap-1 text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 uppercase tracking-wide"><Shield className="w-2.5 h-2.5" />Admin</span>
                : plan === "pro"
                  ? <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 uppercase tracking-wide">Pro</span>
                  : <span className="text-[10px] text-white/30">Plan Gratuit</span>
              }
            </div>
          </div>
          <button
            onClick={() => signOut({ callbackUrl: "/login" })}
            className="text-white/20 hover:text-white/60 transition-colors p-1"
            title="Se déconnecter"
          >
            <LogOut className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </aside>
  )
}
