"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

const TEMPLATES = [
  { id: "minimal", name: "Minimal", desc: "Épuré et élégant", gradient: "from-gray-100 to-gray-50", accent: "#374151" },
  { id: "creative", name: "Créatif", desc: "Vibrant et expressif", gradient: "from-purple-100 to-pink-50", accent: "#7C3AED" },
  { id: "business", name: "Business", desc: "Professionnel et sérieux", gradient: "from-blue-100 to-indigo-50", accent: "#1D4ED8" },
  { id: "developer", name: "Développeur", desc: "Style terminal", gradient: "from-gray-800 to-gray-900", accent: "#22D3EE" },
  { id: "artist", name: "Artiste", desc: "Galerie immersive", gradient: "from-amber-100 to-orange-50", accent: "#EA580C" },
]

export function TemplatesSection() {
  return (
    <section id="templates" className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
            5 templates professionnels
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mt-3 text-lg">
            Chaque template est responsive et entièrement personnalisable
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {TEMPLATES.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              whileHover={{ y: -4 }}
              className="group cursor-pointer"
            >
              <div className={`h-48 rounded-2xl bg-gradient-to-br ${t.gradient} border shadow-sm group-hover:shadow-md transition-shadow relative overflow-hidden`}>
                {/* Mini template preview */}
                <div className="absolute inset-0 p-3 opacity-60">
                  <div className="flex items-center gap-1.5 mb-2">
                    <div className="w-5 h-5 rounded-full bg-current opacity-20" />
                    <div className="space-y-0.5 flex-1">
                      <div className="h-1.5 rounded bg-current opacity-30 w-3/4" />
                      <div className="h-1 rounded bg-current opacity-20 w-1/2" />
                    </div>
                  </div>
                  <div className="space-y-1.5 mt-3">
                    <div className="h-6 rounded bg-current opacity-10" />
                    <div className="h-6 rounded bg-current opacity-10" />
                  </div>
                </div>
                <div className="absolute inset-0 flex items-end p-3">
                  <div className="w-full bg-white/90 dark:bg-black/80 rounded-lg px-3 py-1.5">
                    <p className="font-semibold text-xs text-gray-800 dark:text-white">{t.name}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">{t.desc}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button asChild size="lg" className="bg-indigo-600 hover:bg-indigo-700 rounded-xl px-8">
            <Link href="/signup">
              Choisir un template
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
