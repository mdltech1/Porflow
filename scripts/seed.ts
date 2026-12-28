/**
 * Seed script — npm run db:seed
 * Crée des utilisateurs, portfolios, projets, compétences, expériences,
 * formations, services et analytics de démo.
 */

import { config } from "dotenv"
config({ path: ".env.local" })
import { randomBytes } from "node:crypto"
import { drizzle } from "drizzle-orm/node-postgres"
import { Pool } from "pg"
import bcrypt from "bcryptjs"
import * as schema from "../src/db/schema"
import { eq } from "drizzle-orm"

const pool = new Pool({ connectionString: process.env.DATABASE_URL })
const db = drizzle(pool, { schema })

// ─── Helpers ────────────────────────────────────────────────────────────────

function randomBetween(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

function randomDate(daysAgo: number) {
  const d = new Date()
  d.setDate(d.getDate() - randomBetween(0, daysAgo))
  return d
}

// ─── Données de démo ────────────────────────────────────────────────────────

// Aléatoire à chaque exécution, ou fixé avec SEED_PASSWORD. Affiché à la fin du script.
const PASSWORD = process.env.SEED_PASSWORD || randomBytes(18).toString("base64url")
const PASSWORD_HASH = bcrypt.hashSync(PASSWORD, 12)

const USERS: Array<{
  name: string; email: string; profession: string; bio: string
  role: string; template: string; username: string
  themeColor: string; hasServices: boolean
}> = [
  {
    name: "Sophie Martin",
    email: "sophie@portflow.demo",
    profession: "Designer UX/UI",
    bio: "Designer passionnée par l'expérience utilisateur. Je transforme des idées complexes en interfaces simples et élégantes. 5 ans d'expérience dans le digital.",
    role: "user",
    template: "creative",
    username: "sophie-martin",
    themeColor: "#DB2777",
    hasServices: true,
  },
  {
    name: "Lucas Bernard",
    email: "lucas@portflow.demo",
    profession: "Développeur Full-Stack",
    bio: "Développeur passionné par React, Node.js et les architectures cloud. Je construis des applications web performantes et scalables.",
    role: "user",
    template: "developer",
    username: "lucas-bernard",
    themeColor: "#10B981",
    hasServices: true,
  },
  {
    name: "Emma Rousseau",
    email: "emma@portflow.demo",
    profession: "Consultante en stratégie",
    bio: "Consultante senior avec 8 ans d'expérience en transformation digitale et stratégie d'entreprise. Anciennement chez McKinsey.",
    role: "user",
    template: "business",
    username: "emma-rousseau",
    themeColor: "#1D4ED8",
    hasServices: true,
  },
  {
    name: "Théo Dupont",
    email: "theo@portflow.demo",
    profession: "Photographe & Vidéaste",
    bio: "Photographe de mode et publicité basé à Paris. Mon travail a été publié dans Vogue, Elle et Marie Claire.",
    role: "user",
    template: "artist",
    username: "theo-dupont",
    themeColor: "#F59E0B",
    hasServices: true,
  },
  {
    name: "Camille Leroy",
    email: "camille@portflow.demo",
    profession: "Ingénieure Data",
    bio: "Data Engineer spécialisée en machine learning et analyse de données. Je transforme les données en insights actionnables.",
    role: "user",
    template: "minimal",
    username: "camille-leroy",
    themeColor: "#7C3AED",
    hasServices: false,
  },
]

// ─── Projets ─────────────────────────────────────────────────────────────────

const PROJECTS_BY_TEMPLATE: Record<string, Array<{
  title: string; description: string; imageUrl: string; link: string; technologies: string[]
}>> = {
  creative: [
    {
      title: "Refonte Airbnb Mobile",
      description: "Redesign complet de l'application mobile Airbnb avec un focus sur l'accessibilité et la conversion. +32% de taux de réservation.",
      imageUrl: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80",
      link: "https://behance.net",
      technologies: ["Figma", "Prototyping", "User Research"],
    },
    {
      title: "Design System — Sanofi",
      description: "Création d'un design system complet pour le groupe pharmaceutique Sanofi. Plus de 200 composants documentés.",
      imageUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&q=80",
      link: "",
      technologies: ["Figma", "Storybook", "Tokens Studio"],
    },
    {
      title: "App Fintech — BudgetAI",
      description: "Application de gestion budgétaire avec IA intégrée. Interface conversationnelle pour gérer ses finances sans effort.",
      imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
      link: "",
      technologies: ["Figma", "Framer", "AI/UX"],
    },
  ],
  developer: [
    {
      title: "Portflow",
      description: "SaaS de création de portfolios professionnels. Next.js 15, PostgreSQL, Auth.js v5, Tailwind CSS. +2000 utilisateurs en 3 mois.",
      imageUrl: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80",
      link: "https://github.com",
      technologies: ["Next.js", "TypeScript", "PostgreSQL", "Tailwind"],
    },
    {
      title: "OpenMetrics",
      description: "Dashboard analytics open-source pour les développeurs. Suivi de performances, alertes et rapports automatisés.",
      imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
      link: "https://github.com",
      technologies: ["React", "Go", "ClickHouse", "Docker"],
    },
    {
      title: "CLI DevHelper",
      description: "Outil en ligne de commande pour automatiser les tâches répétitives du quotidien des développeurs. 500+ stars GitHub.",
      imageUrl: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=800&q=80",
      link: "https://github.com",
      technologies: ["Node.js", "TypeScript", "Ink", "GitHub Actions"],
    },
  ],
  business: [
    {
      title: "Transformation Digitale — Crédit Agricole",
      description: "Accompagnement de 3 000 collaborateurs dans la migration vers un environnement cloud-first. ROI de 240% en 18 mois.",
      imageUrl: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80",
      link: "",
      technologies: ["Change Management", "Azure", "PMO"],
    },
    {
      title: "Stratégie Go-to-Market — HealthTech",
      description: "Définition et exécution de la stratégie de lancement pour une startup MedTech. Levée de fonds série A de 8M€.",
      imageUrl: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80",
      link: "",
      technologies: ["Strategy", "Market Research", "Fundraising"],
    },
    {
      title: "Optimisation Supply Chain — L'Oréal",
      description: "Réduction des coûts logistiques de 18% via l'optimisation de la supply chain et l'implémentation d'un outil prédictif.",
      imageUrl: "https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?w=800&q=80",
      link: "",
      technologies: ["Supply Chain", "Data Analysis", "SAP"],
    },
  ],
  artist: [
    {
      title: "Campaign — Chanel N°5",
      description: "Campagne photographique pour le lancement de la nouvelle collection Chanel. Shooting à Paris et Tokyo.",
      imageUrl: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&q=80",
      link: "",
      technologies: ["Fashion", "Studio", "Post-production"],
    },
    {
      title: "Documentaire — La Seine",
      description: "Court-métrage documentaire sur les gens qui vivent sur la Seine. Sélectionné au Festival de Clermont-Ferrand.",
      imageUrl: "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=800&q=80",
      link: "",
      technologies: ["Cinéma", "Drone", "DaVinci Resolve"],
    },
    {
      title: "Portrait Series — Les Invisibles",
      description: "Série de portraits de travailleurs de nuit à Paris. Exposition au Palais de Tokyo en 2023.",
      imageUrl: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=800&q=80",
      link: "",
      technologies: ["Portrait", "Analog", "Exhibition"],
    },
  ],
  minimal: [
    {
      title: "Pipeline ML — Prédiction churn",
      description: "Modèle de prédiction du churn client pour une banque en ligne. Précision de 94%, réduction du churn de 23%.",
      imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
      link: "",
      technologies: ["Python", "scikit-learn", "Airflow", "GCP"],
    },
    {
      title: "Real-time Dashboard — IoT",
      description: "Dashboard temps réel pour monitorer 10 000 capteurs industriels. Ingestion de 50 000 événements/seconde.",
      imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
      link: "",
      technologies: ["Kafka", "Spark", "ClickHouse", "Grafana"],
    },
    {
      title: "NLP — Analyse sentiments",
      description: "API d'analyse de sentiments pour l'analyse des avis clients. 99ms de latence P95, déployé sur 200M+ avis.",
      imageUrl: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=800&q=80",
      link: "https://github.com",
      technologies: ["PyTorch", "FastAPI", "Docker", "Kubernetes"],
    },
  ],
}

// ─── Compétences ─────────────────────────────────────────────────────────────

const SKILLS_BY_PROFESSION: Record<string, Array<{ name: string; level: number; category?: string }>> = {
  "Designer UX/UI": [
    { name: "Figma", level: 98, category: "Design" },
    { name: "User Research", level: 90, category: "UX" },
    { name: "Prototyping", level: 92, category: "UX" },
    { name: "Design System", level: 88, category: "Design" },
    { name: "Framer", level: 80, category: "Design" },
    { name: "Adobe XD", level: 75, category: "Design" },
    { name: "HTML/CSS", level: 70, category: "Dev" },
    { name: "Accessibility", level: 85, category: "UX" },
  ],
  "Développeur Full-Stack": [
    { name: "React / Next.js", level: 95, category: "Frontend" },
    { name: "TypeScript", level: 92, category: "Frontend" },
    { name: "Node.js", level: 88, category: "Backend" },
    { name: "PostgreSQL", level: 85, category: "Backend" },
    { name: "Docker", level: 80, category: "DevOps" },
    { name: "AWS", level: 75, category: "DevOps" },
    { name: "GraphQL", level: 72, category: "Backend" },
    { name: "Tailwind CSS", level: 90, category: "Frontend" },
  ],
  "Consultante en stratégie": [
    { name: "Strategy", level: 96, category: "Conseil" },
    { name: "Data Analysis", level: 88, category: "Analyse" },
    { name: "Excel / Sheets", level: 94, category: "Outils" },
    { name: "PowerPoint", level: 92, category: "Outils" },
    { name: "Project Management", level: 90, category: "Conseil" },
    { name: "SAP", level: 78, category: "Outils" },
    { name: "Financial Modeling", level: 85, category: "Analyse" },
  ],
  "Photographe & Vidéaste": [
    { name: "Photographie", level: 98, category: "Photo" },
    { name: "Lightroom", level: 95, category: "Post-prod" },
    { name: "Photoshop", level: 90, category: "Post-prod" },
    { name: "Vidéo", level: 88, category: "Vidéo" },
    { name: "DaVinci Resolve", level: 85, category: "Post-prod" },
    { name: "Drone", level: 80, category: "Photo" },
    { name: "Direction artistique", level: 92, category: "Créativité" },
  ],
  "Ingénieure Data": [
    { name: "Python", level: 96, category: "Langages" },
    { name: "SQL", level: 92, category: "Langages" },
    { name: "Machine Learning", level: 88, category: "Data Science" },
    { name: "Spark", level: 85, category: "Data Engineering" },
    { name: "Kafka", level: 80, category: "Data Engineering" },
    { name: "dbt", level: 78, category: "Data Engineering" },
    { name: "Kubernetes", level: 72, category: "DevOps" },
    { name: "TensorFlow", level: 82, category: "Data Science" },
  ],
}

// ─── Expériences ─────────────────────────────────────────────────────────────

const EXPERIENCES_BY_PROFESSION: Record<string, Array<{
  company: string; role: string; startDate: string; endDate: string | null; description: string
}>> = {
  "Designer UX/UI": [
    { company: "Spotify", role: "Senior UX Designer", startDate: "2022", endDate: null, description: "Design de l'interface mobile pour 400M+ d'utilisateurs. Refonte du onboarding, +18% de rétention." },
    { company: "Ubisoft", role: "Product Designer", startDate: "2020", endDate: "2022", description: "Design des interfaces des outils internes utilisés par 5 000 développeurs." },
    { company: "TBWA Paris", role: "UI Designer Junior", startDate: "2018", endDate: "2020", description: "Création de campagnes digitales pour Orange, Nissan et BNP Paribas." },
  ],
  "Développeur Full-Stack": [
    { company: "Vercel", role: "Software Engineer", startDate: "2023", endDate: null, description: "Développement de nouvelles features pour la plateforme de déploiement cloud. Stack : Next.js, Go, Rust." },
    { company: "Doctolib", role: "Full-Stack Developer", startDate: "2021", endDate: "2023", description: "Développement du module de prise de rendez-vous. Optimisation des performances, -60% de temps de chargement." },
    { company: "Freelance", role: "Développeur Web", startDate: "2019", endDate: "2021", description: "Développement d'applications web pour PME et startups. React, Node.js, PostgreSQL." },
  ],
  "Consultante en stratégie": [
    { company: "McKinsey & Company", role: "Senior Consultant", startDate: "2020", endDate: null, description: "Projets de transformation digitale pour des entreprises du CAC 40 dans les secteurs banque et assurance." },
    { company: "BCG", role: "Consultant", startDate: "2018", endDate: "2020", description: "Stratégie de croissance et optimisation opérationnelle pour clients retail et FMCG." },
    { company: "BNP Paribas", role: "Analyste Strategy", startDate: "2016", endDate: "2018", description: "Analyse de marché et recommandations stratégiques pour la direction générale." },
  ],
  "Photographe & Vidéaste": [
    { company: "Vogue France", role: "Photographe Senior", startDate: "2021", endDate: null, description: "Éditoriaux mode et beauté pour les éditions print et digitale. Collaborations avec les plus grandes maisons parisiennes." },
    { company: "Publicis", role: "Photographe Publicité", startDate: "2018", endDate: "2021", description: "Direction artistique et photographie pour des campagnes nationales et internationales." },
    { company: "Studio Indépendant", role: "Photographe Freelance", startDate: "2015", endDate: "2018", description: "Photographie de portrait, événementiel et corporate." },
  ],
  "Ingénieure Data": [
    { company: "Dataiku", role: "Senior Data Engineer", startDate: "2022", endDate: null, description: "Architecture de pipelines de données ML à grande échelle. Traitement de 10TB+ de données par jour." },
    { company: "BlaBlaCar", role: "Data Engineer", startDate: "2020", endDate: "2022", description: "Construction et maintenance des pipelines de données pour les équipes produit et marketing." },
    { company: "Capgemini", role: "Analyst Data", startDate: "2018", endDate: "2020", description: "Analyse de données et reporting pour clients dans les secteurs banque et assurance." },
  ],
}

// ─── Formations ──────────────────────────────────────────────────────────────

const EDUCATION_BY_PROFESSION: Record<string, Array<{
  school: string; degree: string; field: string; startDate: string; endDate: string | null; description?: string
}>> = {
  "Designer UX/UI": [
    { school: "ENSCI Les Ateliers", degree: "Master", field: "Design Interaction", startDate: "2016", endDate: "2018", description: "Spécialisation en design d'expérience numérique et interfaces tangibles." },
    { school: "IUT Nancy", degree: "DUT", field: "Métiers du Multimédia et de l'Internet", startDate: "2014", endDate: "2016", description: "Formation aux fondamentaux du design web et de l'intégration." },
  ],
  "Développeur Full-Stack": [
    { school: "EPITA", degree: "Diplôme d'ingénieur", field: "Informatique", startDate: "2017", endDate: "2020", description: "Spécialisation Architecture des Systèmes d'Information. Major de promotion." },
    { school: "Lycée Louis-le-Grand", degree: "Classe préparatoire", field: "MPSI/MP", startDate: "2015", endDate: "2017", description: "Classes préparatoires aux grandes écoles, filière mathématiques-physique." },
  ],
  "Consultante en stratégie": [
    { school: "HEC Paris", degree: "Master Grande École", field: "Management & Strategy", startDate: "2014", endDate: "2016", description: "Spécialisation Stratégie & Finance. Échange universitaire à la London Business School." },
    { school: "Sciences Po Paris", degree: "Bachelor", field: "Économie et Société", startDate: "2011", endDate: "2014", description: "Formation pluridisciplinaire en sciences sociales, économie et droit." },
  ],
  "Photographe & Vidéaste": [
    { school: "École Nationale Supérieure de la Photographie", degree: "DNSAP", field: "Photographie", startDate: "2013", endDate: "2015", description: "Diplôme national supérieur d'expression plastique. Mention très honorable." },
    { school: "Université Paris VIII", degree: "Licence", field: "Arts Plastiques", startDate: "2010", endDate: "2013", description: "Initiation aux arts visuels, histoire de l'art et pratique photographique." },
  ],
  "Ingénieure Data": [
    { school: "CentraleSupélec", degree: "Diplôme d'ingénieur", field: "Data Science & IA", startDate: "2016", endDate: "2019", description: "Spécialisation en apprentissage automatique et ingénierie des données. Projet de fin d'études chez Airbus." },
    { school: "Université Paris-Saclay", degree: "Licence", field: "Mathématiques & Informatique", startDate: "2013", endDate: "2016", description: "Double cursus mathématiques appliquées et informatique." },
  ],
}

// ─── Services ────────────────────────────────────────────────────────────────

const SERVICES_BY_PROFESSION: Record<string, Array<{
  title: string; description: string; price: string
}>> = {
  "Designer UX/UI": [
    { title: "Audit UX", description: "Analyse complète de votre interface, identification des points de friction et recommandations priorisées pour améliorer l'expérience utilisateur.", price: "1 500€" },
    { title: "Design System", description: "Création d'un design system sur mesure avec composants, tokens et documentation complète. Livraison sous Figma et Storybook.", price: "3 500€" },
    { title: "Prototypage Figma", description: "Conception de maquettes haute fidélité et prototypes interactifs pour valider vos idées avant développement.", price: "800€" },
  ],
  "Développeur Full-Stack": [
    { title: "Développement web sur mesure", description: "Conception et développement d'applications web performantes avec Next.js, TypeScript et PostgreSQL. Du MVP à la production.", price: "3 000€+" },
    { title: "Code review & audit", description: "Analyse approfondie de votre codebase : qualité, sécurité, performances et dette technique. Rapport détaillé inclus.", price: "500€" },
    { title: "Consultation technique", description: "Accompagnement sur l'architecture, les choix technologiques, et la mise en place de bonnes pratiques pour votre équipe.", price: "250€/h" },
  ],
  "Consultante en stratégie": [
    { title: "Stratégie & transformation", description: "Diagnostic stratégique, définition de la vision à 3 ans et feuille de route de transformation. Accompagnement sur-mesure.", price: "8 000€+" },
    { title: "Formation management", description: "Formations certifiantes pour vos équipes de direction sur la prise de décision, le leadership et la gestion du changement.", price: "2 500€/jour" },
    { title: "Audit organisationnel", description: "Analyse de votre organisation, identification des dysfonctionnements et plan d'actions prioritaires pour gagner en efficacité.", price: "5 000€" },
  ],
  "Photographe & Vidéaste": [
    { title: "Shooting mode & beauté", description: "Séances photo professionnelles pour collections, lookbooks ou campagnes publicitaires. Studio ou extérieur, partout en France.", price: "1 500€" },
    { title: "Reportage événementiel", description: "Couverture photo et vidéo de vos événements professionnels : conférences, lancements de produits, soirées d'entreprise.", price: "800€" },
    { title: "Portrait corporate", description: "Séances portrait pour dirigeants, équipes et communications institutionnelles. Livraison sous 72h, retouches incluses.", price: "400€" },
  ],
}

// ─── Seed ────────────────────────────────────────────────────────────────────

async function seed() {
  // Jamais de données fictives sur une base distante par erreur.
  const { hostname } = new URL(process.env.DATABASE_URL ?? "postgresql://localhost")
  if (!["localhost", "127.0.0.1", "[::1]"].includes(hostname) && process.env.ALLOW_REMOTE_SEED !== "true") {
    throw new Error(`Seed refusé sur l'hôte distant ${hostname} (ALLOW_REMOTE_SEED=true pour forcer)`)
  }

  console.log("🌱 Démarrage du seed...\n")

  for (const u of USERS) {
    // Supprimer si déjà existant
    const existing = await db.query.users.findFirst({ where: eq(schema.users.email, u.email) })
    if (existing) {
      console.log(`⏭  ${u.email} déjà présent, on skip`)
      continue
    }

    // Créer l'utilisateur
    const [user] = await db.insert(schema.users).values({
      name: u.name,
      email: u.email,
      passwordHash: PASSWORD_HASH,
      bio: u.bio,
      profession: u.profession,
      role: u.role,
      onboardingCompleted: true,
      createdAt: randomDate(60),
    }).returning()

    console.log(`✅ User créé : ${u.email}`)

    // Créer le portfolio
    const sectionsOrder = u.hasServices
      ? ["projects", "skills", "experience", "education", "services", "contact"]
      : ["projects", "skills", "experience", "education", "contact"]

    const [portfolio] = await db.insert(schema.portfolios).values({
      userId: user.id,
      username: u.username,
      template: u.template,
      themeColor: u.themeColor,
      font: "inter",
      sectionsVisible: {
        projects: true,
        skills: true,
        experience: true,
        education: true,
        services: u.hasServices,
        contact: true,
        order: sectionsOrder,
        titles: {},
      },
      isPublished: true,
    }).returning()

    // Projets
    const projects = PROJECTS_BY_TEMPLATE[u.template] ?? []
    for (let i = 0; i < projects.length; i++) {
      await db.insert(schema.projects).values({
        portfolioId: portfolio.id,
        ...projects[i],
        order: i,
      })
    }

    // Compétences
    const skills = SKILLS_BY_PROFESSION[u.profession] ?? []
    for (let i = 0; i < skills.length; i++) {
      await db.insert(schema.skills).values({
        portfolioId: portfolio.id,
        name: skills[i].name,
        level: skills[i].level,
        category: skills[i].category ?? null,
        order: i,
      })
    }

    // Expériences
    const experiences = EXPERIENCES_BY_PROFESSION[u.profession] ?? []
    for (let i = 0; i < experiences.length; i++) {
      await db.insert(schema.experiences).values({
        portfolioId: portfolio.id,
        ...experiences[i],
        order: i,
      })
    }

    // Formations
    const educationList = EDUCATION_BY_PROFESSION[u.profession] ?? []
    for (let i = 0; i < educationList.length; i++) {
      await db.insert(schema.education).values({
        portfolioId: portfolio.id,
        school: educationList[i].school,
        degree: educationList[i].degree,
        field: educationList[i].field,
        startDate: educationList[i].startDate,
        endDate: educationList[i].endDate,
        description: educationList[i].description ?? null,
        order: i,
      })
    }

    // Services
    if (u.hasServices) {
      const servicesList = SERVICES_BY_PROFESSION[u.profession] ?? []
      for (let i = 0; i < servicesList.length; i++) {
        await db.insert(schema.services).values({
          portfolioId: portfolio.id,
          title: servicesList[i].title,
          description: servicesList[i].description,
          price: servicesList[i].price,
          order: i,
        })
      }
    }

    // Analytics (visites simulées)
    const visitCount = randomBetween(25, 120)
    const countries = ["France", "Belgique", "Suisse", "Canada", "Maroc", "Sénégal"]
    for (let i = 0; i < visitCount; i++) {
      await db.insert(schema.analytics).values({
        portfolioId: portfolio.id,
        visitorIp: crypto.randomUUID(),
        country: countries[randomBetween(0, countries.length - 1)],
        visitedAt: randomDate(30),
      })
    }

    const edu = EDUCATION_BY_PROFESSION[u.profession]?.length ?? 0
    const svc = u.hasServices ? (SERVICES_BY_PROFESSION[u.profession]?.length ?? 0) : 0
    console.log(`   📁 /${u.username} — ${projects.length} projets · ${skills.length} skills · ${experiences.length} expériences · ${edu} formations · ${svc} services · ${visitCount} visites`)
  }

  console.log("\n✨ Seed terminé !\n")
  console.log("┌──────────────────────────────────────────────────────────────┐")
  console.log("│  IDENTIFIANTS DE CONNEXION                                   │")
  console.log("├──────────────────────────────────────────────────────────────┤")
  console.log("│  sophie@portflow.demo  →  Creative                           │")
  console.log("│  lucas@portflow.demo   →  Developer                          │")
  console.log("│  emma@portflow.demo    →  Business                           │")
  console.log("│  theo@portflow.demo    →  Artist                             │")
  console.log("│  camille@portflow.demo →  Minimal                            │")
  console.log("│                                                               │")
  console.log("│  Portfolios publics :                                         │")
  console.log("│  /sophie-martin  /lucas-bernard  /emma-rousseau              │")
  console.log("│  /theo-dupont    /camille-leroy                              │")
  console.log("└──────────────────────────────────────────────────────────────┘")

  console.log(`\nMot de passe des comptes créés pendant cette exécution : ${PASSWORD}`)

  await pool.end()
}

seed().catch((err) => {
  console.error("❌ Erreur seed :", err)
  process.exit(1)
})
