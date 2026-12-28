# Portflow

[![CI](https://github.com/mdltech1/Porflow/actions/workflows/ci.yml/badge.svg)](https://github.com/mdltech1/Porflow/actions/workflows/ci.yml)

Portflow permet de créer un portfolio en ligne sans coder : on choisit un template, on ajoute ses projets, on publie à l'adresse `porflow.vercel.app/votre-nom`.

**Site en ligne : [porflow.vercel.app](https://porflow.vercel.app)** · Exemples : [développeur](https://porflow.vercel.app/lucas-bernard), [designer](https://porflow.vercel.app/sophie-martin), [consultante](https://porflow.vercel.app/emma-rousseau)

![Page d'accueil de Portflow](docs/accueil.webp)

## Fonctionnalités

- **Portfolio** : projets, compétences, expériences, formations et services, à réordonner par glisser-déposer (souris, tactile ou clavier).
- **12 templates** personnalisables : couleur, police, mise en page, ordre et titre des sections.
- **Export du CV en PDF**, généré à partir des données du portfolio.
- **Formulaire de contact** sur chaque portfolio, avec messagerie dans le dashboard et notification par email.
- **Statistiques** : visites sur 30 jours et pays, sans stocker l'adresse IP des visiteurs.
- **Comptes** : email et mot de passe, Google ou GitHub, réinitialisation du mot de passe, suppression du compte.
- **Administration** : utilisateurs, portfolios, messages et export CSV.

| Dashboard | Choix du template |
|---|---|
| ![Dashboard de Portflow : compteurs, étapes à compléter et actions rapides](docs/dashboard.webp) | ![Page Design : les 12 templates et les onglets de personnalisation](docs/design.webp) |
| **Portfolio publié** | **Statistiques** |
| ![Portfolio de démonstration d'un développeur](docs/portfolio.webp) | ![Page Analytics : visites sur 30 jours et pays](docs/analytics.webp) |

## Stack

| Rôle | Choix |
|---|---|
| Framework | Next.js 16 (App Router, Server Actions), React 19, TypeScript |
| Données | PostgreSQL, Drizzle ORM |
| Authentification | Auth.js v5 (bêta) |
| Validation | Zod 4 |
| Interface | Tailwind CSS 4, Shadcn UI, Framer Motion, dnd-kit, Recharts |
| Services | UploadThing (images), Resend ou Gmail SMTP (emails), Vercel (hébergement) |
| Tests | Vitest, unitaires et intégration sur une vraie base PostgreSQL |

## Architecture

```mermaid
flowchart LR
  N[Navigateur] --> P[proxy.ts<br/>redirections]
  P --> S[Pages et composants serveur]
  N --> A[Server Actions<br/>session, Zod, propriété]
  S --> V[services/<br/>requêtes]
  A --> V
  V --> D[(PostgreSQL)]
```

```
src/
├── app/
│   ├── (auth)/          # Connexion, inscription, mot de passe oublié
│   ├── (dashboard)/     # Espace utilisateur
│   ├── (legal)/         # CGU, confidentialité, cookies, mentions légales
│   ├── [username]/      # Portfolio public
│   ├── admin/           # Administration
│   ├── api/             # Auth.js, export CV, images de partage, uploads
│   ├── blog/, docs/, support/
│   └── onboarding/      # Création du portfolio après l'inscription
├── actions/             # Server Actions : écritures demandées par l'utilisateur
├── components/          # Dashboard, accueil, templates, composants Shadcn
├── db/                  # Schéma Drizzle et connexion
├── lib/                 # Validation, limitation de débit, emails, PDF
├── services/            # Requêtes partagées, filtrées par propriétaire
├── auth.ts              # Configuration Auth.js
└── proxy.ts             # Redirections des routes protégées
drizzle/                 # Migrations SQL
tests/                   # Tests unitaires et d'intégration
```

## Choix techniques

| Décision | Raison | Contrepartie |
|---|---|---|
| JWT comparé à la base à chaque lecture (`sessionVersion`) | Un changement de rôle, une réinitialisation de mot de passe ou une suppression de compte prend effet immédiatement | Au moins une requête SQL par requête authentifiée |
| Limitation de débit dans PostgreSQL | Compteur partagé entre les instances serverless, sans service supplémentaire | Une écriture par tentative |
| Un fichier JavaScript par template | Le visiteur ne télécharge que le template affiché | `components/templates/index.tsx` doit rester un composant client |
| Portfolios publics rendus à la demande | La page dépend de la session du propriétaire et enregistre la visite | Pas de cache statique |
| CSP avec `'unsafe-inline'` pour les scripts | Un nonce imposerait le rendu dynamique de toutes les pages | Protection XSS moins stricte |

## Sécurité

- **Autorisation** : chaque écriture est filtrée par le portfolio déduit de la session. L'identifiant d'un autre utilisateur ne correspond à aucune ligne. Des tests d'intégration le vérifient.
- **Données publiques** : seules les colonnes de `PUBLIC_USER_COLUMNS` peuvent atteindre un composant client.
- **Validation** : toutes les entrées passent par Zod côté serveur. Les liens sont limités à `http(s)`.
- **Limitation de débit** : connexion, inscription, réinitialisation, contact et vérification du nom d'utilisateur.
- **Mots de passe** : bcrypt (coût 12). Les jetons de réinitialisation sont hachés, à usage unique et valables 1 h.
- **Vie privée** : seule une empreinte HMAC de l'adresse IP est conservée. Elle évite de compter deux fois un visiteur en 30 minutes.
- **En-têtes** : CSP, HSTS, `X-Frame-Options`, `Permissions-Policy`.

La limitation par IP s'appuie sur les en-têtes du proxy. Hors Vercel, placez l'application derrière un proxy qui les réécrit (`x-real-ip`, `x-forwarded-for`).

### Limites connues

- L'adresse email n'est pas vérifiée à l'inscription.
- Les images UploadThing ne sont pas effacées à la suppression du compte.

## Installation

Prérequis : Node.js 22 ou plus, et une base PostgreSQL.

```bash
git clone https://github.com/mdltech1/Porflow.git
cd Porflow
npm install
cp .env.example .env.local
npx auth secret        # génère AUTH_SECRET
```

Renseignez `DATABASE_URL` dans `.env.local`, puis :

```bash
npm run db:push        # crée les tables
npm run db:seed        # données de démo, base locale uniquement
npm run dev            # http://localhost:3000
```

Le mot de passe des comptes de démo s'affiche à la fin du seed. Google, GitHub, l'envoi d'images et les emails sont facultatifs : chaque variable est décrite dans [`.env.example`](.env.example). Sans fournisseur d'email, les messages s'affichent dans la console en développement.

## Tests

```bash
npx vitest run --project unit    # sans base de données
```

Les tests d'intégration demandent une base dédiée. **Ils vident les tables** : son nom doit se terminer par `_test`.

```bash
createdb portflow_test
TEST_DATABASE_URL=postgresql://postgres:postgres@127.0.0.1:5432/portflow_test npm test
```

Sous PowerShell, définissez d'abord la variable : `$env:TEST_DATABASE_URL = "postgresql://..."`, puis lancez `npm test`.

À chaque pull request, la CI exécute le lint, la vérification des types, les tests, le build et l'audit des dépendances.

## Déploiement sur Vercel

1. Importez le dépôt dans Vercel.
2. Ajoutez les variables d'environnement, avec `NEXT_PUBLIC_APP_URL` égal à l'adresse du site.
3. Mettez à jour la base de production **avant** de déployer.

Utilisez toujours la même commande sur une base donnée : `npm run db:migrate` pour une base créée par migrations, `npm run db:push` pour une base créée avec `db:push`, qui n'a pas d'historique de migrations.

## Commandes

| Commande | Rôle |
|---|---|
| `npm run dev` | Serveur de développement |
| `npm run build` puis `npm start` | Version de production |
| `npm run lint` | ESLint |
| `npm run typecheck` | Vérification des types |
| `npm test` | Tests unitaires et d'intégration |
| `npm run db:generate` | Crée une migration après un changement de schéma |
| `npm run db:studio` | Interface Drizzle Studio |
| `npm run db:rotate-demo` | Simule le renouvellement des mots de passe de démo (ajoutez `apply` pour l'appliquer) |

## Auteur

Projet conçu et réalisé par **Mame Diarra Laye Djité**.
