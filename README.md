# Portflow

Portflow est un SaaS de création de portfolio en ligne. Les utilisateurs créent leur portfolio en quelques minutes, choisissent un template et partagent leur URL publique (`portflow.app/username`).

---

## Stack technique

| Couche | Technologie |
|---|---|
| Framework | Next.js 16 (App Router) |
| Langage | TypeScript 5 |
| Base de données | PostgreSQL + Drizzle ORM |
| Auth | Auth.js v5 (beta) — Credentials + Google + GitHub |
| UI | Tailwind CSS v4 + Shadcn UI v4 |
| Animations | Framer Motion |
| Drag & Drop | @dnd-kit/sortable |
| Charts | Recharts |
| Upload | UploadThing |
| Email | Resend |
| Paiement | PayDunya (Wave, Orange Money) |
| Toast | Sonner |
| Dates | date-fns |
| Validation | Zod v4 |

---

## Démarrage rapide

### 1. Prérequis

- Node.js 20+
- PostgreSQL (local ou Neon/Supabase)

### 2. Installation

```bash
git clone <repo>
cd portflow
npm install
```

### 3. Variables d'environnement

Créer un fichier `.env.local` à la racine :

```env
# Base de données
DATABASE_URL=postgresql://postgres:password@localhost:5432/portflow

# Auth.js
AUTH_SECRET=your_secret_here

# OAuth (optionnel)
AUTH_GOOGLE_ID=
AUTH_GOOGLE_SECRET=
AUTH_GITHUB_ID=
AUTH_GITHUB_SECRET=

# Upload (UploadThing)
UPLOADTHING_TOKEN=

# Email (Resend)
RESEND_API_KEY=
RESEND_FROM_EMAIL=noreply@votredomaine.com

# Paiement (PayDunya)
PAYDUNYA_MASTER_KEY=
PAYDUNYA_PRIVATE_KEY=
PAYDUNYA_TOKEN=
PAYDUNYA_MODE=test   # ou "live" en production

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 4. Base de données

```bash
npm run db:push      # Crée les tables (développement)
# ou
npm run db:migrate   # Applique les migrations (production)
```

### 5. Lancer en développement

```bash
npm run dev
```

L'application est disponible sur `http://localhost:3000`.

---

## Architecture

```
src/
├── app/
│   ├── (auth)/              # Login, signup, mot de passe oublié
│   ├── (dashboard)/         # Dashboard utilisateur (protégé)
│   │   └── dashboard/
│   │       ├── page.tsx         # Vue d'ensemble
│   │       ├── profile/         # Infos personnelles
│   │       ├── projects/        # Projets (CRUD + drag & drop)
│   │       ├── skills/          # Compétences
│   │       ├── experiences/     # Expériences professionnelles
│   │       ├── education/       # Formation
│   │       ├── services/        # Services proposés
│   │       ├── design/          # Choix du template et personnalisation
│   │       ├── analytics/       # Statistiques de visites
│   │       ├── messages/        # Messages reçus via le formulaire contact
│   │       ├── billing/         # Gestion abonnement
│   │       └── settings/        # Paramètres (nom d'utilisateur, visibilité)
│   ├── (legal)/             # CGU, politique confidentialité, mentions légales
│   ├── admin/               # Backoffice admin
│   ├── api/
│   │   ├── auth/[...nextauth]/  # Auth.js handlers
│   │   ├── og/                  # Génération image OG dynamique
│   │   ├── uploadthing/         # Gestion uploads fichiers
│   │   └── webhooks/
│   │       └── stripe/          # Webhook paiement (mise à jour plan)
│   └── [username]/          # Portfolio public dynamique
│
├── actions/                 # Server Actions (logique métier)
├── components/
│   ├── dashboard/           # Composants client du dashboard
│   ├── landing/             # Hero, Features, Templates, Pricing
│   ├── portfolio/           # ContactForm
│   ├── templates/           # 12 templates de portfolio
│   └── ui/                  # Composants Shadcn (Button, Dialog, etc.)
├── db/
│   ├── schema.ts            # Schéma Drizzle (toutes les tables)
│   └── index.ts             # Instance db
├── lib/
│   ├── plan-limits.ts       # Limites par plan (client-safe)
│   ├── stripe.ts            # SDK Stripe (server uniquement)
│   ├── utils.ts             # cn() helper
│   └── design-tokens.ts     # Convertit designOptions → classes Tailwind
├── services/
│   ├── portfolio.service.ts # Requêtes portfolio
│   └── analytics.service.ts # Tracking et statistiques visites
├── types/
│   └── next-auth.d.ts       # Augmentation types session (role, plan)
├── auth.config.ts           # Config Auth.js Edge-compatible
├── auth.ts                  # Config Auth.js complète (Node.js)
└── middleware.ts            # Protection routes dashboard
```

---

## Templates disponibles

| Template | Plan | Description |
|---|---|---|
| Minimal | Free | Design épuré, typographie claire |
| Creative | Free | Sombre, animations Framer Motion |
| Business | Pro | Corporate, professionnel |
| Developer | Pro | Thème dark, orienté code |
| Artist | Pro | Galerie visuelle |
| Consultant | Pro | Profil exécutif |
| Founder | Pro | Startup / entrepreneur |
| Photographer | Pro | Portfolio photo |
| Designer | Pro | Bento grid, orienté design |
| Agency | Pro | Éditorial, agence |
| Academic | Pro | CV académique, publications |
| Video | Pro | Vidéaste, YouTube/Vimeo |

---

## Plans tarifaires

| Fonctionnalité | Free | Pro |
|---|---|---|
| Templates | 2 (Minimal, Creative) | 12 templates |
| Projets | 6 max | Illimité |
| Compétences | 8 max | Illimité |
| Analytics | — | Oui |
| Messages contact | Oui | Oui |
| Badge "Créé avec Portflow" | Visible | Retiré |
| Domaine custom | — | Oui |
| **Prix** | Gratuit | 9€/mois ou 84€/an (7€/mois) |

---

## Base de données

### Tables principales

| Table | Description |
|---|---|
| `users` | Comptes utilisateurs, plan, champs Stripe |
| `portfolios` | Config portfolio (template, couleur, police, sections) |
| `projects` | Projets du portfolio |
| `skills` | Compétences |
| `experiences` | Expériences professionnelles |
| `education` | Formation |
| `services` | Services proposés |
| `contactMessages` | Messages reçus |
| `analytics` | Visites portfolio |
| `passwordResets` | Tokens réinitialisation mot de passe |
| `accounts` | Comptes OAuth (Auth.js) |
| `sessions` | Sessions (Auth.js) |
| `verificationTokens` | Tokens vérification email (Auth.js) |

---

## Auth & Sécurité

- **Stratégie** : JWT (Auth.js v5)
- **Providers** : Email/mot de passe (bcryptjs) + Google + GitHub
- **Edge runtime** : `auth.config.ts` ne contient aucun import Node.js — utilisé dans `middleware.ts`
- **Middleware** : Protège toutes les routes `/dashboard/**` et redirige vers `/login`
- **Server Actions** : Chaque action vérifie la session avant toute opération

### Point d'attention TypeScript

```ts
// ❌ TypeScript ne narrowe pas automatiquement après guard
if (!session?.user?.id) return { error: "Non connecté" }
const userId = session.user.id // string | undefined

// ✅ Utiliser le helper
const userId = getUserId(session) // retourne string, throw si undefined
```

---

## Paiement (PayDunya)

Le flux de paiement utilise PayDunya (Wave, Orange Money, cartes Visa/Mastercard).

1. L'utilisateur clique **Passer à Pro** dans `/dashboard/billing`
2. `createCheckoutSessionAction(interval)` crée une session de paiement
3. L'utilisateur est redirigé vers la page de paiement PayDunya
4. Après paiement réussi, le webhook met à jour `users.plan = "pro"`

### Webhooks en développement

```bash
# Utiliser ngrok pour exposer localhost
ngrok http 3000
# Configurer l'URL webhook PayDunya : https://xxxx.ngrok.io/api/webhooks/paydunya
```

---

## Upload de fichiers

Géré par **UploadThing** :

| Endpoint | Limite | Usage |
|---|---|---|
| `avatar` | 4 MB | Photo de profil |
| `projectImage` | 8 MB | Image de projet |

---

## Email (Resend)

Quand un visiteur envoie un message via le formulaire de contact, le propriétaire du portfolio reçoit un email avec Reply-To configuré sur l'adresse du visiteur.

---

## Analytics

Chaque visite sur un portfolio public est enregistrée (sauf pour le propriétaire). Le dashboard affiche :
- Courbe des 30 derniers jours
- Top 10 pays
- Total des visites

---

## Déploiement (Vercel)

1. Pousser le code sur GitHub
2. Importer le projet sur Vercel
3. Ajouter toutes les variables d'environnement dans **Settings → Environment Variables**
4. Changer `PAYDUNYA_MODE=live` et utiliser les clés live PayDunya
5. Configurer le webhook PayDunya avec l'URL de production

---

## Scripts disponibles

```bash
npm run dev          # Serveur de développement
npm run build        # Build de production
npm run start        # Démarrer en production
npm run lint         # Vérifier le code (ESLint)
npm run db:push      # Synchroniser le schéma avec la DB (dev)
npm run db:migrate   # Appliquer les migrations (prod)
npm run db:studio    # Ouvrir Drizzle Studio (UI pour la DB)
```

---

## Notes importantes

**Shadcn v4 + Base UI** — Les composants `Button` et `Dialog` ont été réécrits avec `@radix-ui/react-slot` et `@radix-ui/react-dialog` car Base UI ne supporte pas `asChild`.

**Zod v4** — Breaking change : `.error.errors[0].message` → `.error.issues[0].message`

**plan-limits.ts est client-safe** — Ce fichier ne doit jamais importer depuis `stripe.ts` (le SDK Stripe crashe côté client car il instancie avec la clé API au chargement du module).

**ISR sur les portfolios publics** — Les pages publiques sont régénérées toutes les 60 secondes (`export const revalidate = 60`).
