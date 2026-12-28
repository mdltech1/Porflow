"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { Pause, Play } from "lucide-react"
import { cn } from "@/lib/utils"

// Captures des vrais templates, remplis avec leurs données de démonstration.
const CARDS = [
  { id: "designer", label: "Designer", glow: "#6D28D9" },
  { id: "photographer", label: "Photographe", glow: "#B45309" },
  { id: "business", label: "Business", glow: "#1D4ED8" },
  { id: "creative", label: "Créatif", glow: "#BE185D" },
  { id: "developer", label: "Développeur", glow: "#047857" },
]
const INTERVAL = 4500

// Position de chaque carte selon son rang : avant, milieu, fond, cachée au fond, sortie vers l'avant.
const SLOTS = [
  { transform: "translate3d(0%, 9%, 90px) rotateZ(-2deg)", opacity: 1, zIndex: 40 },
  { transform: "translate3d(13%, -10%, -50px) rotateZ(2deg)", opacity: 1, zIndex: 30 },
  { transform: "translate3d(26%, -29%, -190px) rotateZ(6deg)", opacity: 1, zIndex: 20 },
  { transform: "translate3d(38%, -46%, -330px) rotateZ(10deg)", opacity: 0, zIndex: 10 },
  { transform: "translate3d(-24%, 34%, 240px) rotateZ(-9deg)", opacity: 0, zIndex: 50 },
]

export function HeroFan() {
  const [front, setFront] = useState(0)
  const [playing, setPlaying] = useState(true)
  const root = useRef<HTMLDivElement>(null)
  const stage = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!playing || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const timer = setInterval(() => {
      if (!document.hidden) setFront((f) => (f + 1) % CARDS.length)
    }, INTERVAL)
    return () => clearInterval(timer)
  }, [playing])

  // L'éventail suit la souris sur tout le hero, sans re-rendu React.
  useEffect(() => {
    const section = root.current?.closest("section")
    if (!section || !window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) return
    let frame = 0
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const box = section.getBoundingClientRect()
        stage.current?.style.setProperty("--mx", String((e.clientX - box.left) / box.width - 0.5))
        stage.current?.style.setProperty("--my", String((e.clientY - box.top) / box.height - 0.5))
      })
    }
    section.addEventListener("pointermove", onMove)
    return () => {
      cancelAnimationFrame(frame)
      section.removeEventListener("pointermove", onMove)
    }
  }, [])

  function show(index: number) {
    setFront(index)
    setPlaying(false)
  }

  return (
    <div ref={root} className="min-w-0 pb-10 lg:py-10 lg:pl-14">
      {/* Lumière aux couleurs du template de devant */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 [--gh:46%] [--gw:120%] [--gx:60%] [--gy:76%] lg:[--gh:95%] lg:[--gw:66%] lg:[--gx:76%] lg:[--gy:52%]">
        {CARDS.map((card, i) => (
          <div
            key={card.id}
            className="absolute inset-0 transition-opacity duration-1000"
            style={{
              opacity: i === front ? 1 : 0,
              background: `radial-gradient(ellipse var(--gw) var(--gh) at var(--gx) var(--gy), ${card.glow} 0%, ${card.glow}B3 40%, ${card.glow}33 72%, transparent 100%)`,
            }}
          />
        ))}
      </div>

      <div className="relative mt-16 aspect-[1.3] w-full sm:mt-28 lg:mt-14 lg:w-[112%]" style={{ perspective: "1700px" }}>
        <div
          ref={stage}
          className="absolute inset-0 transition-transform duration-300 ease-out transform-3d"
          style={{
            transform:
              "rotateX(calc(9deg - var(--my, 0) * 9deg)) rotateY(calc(-17deg + var(--mx, 0) * 16deg)) translate3d(calc(var(--mx, 0) * -14px), calc(var(--my, 0) * -14px), 0)",
          }}
        >
          {CARDS.map((card, i) => {
            const rank = (i - front + CARDS.length) % CARDS.length
            return (
              <div
                key={card.id}
                aria-hidden={rank !== 0}
                className="absolute top-[12%] left-0 w-[84%] overflow-hidden rounded-xl bg-[#17171f] shadow-[0_40px_80px_-20px_rgba(0,0,0,0.75)] ring-1 ring-white/20 [transition:transform_900ms_cubic-bezier(0.22,1,0.36,1),opacity_350ms_ease-out] sm:rounded-2xl"
                style={SLOTS[rank]}
              >
                <div className="flex h-6 items-center gap-1.5 px-3 sm:h-8 sm:px-4">
                  <span className="size-2 rounded-full bg-[#ff5f56] sm:size-2.5" />
                  <span className="size-2 rounded-full bg-[#ffbd2e] sm:size-2.5" />
                  <span className="size-2 rounded-full bg-[#27c93f] sm:size-2.5" />
                </div>
                <Image
                  src={`/hero/${card.id}.webp`}
                  alt={`Template ${card.label}`}
                  width={1400}
                  height={952}
                  sizes="(max-width: 1024px) 84vw, 640px"
                  loading={i < 3 ? "eager" : "lazy"}
                  className="block h-auto w-full"
                />
              </div>
            )
          })}
        </div>
      </div>

      <div className="relative z-10 mt-8 flex flex-wrap items-center gap-1.5 lg:mt-10">
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          aria-label={playing ? "Mettre le défilement en pause" : "Reprendre le défilement"}
          className="mr-1 flex size-11 items-center justify-center rounded-full bg-black/35 text-white transition-colors hover:bg-black/60"
        >
          {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
        </button>
        {CARDS.map((card, i) => (
          <button
            key={card.id}
            type="button"
            aria-pressed={i === front}
            onClick={() => show(i)}
            className={cn(
              "min-h-11 rounded-full px-3.5 text-sm font-medium transition-colors",
              i === front ? "bg-white text-gray-900" : "bg-black/35 text-white hover:bg-black/60"
            )}
          >
            {card.label}
          </button>
        ))}
      </div>
    </div>
  )
}
