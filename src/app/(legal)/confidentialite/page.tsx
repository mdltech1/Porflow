import { SITE_HOST, WHATSAPP_URL } from "@/lib/site"
import type { Metadata } from "next"

export const metadata: Metadata = { title: "Politique de confidentialité | Portflow" }

export default function PrivacyPage() {
  return (
    <article className="prose-legal">
      <div className="mb-12">
        <p className="text-xs font-bold uppercase tracking-widest text-indigo-400 mb-3">Portflow</p>
        <h1 className="text-3xl font-black text-white mb-3">Politique de confidentialité</h1>
        <p className="text-white/55 text-sm">Dernière mise à jour : 12 mars 2026</p>
      </div>

      <Section title="1. Introduction">
        <p>Portflow (&quot;nous&quot;, &quot;notre&quot;, &quot;nos&quot;) s&apos;engage à protéger la vie privée des utilisateurs de notre plateforme de création de portfolios professionnels. Cette politique de confidentialité explique comment nous collectons, utilisons et protégeons vos informations personnelles.</p>
      </Section>

      <Section title="2. Données collectées">
        <p>Nous collectons les données suivantes :</p>
        <ul>
          <li><strong>Données d&apos;inscription</strong> : nom, adresse e-mail, mot de passe (haché)</li>
          <li><strong>Données de profil</strong> : photo de profil, biographie, profession, compétences, expériences professionnelles</li>
          <li><strong>Données de portfolio</strong> : projets, descriptions, images uploadées</li>
          <li><strong>Données d&apos;utilisation</strong> : empreinte pseudonymisée de l&apos;adresse IP des visiteurs de vos portfolios publics (l&apos;adresse elle-même n&apos;est pas conservée), pays d&apos;origine (analytics)</li>
          <li><strong>Données techniques</strong> : logs de connexion, type de navigateur (nécessaires à la sécurité)</li>
        </ul>
      </Section>

      <Section title="3. Utilisation des données">
        <p>Vos données sont utilisées pour :</p>
        <ul>
          <li>Créer et gérer votre compte Portflow</li>
          <li>Afficher votre portfolio public sur {SITE_HOST}/username</li>
          <li>Vous fournir des statistiques de visites de votre portfolio</li>
          <li>Améliorer nos services et l&apos;expérience utilisateur</li>
          <li>Vous envoyer des communications liées au service (mises à jour, notifications importantes)</li>
        </ul>
        <p>Nous ne vendons pas vos données à des tiers.</p>
      </Section>

      <Section title="4. Partage des données">
        <p>Nous partageons vos données uniquement avec :</p>
        <ul>
          <li><strong>UploadThing</strong> : pour le stockage des images uploadées</li>
          <li><strong>Vercel</strong> : hébergement de la plateforme (données en transit chiffrées)</li>
          <li>Les autorités compétentes si requis par la loi</li>
        </ul>
      </Section>

      <Section title="5. Vos droits (RGPD)">
        <p>Conformément au Règlement Général sur la Protection des Données (RGPD), vous disposez des droits suivants :</p>
        <ul>
          <li><strong>Droit d&apos;accès</strong> : consulter vos données personnelles</li>
          <li><strong>Droit de rectification</strong> : corriger vos données depuis votre dashboard</li>
          <li><strong>Droit à l&apos;effacement</strong> : supprimer votre compte depuis Paramètres → Danger Zone</li>
          <li><strong>Droit à la portabilité</strong> : exporter vos données sur demande</li>
          <li><strong>Droit d&apos;opposition</strong> : vous opposer à certains traitements</li>
        </ul>
        <p>Pour exercer ces droits, contactez-nous sur <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="text-indigo-400 underline underline-offset-2 hover:text-indigo-300">WhatsApp</a>.</p>
      </Section>

      <Section title="6. Conservation des données">
        <p>Vos données sont conservées tant que votre compte est actif. En cas de suppression de compte, vos données personnelles sont supprimées dans un délai de 30 jours, à l&apos;exception des logs de sécurité conservés 1 an.</p>
      </Section>

      <Section title="7. Sécurité">
        <p>Nous mettons en œuvre des mesures techniques et organisationnelles appropriées pour protéger vos données : chiffrement HTTPS, hachage des mots de passe (bcrypt), accès restreint aux bases de données, authentification sécurisée.</p>
      </Section>

      <Section title="8. Contact">
        <p>Pour toute question relative à cette politique, contactez notre délégué à la protection des données sur <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="text-indigo-400 underline underline-offset-2 hover:text-indigo-300">WhatsApp</a></p>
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
