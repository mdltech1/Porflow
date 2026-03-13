/**
 * Seed script — npx tsx scripts/seed.ts
 * Crée des utilisateurs, portfolios, projets, compétences, expériences et analytics de démo.
 */

import "dotenv/config"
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

const PASSWORD_HASH = bcrypt.hashSync("Demo@1234", 10)

const USERS: Array<{
  name: string; email: string; profession: string; bio: string
  plan: string; role: string; template: string; username: string
  themeColor: string
}> = [
  {
    name: "Sophie Martin",
    email: "sophie@portflow.demo",
    profession: "Designer UX/UI",
    bio: "Designer passionnée par l'expérience utilisateur. Je transforme des idées complexes en interfaces simples et élégantes. 5 ans d'expérience dans le digital.",
    plan: "pro",
    role: "user",
    template: "creative",
    username: "sophie-martin",
    themeColor: "#DB2777",
  },
  {
    name: "Lucas Bernard",
    email: "lucas@portflow.demo",
    profession: "Développeur Full-Stack",
    bio: "Développeur passionné par React, Node.js et les architectures cloud. Je construis des applications web performantes et scalables.",
    plan: "pro",
    role: "user",
    template: "developer",
    username: "lucas-bernard",
    themeColor: "#10B981",
  },
  {
    name: "Emma Rousseau",
    email: "emma@portflow.demo",
    profession: "Consultante en stratégie",
    bio: "Consultante senior avec 8 ans d'expérience en transformation digitale et stratégie d'entreprise. Anciennement chez McKinsey.",
    plan: "business",
    role: "user",
    template: "business",
    username: "emma-rousseau",
    themeColor: "#1D4ED8",
  },
  {
    name: "Théo Dupont",
    email: "theo@portflow.demo",
    profession: "Photographe & Vidéaste",
    bio: "Photographe de mode et publicité basé à Paris. Mon travail a été publié dans Vogue, Elle et Marie Claire.",
    plan: "free",
    role: "user",
    template: "artist",
    username: "theo-dupont",
    themeColor: "#F59E0B",
  },
  {
    name: "Camille Leroy",
    email: "camille@portflow.demo",
    profession: "Ingénieure Data",
    bio: "Data Engineer spécialisée en machine learning et analyse de données. Je transforme les données en insights actionnables.",
    plan: "free",
    role: "user",
    template: "minimal",
    username: "camille-leroy",
    themeColor: "#7C3AED",
  },
]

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

const SKILLS_BY_PROFESSION: Record<string, Array<{ name: string; level: number }>> = {
  "Designer UX/UI": [
    { name: "Figma", level: 98 }, { name: "User Research", level: 90 },
    { name: "Prototyping", level: 92 }, { name: "Design System", level: 88 },
    { name: "Framer", level: 80 }, { name: "Adobe XD", level: 75 },
    { name: "HTML/CSS", level: 70 },
  ],
  "Développeur Full-Stack": [
    { name: "React / Next.js", level: 95 }, { name: "TypeScript", level: 92 },
    { name: "Node.js", level: 88 }, { name: "PostgreSQL", level: 85 },
    { name: "Docker", level: 80 }, { name: "AWS", level: 75 },
    { name: "GraphQL", level: 72 },
  ],
  "Consultante en stratégie": [
    { name: "Strategy", level: 96 }, { name: "Data Analysis", level: 88 },
    { name: "Excel / Sheets", level: 94 }, { name: "PowerPoint", level: 92 },
    { name: "Project Management", level: 90 }, { name: "SAP", level: 78 },
  ],
  "Photographe & Vidéaste": [
    { name: "Photographie", level: 98 }, { name: "Lightroom", level: 95 },
    { name: "Photoshop", level: 90 }, { name: "Vidéo", level: 88 },
    { name: "DaVinci Resolve", level: 85 }, { name: "Drone", level: 80 },
  ],
  "Ingénieure Data": [
    { name: "Python", level: 96 }, { name: "SQL", level: 92 },
    { name: "Machine Learning", level: 88 }, { name: "Spark", level: 85 },
    { name: "Kafka", level: 80 }, { name: "dbt", level: 78 },
    { name: "Kubernetes", level: 72 },
  ],
}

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

// ─── Seed ────────────────────────────────────────────────────────────────────

async function seed() {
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
      plan: u.plan,
      role: u.role,
      onboardingCompleted: true,
      createdAt: randomDate(60),
    }).returning()

    console.log(`✅ User créé : ${u.email}`)

    // Créer le portfolio
    const [portfolio] = await db.insert(schema.portfolios).values({
      userId: user.id,
      username: u.username,
      template: u.template,
      themeColor: u.themeColor,
      font: "inter",
      sectionsVisible: {
        projects: true, skills: true, experience: true, contact: true,
        education: false, services: false,
        order: ["projects", "skills", "experience", "contact"],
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

    // Analytics (visites simulées)
    const visitCount = u.plan === "business" ? 120 : u.plan === "pro" ? 60 : 25
    const countries = ["France", "Belgique", "Suisse", "Canada", "Maroc", "Sénégal"]
    for (let i = 0; i < visitCount; i++) {
      await db.insert(schema.analytics).values({
        portfolioId: portfolio.id,
        visitorIp: `${randomBetween(1, 255)}.${randomBetween(0, 255)}.${randomBetween(0, 255)}.${randomBetween(0, 255)}`,
        country: countries[randomBetween(0, countries.length - 1)],
        visitedAt: randomDate(30),
      })
    }

    console.log(`   📁 Portfolio /${u.username} — ${projects.length} projets, ${skills.length} skills, ${experiences.length} expériences, ${visitCount} visites`)
  }

  console.log("\n✨ Seed terminé !\n")
  console.log("┌─────────────────────────────────────────────────────────────┐")
  console.log("│  IDENTIFIANTS DE CONNEXION (mot de passe : Demo@1234)       │")
  console.log("├─────────────────────────────────────────────────────────────┤")
  console.log("│  sophie@portflow.demo  →  Creative  (Pro)                   │")
  console.log("│  lucas@portflow.demo   →  Developer (Pro)                   │")
  console.log("│  emma@portflow.demo    →  Business  (Business)              │")
  console.log("│  theo@portflow.demo    →  Artist    (Free)                  │")
  console.log("│  camille@portflow.demo →  Minimal   (Free)                  │")
  console.log("│                                                              │")
  console.log("│  Portfolios publics :                                        │")
  console.log("│  /sophie-martin  /lucas-bernard  /emma-rousseau             │")
  console.log("│  /theo-dupont    /camille-leroy                             │")
  console.log("└─────────────────────────────────────────────────────────────┘")

  await pool.end()
}

seed().catch((err) => {
  console.error("❌ Erreur seed :", err)
  process.exit(1)
})
