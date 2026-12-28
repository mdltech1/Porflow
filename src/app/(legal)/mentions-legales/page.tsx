import { SITE_HOST, WHATSAPP_URL } from "@/lib/site"
import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = { title: "Mentions légales | Portflow" }

export default function MentionsLegalesPage() {
  return (
    <article>
      <div className="mb-12">
        <p className="text-xs font-bold uppercase tracking-widest text-indigo-400 mb-3">Portflow</p>
        <h1 className="text-3xl font-black text-white mb-3">Mentions légales</h1>
        <p className="text-white/55 text-sm">Conformément aux articles 6-III et 19 de la Loi n° 2004-575 du 21 juin 2004</p>
      </div>

      <Section title="Éditeur du site">
        <Row label="Société" value="Portflow SAS" />
        <Row label="Siège social" value="Dakar, Sénégal" />
        <Row label="WhatsApp" value="+221 76 230 14 83" />
        <Row label="Site" value={SITE_HOST} />
        <Row label="Directeur de la publication" value="Équipe Portflow" />
      </Section>

      <Section title="Hébergement">
        <Row label="Hébergeur" value="Vercel Inc." />
        <Row label="Adresse" value="340 Pine Street, Suite 701, San Francisco, CA 94104, USA" />
        <Row label="Site" value="vercel.com" />
      </Section>

      <Section title="Propriété intellectuelle">
        <p>Le contenu de ce site (textes, images, logos, code source) est protégé par le droit de la propriété intellectuelle et appartient à Portflow ou à ses partenaires. Toute reproduction, même partielle, est strictement interdite sans autorisation préalable écrite.</p>
        <p>Les portfolios créés par les utilisateurs restent la propriété exclusive de leurs auteurs.</p>
      </Section>

      <Section title="Données personnelles">
        <p>Portflow traite des données à caractère personnel conformément au RGPD (Règlement UE 2016/679). Pour plus d&apos;informations, consultez notre <Link href="/confidentialite" className="text-indigo-400 underline underline-offset-2 hover:text-indigo-300">politique de confidentialité</Link>.</p>
        <p>Pour exercer vos droits : <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="text-indigo-400 underline underline-offset-2 hover:text-indigo-300">WhatsApp</a></p>
      </Section>

      <Section title="Cookies">
        <p>Ce site utilise des cookies essentiels au fonctionnement du service (session, authentification). Pour plus d&apos;informations, consultez notre <Link href="/cookies" className="text-indigo-400 underline underline-offset-2 hover:text-indigo-300">politique de cookies</Link>.</p>
      </Section>

      <Section title="Liens hypertextes">
        <p>Portflow ne contrôle pas les sites tiers vers lesquels des liens peuvent pointer et décline toute responsabilité quant à leur contenu.</p>
      </Section>

      <Section title="Droit applicable">
        <p>Le présent site est soumis au droit français. En cas de litige, les tribunaux français sont seuls compétents.</p>
      </Section>
    </article>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-10">
      <h2 className="text-lg font-bold text-white mb-4 pb-2 border-b border-white/6">{title}</h2>
      <div className="space-y-3 text-white/55 text-sm leading-relaxed [&_ul]:list-disc [&_ul]:pl-5 [&_strong]:text-white/70">
        {children}
      </div>
    </section>
  )
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex gap-4 py-2 border-b border-white/4 last:border-0">
      <span className="text-white/55 text-sm w-36 shrink-0">{label}</span>
      <span className="text-white/60 text-sm">{value}</span>
    </div>
  )
}
