"use client"

import { useEffect, useState, useSyncExternalStore } from "react"
import { createPortal } from "react-dom"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X, ArrowRight } from "lucide-react"

const LINKS = [
  { label: "Templates", href: "#templates" },
  { label: "Fonctionnalités", href: "#how-it-works" },

  { label: "FAQ", href: "#faq" },
]

const subscribe = () => () => {}

export function MobileNav() {
  const [open, setOpen] = useState(false)
  const isClient = useSyncExternalStore(subscribe, () => true, () => false)

  useEffect(() => {
    if (!open) return
    const onKeyDown = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false) }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [open])

  return (
    <div className="md:hidden">
      <button
        onClick={() => setOpen(true)}
        className="w-9 h-9 flex items-center justify-center rounded-xl border border-white/10 text-white/60 hover:text-white hover:border-white/20 transition-all"
        aria-label="Ouvrir le menu"
        aria-expanded={open}>
        <Menu className="w-4 h-4" />
      </button>

      {/* Hors de la barre : son backdrop-blur piègerait les éléments en position fixe. */}
      {isClient && createPortal(<AnimatePresence>
        {open && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-[150] bg-black/60 backdrop-blur-sm"
            />

            {/* Drawer */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              role="dialog"
              aria-modal="true"
              aria-label="Menu"
              className="fixed top-0 right-0 bottom-0 z-[200] w-72 bg-[#0E0E16] border-l border-white/8 flex flex-col p-6"
            >
              <div className="flex items-center justify-between mb-10">
                <span className="font-bold text-white text-lg tracking-tight">Menu</span>
                <button
                  onClick={() => setOpen(false)}
                  className="w-8 h-8 flex items-center justify-center rounded-lg border border-white/10 text-white/55 hover:text-white transition-all"
                 aria-label="Fermer">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <nav className="flex flex-col gap-1 flex-1">
                {LINKS.map((l) => (
                  <Link
                    key={l.label}
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="px-4 py-3 rounded-xl text-sm font-medium text-white/60 hover:text-white hover:bg-white/5 transition-all"
                  >
                    {l.label}
                  </Link>
                ))}
              </nav>

              <div className="flex flex-col gap-3 pt-6 border-t border-white/8">
                <Link
                  href="/login"
                  onClick={() => setOpen(false)}
                  className="w-full py-3 rounded-xl text-sm font-semibold text-center border border-white/10 text-white/60 hover:text-white hover:border-white/20 transition-all"
                >
                  Se connecter
                </Link>
                <Link
                  href="/signup"
                  onClick={() => setOpen(false)}
                  className="w-full py-3 rounded-xl text-sm font-bold text-center bg-indigo-600 hover:bg-indigo-500 text-white transition-all flex items-center justify-center gap-2"
                >
                  Commencer gratuitement
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>, document.body)}
    </div>
  )
}
