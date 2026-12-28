import { WHATSAPP_URL } from "@/lib/site"
import type { Metadata } from "next"

export const metadata: Metadata = { title: "Politique de cookies | Portflow" }

const COOKIES = [
  {
    name: "authjs.session-token",
    purpose: "Authentification",
    type: "Essentiel",
    duration: "30 jours",
    provider: "Portflow",
  },
  {
    name: "authjs.csrf-token",
    purpose: "Protection CSRF",
    type: "Essentiel",
    duration: "Session",
    provider: "Portflow",
  },
  {
    name: "__Secure-authjs.session-token",
    purpose: "Authentification sécurisée (HTTPS)",
    type: "Essentiel",
    duration: "30 jours",
    provider: "Portflow",
  },
]

export default function CookiesPage() {
  return (
    <article>
      <div className="mb-12">
        <p className="text-xs font-bold uppercase tracking-widest text-indigo-400 mb-3">Portflow</p>
        <h1 className="text-3xl font-black text-white mb-3">Politique de cookies</h1>
        <p className="text-white/55 text-sm">Dernière mise à jour : 12 mars 2026</p>
      </div>

      <Section title="Qu'est-ce qu'un cookie ?">
        <p>Un cookie est un petit fichier texte déposé sur votre navigateur lors de la visite d&apos;un site web. Il permet au site de mémoriser vos préférences et de fonctionner correctement lors de vos visites ultérieures.</p>
      </Section>

      <Section title="Cookies utilisés par Portflow">
        <p>Portflow utilise uniquement des cookies essentiels au fonctionnement du service. Nous n&apos;utilisons pas de cookies publicitaires ou de tracking tiers.</p>

        <div role="region" aria-label="Liste des cookies" tabIndex={0} className="mt-4 overflow-x-auto rounded-xl border border-white/8">
          {/* Header */}
          <div className="min-w-140 grid grid-cols-[1.5fr_2fr_1fr_1fr_1fr] gap-3 px-4 py-3 bg-white/3 border-b border-white/6 text-[10px] font-bold uppercase tracking-widest text-white/55">
            <span>Nom</span>
            <span>Finalité</span>
            <span>Type</span>
            <span>Durée</span>
            <span>Fournisseur</span>
          </div>
          {COOKIES.map((c, i) => (
            <div key={i} className="min-w-140 grid grid-cols-[1.5fr_2fr_1fr_1fr_1fr] gap-3 px-4 py-3.5 border-b border-white/4 last:border-0 hover:bg-white/2 transition-colors">
              <span className="text-xs font-mono text-indigo-400 break-words">{c.name}</span>
              <span className="text-xs text-white/55">{c.purpose}</span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-400 w-fit h-fit">{c.type}</span>
              <span className="text-xs text-white/55">{c.duration}</span>
              <span className="text-xs text-white/55">{c.provider}</span>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Cookies de tiers">
        <p>Portflow intègre les services suivants qui peuvent déposer leurs propres cookies :</p>
        <ul>
          <li><strong>Google OAuth</strong> : si vous vous connectez via Google, les cookies de session Google peuvent être définis</li>
          <li><strong>GitHub OAuth</strong> : si vous vous connectez via GitHub, les cookies de session GitHub peuvent être définis</li>
        </ul>
        <p>Ces cookies sont régis par les politiques de confidentialité de Google et GitHub respectivement.</p>
      </Section>

      <Section title="Gestion des cookies">
        <p>Les cookies essentiels sont nécessaires au fonctionnement de la plateforme. Vous ne pouvez pas les désactiver sans perdre l&apos;accès à votre compte.</p>
        <p>Vous pouvez toutefois :</p>
        <ul>
          <li>Supprimer les cookies depuis les paramètres de votre navigateur</li>
          <li>Configurer votre navigateur pour bloquer certains cookies (attention : cela peut empêcher la connexion)</li>
          <li>Supprimer votre compte pour effacer toutes vos données</li>
        </ul>
      </Section>

      <Section title="Contact">
        <p>Pour toute question : <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="text-indigo-400 underline underline-offset-2 hover:text-indigo-300">WhatsApp</a></p>
      </Section>
    </article>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-10">
      <h2 className="text-lg font-bold text-white mb-4 pb-2 border-b border-white/6">{title}</h2>
      <div className="space-y-3 text-white/55 text-sm leading-relaxed [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1.5 [&_strong]:text-white/70 [&_strong]:font-semibold">
        {children}
      </div>
    </section>
  )
}
