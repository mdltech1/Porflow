/**
 * Données de démo réalistes pour les previews de templates sur la landing page.
 * Chaque profil correspond au template qu'il illustre.
 */

import type { PortfolioData } from "@/db/schema"

const BASE_PORTFOLIO = {
  id: "demo",
  userId: "demo",
  username: "demo",
  font: "inter",
  sectionsVisible: {
    projects: true, skills: true, experience: true, contact: true,
    education: false, services: false,
    order: ["projects", "skills", "experience", "contact"],
    titles: {},
  },
  designOptions: { fontSize: "md", textAlign: "left", spacing: "normal", borderRadius: "rounded", showDividers: true, projectsLayout: "grid-2", skillsDisplay: "tags", animSpeed: "full" } as const,
  isPublished: true,
  customDomain: null,
  createdAt: new Date("2025-01-01"),
  updatedAt: new Date("2025-01-01"),
}

const BASE_PROJECT = {
  portfolioId: "demo",
  description: null,
  imageUrl: null,
  link: null,
  technologies: [],
  order: 0,
  createdAt: new Date("2025-01-01"),
}

const BASE_SKILL = { portfolioId: "demo", category: null, order: 0 }
const BASE_EXP = { portfolioId: "demo", endDate: null, description: null, order: 0 }


export const DEMO_DATA: Record<string, PortfolioData> = {
  minimal: {
    user: {
      id: "1", name: "Camille Leroy", email: "camille@example.com",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&q=80",
      profession: "Ingénieure Data & ML", bio: "Je transforme les données en insights actionnables. Spécialisée en machine learning et pipelines de données à grande échelle.",
      emailVerified: null, passwordHash: null, plan: "pro", role: "user",
      onboardingCompleted: true, createdAt: new Date("2025-01-01"),
      planInterval: null, stripeCustomerId: null, stripeSubscriptionId: null,
      stripePriceId: null, stripeCurrentPeriodEnd: null,
    },
    portfolio: { ...BASE_PORTFOLIO, template: "minimal", themeColor: "#7C3AED" },
    projects: [
      { ...BASE_PROJECT, id: "p1", title: "Pipeline ML — Prédiction churn", imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80", technologies: ["Python", "scikit-learn", "Airflow"], description: "Modèle de prédiction du churn client. Précision 94%, réduction du churn de 23%.", link: "https://github.com" },
      { ...BASE_PROJECT, id: "p2", title: "Dashboard IoT temps réel", imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80", technologies: ["Kafka", "Spark", "Grafana"], description: "Monitoring de 10 000 capteurs industriels. 50 000 événements/seconde.", order: 1 },
      { ...BASE_PROJECT, id: "p3", title: "API NLP — Analyse sentiments", imageUrl: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=800&q=80", technologies: ["PyTorch", "FastAPI", "Docker"], description: "99ms de latence P95, déployé sur 200M+ avis.", link: "https://github.com", order: 2 },
    ],
    skills: [
      { ...BASE_SKILL, id: "s1", name: "Python", level: 96 },
      { ...BASE_SKILL, id: "s2", name: "Machine Learning", level: 88 },
      { ...BASE_SKILL, id: "s3", name: "SQL", level: 92 },
      { ...BASE_SKILL, id: "s4", name: "Spark", level: 85 },
      { ...BASE_SKILL, id: "s5", name: "Kubernetes", level: 72 },
      { ...BASE_SKILL, id: "s6", name: "dbt", level: 78 },
    ],
    experiences: [
      { ...BASE_EXP, id: "e1", company: "Dataiku", role: "Senior Data Engineer", startDate: "2022", description: "Architecture de pipelines ML. 10TB+ de données par jour." },
      { ...BASE_EXP, id: "e2", company: "BlaBlaCar", role: "Data Engineer", startDate: "2020", endDate: "2022", description: "Pipelines de données pour les équipes produit et marketing." },
    ],
    education: [],
    services: [],
  },

  creative: {
    user: {
      id: "2", name: "Sophie Martin", email: "sophie@example.com",
      image: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=200&q=80",
      profession: "Designer UX/UI", bio: "Je transforme des idées complexes en interfaces élégantes. 5 ans d'expérience dans le digital.",
      emailVerified: null, passwordHash: null, plan: "pro", role: "user",
      onboardingCompleted: true, createdAt: new Date("2025-01-01"),
      planInterval: null, stripeCustomerId: null, stripeSubscriptionId: null,
      stripePriceId: null, stripeCurrentPeriodEnd: null,
    },
    portfolio: { ...BASE_PORTFOLIO, template: "creative", themeColor: "#DB2777" },
    projects: [
      { ...BASE_PROJECT, id: "p1", title: "Refonte Airbnb Mobile", imageUrl: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80", technologies: ["Figma", "Prototyping"], description: "Redesign complet de l'app mobile. +32% de taux de réservation.", link: "#" },
      { ...BASE_PROJECT, id: "p2", title: "Design System — Sanofi", imageUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&q=80", technologies: ["Figma", "Storybook"], description: "200+ composants documentés pour le groupe pharmaceutique.", order: 1 },
      { ...BASE_PROJECT, id: "p3", title: "App Fintech — BudgetAI", imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80", technologies: ["Figma", "Framer", "AI/UX"], description: "Interface conversationnelle pour gérer ses finances sans effort.", order: 2 },
    ],
    skills: [
      { ...BASE_SKILL, id: "s1", name: "Figma", level: 98 },
      { ...BASE_SKILL, id: "s2", name: "User Research", level: 90 },
      { ...BASE_SKILL, id: "s3", name: "Prototyping", level: 92 },
      { ...BASE_SKILL, id: "s4", name: "Design System", level: 88 },
      { ...BASE_SKILL, id: "s5", name: "Framer", level: 80 },
    ],
    experiences: [
      { ...BASE_EXP, id: "e1", company: "Spotify", role: "Senior UX Designer", startDate: "2022", description: "Design de l'interface mobile pour 400M+ utilisateurs." },
      { ...BASE_EXP, id: "e2", company: "Ubisoft", role: "Product Designer", startDate: "2020", endDate: "2022" },
    ],
    education: [],
    services: [],
  },

  business: {
    user: {
      id: "3", name: "Emma Rousseau", email: "emma@example.com",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&q=80",
      profession: "Consultante en stratégie", bio: "Senior consultant avec 8 ans d'expérience en transformation digitale. Anciennement chez McKinsey.",
      emailVerified: null, passwordHash: null, plan: "business", role: "user",
      onboardingCompleted: true, createdAt: new Date("2025-01-01"),
      planInterval: null, stripeCustomerId: null, stripeSubscriptionId: null,
      stripePriceId: null, stripeCurrentPeriodEnd: null,
    },
    portfolio: { ...BASE_PORTFOLIO, template: "business", themeColor: "#1D4ED8" },
    projects: [
      { ...BASE_PROJECT, id: "p1", title: "Transformation Digitale — Crédit Agricole", imageUrl: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80", technologies: ["Change Management", "Azure", "PMO"], description: "3 000 collaborateurs accompagnés. ROI de 240% en 18 mois.", link: "#" },
      { ...BASE_PROJECT, id: "p2", title: "Stratégie Go-to-Market — HealthTech", imageUrl: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80", technologies: ["Strategy", "Fundraising"], description: "Levée de fonds série A de 8M€.", order: 1 },
      { ...BASE_PROJECT, id: "p3", title: "Optimisation Supply Chain — L'Oréal", imageUrl: "https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?w=800&q=80", technologies: ["Supply Chain", "SAP"], description: "Réduction des coûts logistiques de 18%.", order: 2 },
    ],
    skills: [
      { ...BASE_SKILL, id: "s1", name: "Strategy", level: 96 },
      { ...BASE_SKILL, id: "s2", name: "Data Analysis", level: 88 },
      { ...BASE_SKILL, id: "s3", name: "Project Management", level: 90 },
      { ...BASE_SKILL, id: "s4", name: "Excel / PowerPoint", level: 94 },
    ],
    experiences: [
      { ...BASE_EXP, id: "e1", company: "McKinsey & Company", role: "Senior Consultant", startDate: "2020", description: "Transformation digitale pour des entreprises du CAC 40." },
      { ...BASE_EXP, id: "e2", company: "BCG", role: "Consultant", startDate: "2018", endDate: "2020" },
    ],
    education: [],
    services: [],
  },

  developer: {
    user: {
      id: "4", name: "Lucas Bernard", email: "lucas@example.com",
      image: "https://images.unsplash.com/photo-1607990281513-2c110a25bd8c?w=200&q=80",
      profession: "Développeur Full-Stack", bio: "Passionné par React, Node.js et les architectures cloud. Je construis des applications web performantes et scalables.",
      emailVerified: null, passwordHash: null, plan: "pro", role: "user",
      onboardingCompleted: true, createdAt: new Date("2025-01-01"),
      planInterval: null, stripeCustomerId: null, stripeSubscriptionId: null,
      stripePriceId: null, stripeCurrentPeriodEnd: null,
    },
    portfolio: { ...BASE_PORTFOLIO, template: "developer", themeColor: "#10B981" },
    projects: [
      { ...BASE_PROJECT, id: "p1", title: "Portflow", imageUrl: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80", technologies: ["Next.js", "TypeScript", "PostgreSQL"], description: "SaaS de création de portfolios. +2000 utilisateurs en 3 mois.", link: "https://github.com" },
      { ...BASE_PROJECT, id: "p2", title: "OpenMetrics", imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80", technologies: ["React", "Go", "ClickHouse"], description: "Dashboard analytics open-source pour les développeurs.", link: "https://github.com", order: 1 },
      { ...BASE_PROJECT, id: "p3", title: "CLI DevHelper", imageUrl: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=800&q=80", technologies: ["Node.js", "TypeScript"], description: "500+ stars GitHub. Automatise les tâches répétitives.", link: "https://github.com", order: 2 },
    ],
    skills: [
      { ...BASE_SKILL, id: "s1", name: "React / Next.js", level: 95 },
      { ...BASE_SKILL, id: "s2", name: "TypeScript", level: 92 },
      { ...BASE_SKILL, id: "s3", name: "Node.js", level: 88 },
      { ...BASE_SKILL, id: "s4", name: "PostgreSQL", level: 85 },
      { ...BASE_SKILL, id: "s5", name: "Docker", level: 80 },
      { ...BASE_SKILL, id: "s6", name: "AWS", level: 75 },
    ],
    experiences: [
      { ...BASE_EXP, id: "e1", company: "Vercel", role: "Software Engineer", startDate: "2023", description: "Nouvelles features pour la plateforme cloud. Stack : Next.js, Go, Rust." },
      { ...BASE_EXP, id: "e2", company: "Doctolib", role: "Full-Stack Developer", startDate: "2021", endDate: "2023" },
    ],
    education: [],
    services: [],
  },

  artist: {
    user: {
      id: "5", name: "Théo Dupont", email: "theo@example.com",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80",
      profession: "Photographe & Vidéaste", bio: "Photographie de mode et publicité basé à Paris. Mes travaux ont été publiés dans Vogue, Elle et Marie Claire.",
      emailVerified: null, passwordHash: null, plan: "free", role: "user",
      onboardingCompleted: true, createdAt: new Date("2025-01-01"),
      planInterval: null, stripeCustomerId: null, stripeSubscriptionId: null,
      stripePriceId: null, stripeCurrentPeriodEnd: null,
    },
    portfolio: { ...BASE_PORTFOLIO, template: "artist", themeColor: "#F59E0B" },
    projects: [
      { ...BASE_PROJECT, id: "p1", title: "Campaign — Chanel N°5", imageUrl: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&q=80", technologies: ["Fashion", "Studio"], description: "Campagne pour le lancement de la nouvelle collection Chanel." },
      { ...BASE_PROJECT, id: "p2", title: "Documentaire — La Seine", imageUrl: "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=800&q=80", technologies: ["Cinéma", "Drone"], description: "Sélectionné au Festival de Clermont-Ferrand.", order: 1 },
      { ...BASE_PROJECT, id: "p3", title: "Portrait Series — Les Invisibles", imageUrl: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=800&q=80", technologies: ["Portrait", "Analog"], description: "Exposition au Palais de Tokyo en 2023.", order: 2 },
      { ...BASE_PROJECT, id: "p4", title: "Editorial — Elle Magazine", imageUrl: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=800&q=80", technologies: ["Editorial", "Post-production"], order: 3 },
    ],
    skills: [
      { ...BASE_SKILL, id: "s1", name: "Photographie", level: 98 },
      { ...BASE_SKILL, id: "s2", name: "Lightroom", level: 95 },
      { ...BASE_SKILL, id: "s3", name: "Photoshop", level: 90 },
      { ...BASE_SKILL, id: "s4", name: "Vidéo", level: 88 },
      { ...BASE_SKILL, id: "s5", name: "Drone", level: 80 },
    ],
    experiences: [
      { ...BASE_EXP, id: "e1", company: "Vogue France", role: "Photographe Senior", startDate: "2021", description: "Éditoriaux mode et beauté pour les éditions print et digitale." },
      { ...BASE_EXP, id: "e2", company: "Publicis", role: "Photographe Publicité", startDate: "2018", endDate: "2021" },
    ],
    education: [],
    services: [],
  },
}
