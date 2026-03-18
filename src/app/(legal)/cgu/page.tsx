import type { Metadata } from "next"

export const metadata: Metadata = { title: "Conditions Générales d'Utilisation | Portflow" }

export default function CGUPage() {
  return (
    <article>
      <div className="mb-12">
        <p className="text-xs font-bold uppercase tracking-widest text-indigo-400 mb-3">Portflow</p>
        <h1 className="text-3xl font-black text-white mb-3">Conditions Générales d&apos;Utilisation</h1>
        <p className="text-white/40 text-sm">Dernière mise à jour : 12 mars 2026</p>
      </div>

      <Section title="1. Objet">
        <p>Les présentes Conditions Générales d&apos;Utilisation (CGU) régissent l&apos;accès et l&apos;utilisation de la plateforme Portflow, accessible à l&apos;adresse portflow.site, permettant la création de portfolios professionnels en ligne.</p>
      </Section>

      <Section title="2. Acceptation des CGU">
        <p>En créant un compte sur Portflow, vous acceptez sans réserve les présentes CGU. Si vous n&apos;acceptez pas ces conditions, vous ne devez pas utiliser la plateforme.</p>
      </Section>

      <Section title="3. Inscription et compte">
        <p>Pour utiliser Portflow, vous devez :</p>
        <ul>
          <li>Avoir au moins 16 ans</li>
          <li>Fournir des informations exactes lors de l&apos;inscription</li>
          <li>Maintenir la confidentialité de vos identifiants de connexion</li>
          <li>Notifier Portflow de toute utilisation non autorisée de votre compte</li>
        </ul>
        <p>Un seul compte par personne physique est autorisé sur le plan gratuit.</p>
      </Section>

      <Section title="4. Plans et tarification">
        <p>Portflow propose plusieurs plans :</p>
        <ul>
          <li><strong>Plan Gratuit</strong> : 1 portfolio, sous-domaine portflow.site/username, fonctionnalités de base</li>
          <li><strong>Plan Pro (5 900 FCFA/mois ou 55 000 FCFA/an)</strong> : tous les templates, analytics avancées, export PDF, sans branding</li>
          <li><strong>Plan Business (sur devis)</strong> : domaine personnalisé, SSL, support dédié et tout le plan Pro</li>
        </ul>
        <p>Les prix sont indiqués TTC. Portflow se réserve le droit de modifier ses tarifs avec un préavis de 30 jours.</p>
      </Section>

      <Section title="5. Contenu des utilisateurs">
        <p>Vous restez propriétaire de votre contenu. En publiant sur Portflow, vous accordez à Portflow une licence non-exclusive pour héberger et afficher votre contenu.</p>
        <p>Il est strictement interdit de publier :</p>
        <ul>
          <li>Du contenu illégal, diffamatoire ou violent</li>
          <li>Du contenu portant atteinte aux droits d&apos;auteur de tiers</li>
          <li>Des données personnelles de tiers sans leur consentement</li>
          <li>Du contenu publicitaire non autorisé</li>
        </ul>
      </Section>

      <Section title="6. Disponibilité du service">
        <p>Portflow s&apos;efforce d&apos;assurer une disponibilité maximale de la plateforme (objectif 99,9% de disponibilité). Cependant, Portflow ne garantit pas une disponibilité ininterrompue et ne saurait être tenu responsable des interruptions de service pour maintenance ou causes techniques.</p>
      </Section>

      <Section title="7. Résiliation">
        <p>Vous pouvez supprimer votre compte à tout moment depuis Paramètres → Danger Zone. En cas de violation des présentes CGU, Portflow peut suspendre ou supprimer votre compte sans préavis.</p>
      </Section>

      <Section title="8. Limitation de responsabilité">
        <p>Portflow ne peut être tenu responsable des dommages indirects résultant de l&apos;utilisation ou de l&apos;impossibilité d&apos;utiliser le service. La responsabilité de Portflow est limitée au montant des sommes versées au cours des 12 derniers mois.</p>
      </Section>

      <Section title="9. Droit applicable">
        <p>Les présentes CGU sont soumises au droit français. Tout litige sera soumis à la compétence des tribunaux de Paris, après tentative amiable de résolution.</p>
      </Section>

      <Section title="10. Contact">
        <p>Pour toute question : <a href="mailto:legal@portflow.site" className="text-indigo-400 hover:text-indigo-300">legal@portflow.site</a></p>
      </Section>
    </article>
  )
}

function Section({ title, children }: { readonly title: string; readonly children: React.ReactNode }) {
  return (
    <section className="mb-10">
      <h2 className="text-lg font-bold text-white mb-4 pb-2 border-b border-white/6">{title}</h2>
      <div className="space-y-3 text-white/50 text-sm leading-relaxed [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1.5 [&_strong]:text-white/70 [&_strong]:font-semibold">
        {children}
      </div>
    </section>
  )
}
