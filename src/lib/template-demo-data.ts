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
      { ...BASE_PROJECT, id: "p2", title: "Stratégie Go-to-Market — HealthTech", imageUrl: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80", technologies: ["Strategy", "Fundraising"], description: "Levée de fonds série A de 5,2 milliards FCFA.", order: 1 },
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

  consultant: {
    user: {
      id: "6", name: "Marc Fontaine", email: "marc@example.com",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200&q=80",
      profession: "Consultant Indépendant", bio: "J'accompagne les PME dans leur croissance. 12 ans d'expérience en stratégie d'entreprise et développement commercial.",
      emailVerified: null, passwordHash: null, plan: "pro", role: "user",
      onboardingCompleted: true, createdAt: new Date("2025-01-01"),
      planInterval: null, stripeCustomerId: null, stripeSubscriptionId: null,
      stripePriceId: null, stripeCurrentPeriodEnd: null,
    },
    portfolio: { ...BASE_PORTFOLIO, template: "consultant", themeColor: "#4F46E5" },
    projects: [
      { ...BASE_PROJECT, id: "p1", title: "Restructuration commerciale — PME Tech", imageUrl: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80", technologies: ["CRM", "Stratégie"], description: "+45% de CA en 12 mois après refonte de l'équipe commerciale." },
      { ...BASE_PROJECT, id: "p2", title: "Levée de fonds — SaaS RH", imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80", technologies: ["Fundraising", "Pitch"], description: "Accompagnement d'une série A à 3,5M€.", order: 1 },
      { ...BASE_PROJECT, id: "p3", title: "Plan export — Secteur agroalimentaire", imageUrl: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80", technologies: ["Export", "International"], description: "Ouverture de 3 marchés européens.", order: 2 },
    ],
    skills: [
      { ...BASE_SKILL, id: "s1", name: "Stratégie", level: 95 },
      { ...BASE_SKILL, id: "s2", name: "Développement commercial", level: 92 },
      { ...BASE_SKILL, id: "s3", name: "Gestion de projet", level: 88 },
      { ...BASE_SKILL, id: "s4", name: "Finance", level: 80 },
    ],
    experiences: [
      { ...BASE_EXP, id: "e1", company: "Indépendant", role: "Consultant Senior", startDate: "2018", description: "Accompagnement de 40+ entreprises." },
      { ...BASE_EXP, id: "e2", company: "Deloitte", role: "Manager", startDate: "2012", endDate: "2018" },
    ],
    education: [], services: [],
  },

  founder: {
    user: {
      id: "7", name: "Alex Chen", email: "alex@example.com",
      image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=200&q=80",
      profession: "Founder & CEO", bio: "Serial entrepreneur. J'ai fondé 3 startups, dont une revendue à un grand groupe tech. Passionné de produit et de growth.",
      emailVerified: null, passwordHash: null, plan: "pro", role: "user",
      onboardingCompleted: true, createdAt: new Date("2025-01-01"),
      planInterval: null, stripeCustomerId: null, stripeSubscriptionId: null,
      stripePriceId: null, stripeCurrentPeriodEnd: null,
    },
    portfolio: { ...BASE_PORTFOLIO, template: "founder", themeColor: "#10B981" },
    projects: [
      { ...BASE_PROJECT, id: "p1", title: "NexusAI — Acquisition pour 5,2 milliards FCFA", imageUrl: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=800&q=80", technologies: ["AI", "SaaS", "B2B"], description: "Plateforme d'IA générative pour les équipes support. 200+ clients entreprises." },
      { ...BASE_PROJECT, id: "p2", title: "FlowCommerce — 0 à 655M FCFA ARR", imageUrl: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80", technologies: ["E-commerce", "Marketplace"], description: "Marketplace B2B atteignant 655M FCFA ARR en 18 mois.", order: 1 },
      { ...BASE_PROJECT, id: "p3", title: "GrowthOS — SaaS Marketing", imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80", technologies: ["Growth", "Analytics"], description: "2 500 utilisateurs, revendu en 2023.", order: 2 },
    ],
    skills: [
      { ...BASE_SKILL, id: "s1", name: "Product Management", level: 95 },
      { ...BASE_SKILL, id: "s2", name: "Growth Hacking", level: 92 },
      { ...BASE_SKILL, id: "s3", name: "Fundraising", level: 88 },
      { ...BASE_SKILL, id: "s4", name: "Leadership", level: 90 },
    ],
    experiences: [
      { ...BASE_EXP, id: "e1", company: "NexusAI", role: "Founder & CEO", startDate: "2021", description: "De l'idée à l'acquisition. 12 employés, 5,2 milliards FCFA." },
      { ...BASE_EXP, id: "e2", company: "Y Combinator", role: "Alumni W20", startDate: "2020", endDate: "2021" },
    ],
    education: [], services: [],
  },

  photographer: {
    user: {
      id: "8", name: "Nina Völker", email: "nina@example.com",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80",
      profession: "Photographe Fine Art", bio: "Mes photographies explorent la frontière entre réel et onirique. Exposée dans 12 pays, publiée dans National Geographic.",
      emailVerified: null, passwordHash: null, plan: "pro", role: "user",
      onboardingCompleted: true, createdAt: new Date("2025-01-01"),
      planInterval: null, stripeCustomerId: null, stripeSubscriptionId: null,
      stripePriceId: null, stripeCurrentPeriodEnd: null,
    },
    portfolio: { ...BASE_PORTFOLIO, template: "photographer", themeColor: "#E5E7EB" },
    projects: [
      { ...BASE_PROJECT, id: "p1", title: "Série — Territoires Oubliés", imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80", technologies: ["Fine Art", "Medium Format"], description: "50 photographies. Exposées au Musée d'Art Moderne." },
      { ...BASE_PROJECT, id: "p2", title: "National Geographic — Arctique", imageUrl: "https://images.unsplash.com/photo-1454789548928-9efd52dc4031?w=800&q=80", technologies: ["Reportage", "Nature"], description: "Reportage 6 semaines sur la fonte des glaces.", order: 1 },
      { ...BASE_PROJECT, id: "p3", title: "Mode — Paris Fashion Week", imageUrl: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=800&q=80", technologies: ["Fashion", "Studio"], description: "Backstage et défilés pour 8 maisons de couture.", order: 2 },
      { ...BASE_PROJECT, id: "p4", title: "Architecture — Tokyo by Night", imageUrl: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&q=80", technologies: ["Architecture", "Long Exposure"], order: 3 },
    ],
    skills: [
      { ...BASE_SKILL, id: "s1", name: "Photographie", level: 99 },
      { ...BASE_SKILL, id: "s2", name: "Retouche", level: 95 },
      { ...BASE_SKILL, id: "s3", name: "Lumière studio", level: 92 },
      { ...BASE_SKILL, id: "s4", name: "Medium Format", level: 88 },
    ],
    experiences: [
      { ...BASE_EXP, id: "e1", company: "National Geographic", role: "Photographe", startDate: "2020", description: "Reportages pour l'édition internationale." },
      { ...BASE_EXP, id: "e2", company: "Magnum Photos", role: "Photographe Associé", startDate: "2017", endDate: "2020" },
    ],
    education: [], services: [],
  },

  academic: {
    user: {
      id: "9", name: "Dr. Claire Moreau", email: "claire@example.com",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&q=80",
      profession: "Maître de Conférences — Informatique", bio: "Chercheuse en intelligence artificielle et traitement du langage naturel. 40+ publications internationales, citation H-index 18.",
      emailVerified: null, passwordHash: null, plan: "pro", role: "user",
      onboardingCompleted: true, createdAt: new Date("2025-01-01"),
      planInterval: null, stripeCustomerId: null, stripeSubscriptionId: null,
      stripePriceId: null, stripeCurrentPeriodEnd: null,
    },
    portfolio: { ...BASE_PORTFOLIO, template: "academic", themeColor: "#1E3A5F" },
    projects: [
      { ...BASE_PROJECT, id: "p1", title: "LinguaBench: Benchmark NLP multilingue", imageUrl: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=800&q=80", technologies: ["Python", "HuggingFace", "BERT"], description: "Évaluation de 15 LLMs sur 30 langues. 200+ citations.", link: "https://arxiv.org" },
      { ...BASE_PROJECT, id: "p2", title: "SentimentGraph — Analyse de sentiment", imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80", technologies: ["Graph Neural Networks", "PyTorch"], description: "Meilleur papier EMNLP 2023.", order: 1, link: "https://arxiv.org" },
      { ...BASE_PROJECT, id: "p3", title: "Corpus FrenchNLP — 10B tokens", imageUrl: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800&q=80", technologies: ["Data", "NLP"], description: "Premier corpus NLP francophone open-source de grande échelle.", order: 2 },
    ],
    skills: [
      { ...BASE_SKILL, id: "s1", name: "Machine Learning", level: 96 },
      { ...BASE_SKILL, id: "s2", name: "NLP", level: 98 },
      { ...BASE_SKILL, id: "s3", name: "Python", level: 92 },
      { ...BASE_SKILL, id: "s4", name: "Recherche", level: 95 },
    ],
    experiences: [
      { ...BASE_EXP, id: "e1", company: "Université Paris-Saclay", role: "Maître de Conférences", startDate: "2019", description: "Cours de ML et NLP. Responsable du labo LIFO." },
      { ...BASE_EXP, id: "e2", company: "INRIA", role: "Chercheuse Post-doc", startDate: "2017", endDate: "2019" },
    ],
    education: [
      { portfolioId: "demo", id: "edu1", school: "ENS Paris", degree: "Doctorat en Informatique", field: "NLP & Deep Learning", startDate: "2014", endDate: "2017", description: null, order: 0 },
    ],
    services: [],
  },

  video: {
    user: {
      id: "10", name: "Karim Diallo", email: "karim@example.com",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80",
      profession: "Créateur de Contenu & Réalisateur", bio: "1,2M abonnés YouTube. Je crée des documentaires et du contenu éducatif sur la tech et l'entrepreneuriat.",
      emailVerified: null, passwordHash: null, plan: "pro", role: "user",
      onboardingCompleted: true, createdAt: new Date("2025-01-01"),
      planInterval: null, stripeCustomerId: null, stripeSubscriptionId: null,
      stripePriceId: null, stripeCurrentPeriodEnd: null,
    },
    portfolio: { ...BASE_PORTFOLIO, template: "video", themeColor: "#EF4444" },
    projects: [
      { ...BASE_PROJECT, id: "p1", title: "Comment j'ai lancé une startup en 30 jours", imageUrl: "https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg", technologies: ["YouTube", "Vlog"], description: "4,2M de vues · 98K likes. Ma vidéo la plus vue.", link: "https://youtube.com" },
      { ...BASE_PROJECT, id: "p2", title: "Documentaire — Silicon Valley", imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80", technologies: ["Documentaire", "Tech"], description: "3 semaines d'immersion. 1,8M de vues.", order: 1, link: "https://youtube.com" },
      { ...BASE_PROJECT, id: "p3", title: "Series — L'IA expliquée simplement", imageUrl: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=800&q=80", technologies: ["Éducatif", "IA"], description: "10 épisodes · 800K vues cumulées.", order: 2, link: "https://youtube.com" },
    ],
    skills: [
      { ...BASE_SKILL, id: "s1", name: "Réalisation", level: 95 },
      { ...BASE_SKILL, id: "s2", name: "Montage Premiere", level: 92 },
      { ...BASE_SKILL, id: "s3", name: "Storytelling", level: 98 },
      { ...BASE_SKILL, id: "s4", name: "After Effects", level: 80 },
    ],
    experiences: [
      { ...BASE_EXP, id: "e1", company: "YouTube", role: "Créateur — 1,2M abonnés", startDate: "2020", description: "Contenu tech et entrepreneuriat. 50M+ vues total." },
      { ...BASE_EXP, id: "e2", company: "France Télévisions", role: "Réalisateur Junior", startDate: "2018", endDate: "2020" },
    ],
    education: [], services: [],
  },

  designer: {
    user: {
      id: "11", name: "Léa Moretti", email: "lea@example.com",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&q=80",
      profession: "Product Designer", bio: "Je conçois des produits numériques qui combinent esthétique et performance. Spécialiste bento grids et design systems.",
      emailVerified: null, passwordHash: null, plan: "pro", role: "user",
      onboardingCompleted: true, createdAt: new Date("2025-01-01"),
      planInterval: null, stripeCustomerId: null, stripeSubscriptionId: null,
      stripePriceId: null, stripeCurrentPeriodEnd: null,
    },
    portfolio: { ...BASE_PORTFOLIO, template: "designer", themeColor: "#7C3AED" },
    projects: [
      { ...BASE_PROJECT, id: "p1", title: "Redesign — App Bancaire Lydia", imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80", technologies: ["Figma", "Motion Design"], description: "+28% NPS après la refonte. Meilleur app finance App Store FR." },
      { ...BASE_PROJECT, id: "p2", title: "Design System — Qonto", imageUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&q=80", technologies: ["Figma", "React", "Tokens"], description: "300+ composants, adopté par 80+ designers.", order: 1 },
      { ...BASE_PROJECT, id: "p3", title: "Brand Identity — ClimateTech", imageUrl: "https://images.unsplash.com/photo-1558655146-d09347e92766?w=800&q=80", technologies: ["Branding", "Illustration"], description: "Identité complète pour une startup GreenTech série A.", order: 2 },
    ],
    skills: [
      { ...BASE_SKILL, id: "s1", name: "Figma", level: 99 },
      { ...BASE_SKILL, id: "s2", name: "Design System", level: 95 },
      { ...BASE_SKILL, id: "s3", name: "Motion Design", level: 85 },
      { ...BASE_SKILL, id: "s4", name: "React", level: 75 },
    ],
    experiences: [
      { ...BASE_EXP, id: "e1", company: "Qonto", role: "Senior Product Designer", startDate: "2022", description: "Design system & mobile app pour 500K+ clients." },
      { ...BASE_EXP, id: "e2", company: "Dribbble", role: "Top Designer", startDate: "2019", endDate: "2022" },
    ],
    education: [], services: [],
  },

  agency: {
    user: {
      id: "12", name: "Studio Nova", email: "nova@example.com",
      image: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=200&q=80",
      profession: "Agence Créative Digitale", bio: "Nous créons des expériences numériques mémorables pour des marques ambitieuses. Design, tech et stratégie sous un même toit.",
      emailVerified: null, passwordHash: null, plan: "pro", role: "user",
      onboardingCompleted: true, createdAt: new Date("2025-01-01"),
      planInterval: null, stripeCustomerId: null, stripeSubscriptionId: null,
      stripePriceId: null, stripeCurrentPeriodEnd: null,
    },
    portfolio: { ...BASE_PORTFOLIO, template: "agency", themeColor: "#000000" },
    projects: [
      { ...BASE_PROJECT, id: "p1", title: "Hermès — Refonte Site E-commerce", imageUrl: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&q=80", technologies: ["Next.js", "Shopify", "Three.js"], description: "Expérience 3D immersive. +62% de conversion mobile." },
      { ...BASE_PROJECT, id: "p2", title: "Renault — Campagne Lancement EV", imageUrl: "https://images.unsplash.com/photo-1593941707882-a5bba53a0d6a?w=800&q=80", technologies: ["Motion", "WebGL"], description: "Campagne interactive vue 18M fois en 3 jours.", order: 1 },
      { ...BASE_PROJECT, id: "p3", title: "Deezer — App Mobile Redesign", imageUrl: "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=800&q=80", technologies: ["UX", "iOS", "Android"], description: "Refonte totale. 4,9/5 sur l'App Store.", order: 2 },
    ],
    skills: [
      { ...BASE_SKILL, id: "s1", name: "Direction Créative", level: 98 },
      { ...BASE_SKILL, id: "s2", name: "Design UX/UI", level: 95 },
      { ...BASE_SKILL, id: "s3", name: "Développement Web", level: 90 },
      { ...BASE_SKILL, id: "s4", name: "Stratégie Digitale", level: 92 },
    ],
    experiences: [
      { ...BASE_EXP, id: "e1", company: "Studio Nova", role: "Fondateur & Directeur Créatif", startDate: "2018", description: "Agence de 15 personnes. 80+ projets livrés pour des marques du CAC 40." },
    ],
    education: [], services: [],
  },
}
