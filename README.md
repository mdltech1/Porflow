# Portflow

Portflow est un SaaS de création de portfolio en ligne. Les utilisateurs créent leur portfolio en quelques minutes, choisissent un template et partagent leur URL publique (`porflow.vercel.app/username`).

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
| Email | Resend ou Gmail SMTP |
| Toast | Sonner |
| Dates | date-fns |
| Validation | Zod v4 |
| Tests | Vitest (unitaires + intégration PostgreSQL) |

---

## Démarrage rapide

### 1. Prérequis

- Node.js 22+
- PostgreSQL (local ou Neon/Supabase)

### 2. Installation

```bash
git clone <repo>
cd portflow
npm install
```

### 3. Variables d'environnement

```bash
cp .env.example .env.local
npx auth secret            # génère AUTH_SECRET
```

Seules `DATABASE_URL` et `AUTH_SECRET` sont obligatoires. Le rôle de chaque variable est décrit dans [`.env.example`](.env.example).

### 4. Base de données

```bash
npm run db:push      # Crée les tables (développement)
# ou
npm run db:migrate   # Applique les migrations (production)
npm run db:seed      # Données de démo, base locale uniquement
```

> Une base créée avec `db:push` n'a pas d'historique de migrations : continuez avec `db:push`,
> car `db:migrate` tenterait de recréer les tables existantes.

Le mot de passe des comptes de démo est aléatoire et affiché à la fin du seed. Pour le renouveler :
`npm run db:rotate-demo` (simulation), puis `npm run db:rotate-demo apply`.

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
│   │       └── settings/        # Paramètres (nom d'utilisateur, visibilité)
│   ├── (legal)/             # CGU, politique confidentialité, mentions légales
│   ├── admin/               # Backoffice admin
│   ├── api/
│   │   ├── auth/[...nextauth]/  # Auth.js handlers
│   │   ├── og/                  # Génération image OG dynamique
│   │   └── uploadthing/         # Gestion uploads fichiers
│   └── [username]/          # Portfolio public dynamique
│
├── actions/                 # Server Actions (logique métier)
├── components/
│   ├── dashboard/           # Composants client du dashboard
│   ├── landing/             # Hero, Templates, FAQ
│   ├── portfolio/           # ContactForm
│   ├── templates/           # 12 templates de portfolio
│   └── ui/                  # Composants Shadcn (Button, Dialog, etc.)
├── db/
│   ├── schema.ts            # Schéma Drizzle (toutes les tables)
│   └── index.ts             # Instance db
├── lib/
│   ├── action-utils.ts      # Session, propriété et erreurs des Server Actions
│   ├── rate-limit.ts        # Limitation de débit (PostgreSQL)
│   ├── request.ts           # IP cliente et empreintes HMAC
│   ├── validations/         # Schémas Zod
│   └── design-tokens.ts     # Convertit designOptions → classes Tailwind
├── services/
│   ├── owned-items.service.ts # CRUD filtré par propriétaire
│   ├── portfolio.service.ts # Requêtes portfolio
│   └── analytics.service.ts # Tracking et statistiques visites
├── types/
│   └── next-auth.d.ts       # Augmentation types session
├── auth.ts                  # Config Auth.js
└── proxy.ts                 # Redirections des routes protégées
```

---

## Templates disponibles

| Template | Description |
|---|---|
| Minimal | Design épuré, typographie claire |
| Creative | Sombre, animations Framer Motion |
| Business | Corporate, professionnel |
| Developer | Thème dark, orienté code |
| Artist | Galerie visuelle |
| Consultant | Profil exécutif |
| Founder | Startup / entrepreneur |
| Photographer | Portfolio photo |
| Designer | Bento grid, orienté design |
| Agency | Éditorial, agence |
| Academic | CV académique, publications |
| Video | Vidéaste, YouTube/Vimeo |

---

## Base de données

### Tables principales

| Table | Description |
|---|---|
| `users` | Comptes utilisateurs, version de session |
| `portfolios` | Config portfolio (template, couleur, police, sections) |
| `projects` | Projets du portfolio |
| `skills` | Compétences |
| `experiences` | Expériences professionnelles |
| `education` | Formation |
| `services` | Services proposés |
| `contactMessages` | Messages reçus |
| `analytics` | Visites portfolio |
| `passwordResets` | Empreintes des jetons de réinitialisation |
| `rateLimits` | Compteurs de limitation de débit |
| `accounts` | Comptes OAuth (Auth.js) |
| `sessions` | Sessions (Auth.js) |
| `verificationTokens` | Tokens vérification email (Auth.js) |

---

## Sécurité

- **Autorisation** : chaque écriture est filtrée par le portfolio déduit de la session. Un identifiant étranger ne correspond à aucune ligne.
- **Sessions** : JWT confronté à la base à chaque lecture (`sessionVersion`). Une réinitialisation de mot de passe, un changement de rôle ou une suppression de compte prennent effet immédiatement.
- **Données publiques** : seules les colonnes de `PUBLIC_USER_COLUMNS` peuvent atteindre un composant client.
- **Validation** : toutes les entrées passent par Zod côté serveur. Les liens sont limités à `http(s)`.
- **Limitation de débit** : connexion, inscription, réinitialisation, contact et vérification de nom d'utilisateur.
- **Mots de passe** : bcrypt (coût 12). Les jetons de réinitialisation sont hachés, à usage unique et valables 1 h.
- **Vie privée** : les adresses IP des visiteurs ne sont jamais stockées, seulement une empreinte HMAC.
- **En-têtes** : CSP, HSTS, `X-Frame-Options`, `Permissions-Policy`.

La limitation par IP s'appuie sur les en-têtes du proxy (`x-vercel-forwarded-for`, `x-real-ip`, `x-forwarded-for`). Hors Vercel, placez l'application derrière un proxy qui les réécrit.

### Limites connues

- L'adresse email n'est pas vérifiée à l'inscription.
- La CSP autorise `'unsafe-inline'` pour les scripts, afin de conserver des pages statiques.
- Les images UploadThing ne sont pas effacées à la suppression du compte.

---

## Upload de fichiers

Géré par **UploadThing** :

| Endpoint | Limite | Usage |
|---|---|---|
| `avatar` | 4 MB | Photo de profil |
| `projectImage` | 8 MB | Image de projet |

---

## Email

`src/lib/email.ts` utilise Resend si `RESEND_API_KEY` et `RESEND_FROM_EMAIL` sont définis, sinon Gmail SMTP. En développement, sans fournisseur, le message s'affiche dans la console. Il sert aux notifications de contact (Reply-To du visiteur) et à la réinitialisation du mot de passe.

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
4. Mettre à jour la base de production (`npm run db:push` ou `db:migrate`) avant de déployer

---

## Scripts disponibles

```bash
npm run dev          # Serveur de développement
npm run build        # Build de production
npm run start        # Démarrer en production
npm run lint         # Vérifier le code (ESLint)
npm run typecheck    # Vérifier les types
npm test             # Tests unitaires et d'intégration
npm run db:push      # Synchroniser le schéma avec la DB (dev)
npm run db:migrate   # Appliquer les migrations (prod)
npm run db:studio    # Ouvrir Drizzle Studio (UI pour la DB)
```

---

## Tests

```bash
createdb portflow_test
TEST_DATABASE_URL=postgresql://postgres:postgres@127.0.0.1:5432/portflow_test npm test
npx vitest run --project unit   # sans base de données
```

Les tests d'intégration vident les tables : le nom de la base doit se terminer par `_test`. La CI GitHub Actions exécute lint, types, tests, build et audit des dépendances.

---

## Notes techniques

**Shadcn v4 + Base UI** — `Button` et `Dialog` utilisent Radix, car Base UI ne supporte pas `asChild`.

**Templates** — chaque template est chargé dans son propre chunk. `src/components/templates/index.tsx` doit rester un composant client pour que ce découpage fonctionne.

**Portfolios publics** — rendus à la demande, car la page dépend de la session (barre du propriétaire) et enregistre la visite.
