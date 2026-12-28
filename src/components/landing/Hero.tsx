import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { HeroFan } from "./HeroFan"

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#0A0A0F] lg:min-h-[calc(100svh-73px)]">
      <div className="mx-auto grid max-w-7xl items-center px-6 lg:min-h-[calc(100svh-73px)] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div className="relative z-10 pt-16 sm:pt-20 lg:py-16">
          <h1 className="text-5xl font-bold leading-[1.02] tracking-tight text-white sm:text-6xl xl:text-7xl">
            Votre portfolio, inoubliable
          </h1>
          <p className="mt-7 max-w-md text-lg leading-relaxed text-white/75">
            Choisissez un template, ajoutez vos projets, publiez. Votre site est en ligne en 5 minutes, sans une ligne de code.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link
              href="/signup"
              className="group inline-flex min-h-12 items-center gap-2 rounded-xl bg-white px-6 text-base font-semibold text-gray-900 transition-colors hover:bg-indigo-100"
            >
              Créer mon portfolio
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="#templates"
              className="inline-flex min-h-12 items-center rounded-xl border border-white/20 bg-black/20 px-6 text-base font-medium text-white transition-colors hover:border-white/40"
            >
              Voir les templates
            </Link>
          </div>
          <p className="mt-5 text-sm text-white/70">Gratuit, sans carte bancaire.</p>
        </div>

        <HeroFan />
      </div>
    </section>
  )
}
