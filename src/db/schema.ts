import {
  pgTable,
  text,
  timestamp,
  boolean,
  integer,
  jsonb,
  primaryKey,
  index,
} from "drizzle-orm/pg-core"
import type { AdapterAccountType } from "next-auth/adapters"

// ──────────────────────────────────────────────
// Auth.js adapter tables
// ──────────────────────────────────────────────

export const users = pgTable("users", {
  id: text("id")
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  name: text("name"),
  email: text("email").unique(),
  emailVerified: timestamp("email_verified", { mode: "date" }),
  image: text("image"),
  passwordHash: text("password_hash"),
  bio: text("bio"),
  profession: text("profession"),
  // Hérité de l'ancienne offre payante : plus utilisé, conservé pour ne pas perdre de données.
  plan: text("plan").notNull().default("free"),
  planInterval: text("plan_interval"),
  subscriptionEndsAt: timestamp("subscription_ends_at", { mode: "date" }),
  role: text("role").notNull().default("user"), // user | admin
  onboardingCompleted: boolean("onboarding_completed").notNull().default(false),
  aiUsage: jsonb("ai_usage").$type<{ bioDate?: string; bioCount?: number }>(),
  // Incrémenté pour révoquer toutes les sessions JWT du compte
  sessionVersion: integer("session_version").notNull().default(0),
  createdAt: timestamp("created_at", { mode: "date" }).notNull().defaultNow(),
})

export const accounts = pgTable(
  "accounts",
  {
    userId: text("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    type: text("type").$type<AdapterAccountType>().notNull(),
    provider: text("provider").notNull(),
    providerAccountId: text("provider_account_id").notNull(),
    refresh_token: text("refresh_token"),
    access_token: text("access_token"),
    expires_at: integer("expires_at"),
    token_type: text("token_type"),
    scope: text("scope"),
    id_token: text("id_token"),
    session_state: text("session_state"),
  },
  (account) => [
    primaryKey({
      columns: [account.provider, account.providerAccountId],
    }),
    index("accounts_user_id_idx").on(account.userId),
  ]
)

export const sessions = pgTable("sessions", {
  sessionToken: text("session_token").primaryKey(),
  userId: text("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  expires: timestamp("expires", { mode: "date" }).notNull(),
}, (t) => [index("sessions_user_id_idx").on(t.userId)])

export const verificationTokens = pgTable(
  "verification_tokens",
  {
    identifier: text("identifier").notNull(),
    token: text("token").notNull(),
    expires: timestamp("expires", { mode: "date" }).notNull(),
  },
  (vt) => [primaryKey({ columns: [vt.identifier, vt.token] })]
)

// ──────────────────────────────────────────────
// Portflow domain tables
// ──────────────────────────────────────────────

export const portfolios = pgTable("portfolios", {
  id: text("id")
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  userId: text("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  username: text("username").unique().notNull(),
  template: text("template").notNull().default("minimal"), // minimal | creative | business | developer | artist
  themeColor: text("theme_color").notNull().default("#4F46E5"),
  font: text("font").notNull().default("inter"), // inter | poppins | outfit
  sectionsVisible: jsonb("sections_visible")
    .$type<{
      projects: boolean
      skills: boolean
      experience: boolean
      contact: boolean
      education: boolean
      services: boolean
      order: string[]
      titles: Record<string, string>
    }>()
    .notNull()
    .default({
      projects: true, skills: true, experience: true, contact: true,
      education: false, services: false,
      order: ["projects", "skills", "experience", "contact"],
      titles: {},
    }),
  designOptions: jsonb("design_options")
    .$type<{
      fontSize: "sm" | "md" | "lg"
      textAlign: "left" | "center" | "right"
      spacing: "compact" | "normal" | "spacious"
      borderRadius: "sharp" | "rounded" | "pill"
      showDividers: boolean
      projectsLayout: "list" | "grid-2" | "grid-3"
      skillsDisplay: "bars" | "tags" | "grid"
      animSpeed: "none" | "subtle" | "full"
    }>()
    .notNull()
    .default({
      fontSize: "md",
      textAlign: "left",
      spacing: "normal",
      borderRadius: "rounded",
      showDividers: true,
      projectsLayout: "grid-2",
      skillsDisplay: "tags",
      animSpeed: "full",
    }),
  isPublished: boolean("is_published").notNull().default(false),
  customDomain: text("custom_domain"),
  createdAt: timestamp("created_at", { mode: "date" }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { mode: "date" }).notNull().defaultNow(),
}, (t) => [index("portfolios_user_id_idx").on(t.userId)])

export const projects = pgTable("projects", {
  id: text("id")
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  portfolioId: text("portfolio_id")
    .notNull()
    .references(() => portfolios.id, { onDelete: "cascade" }),
  title: text("title").notNull(),
  description: text("description"),
  imageUrl: text("image_url"),
  link: text("link"),
  technologies: text("technologies").array().notNull().default([]),
  order: integer("order").notNull().default(0),
  createdAt: timestamp("created_at", { mode: "date" }).notNull().defaultNow(),
}, (t) => [index("projects_portfolio_order_idx").on(t.portfolioId, t.order)])

export const skills = pgTable("skills", {
  id: text("id")
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  portfolioId: text("portfolio_id")
    .notNull()
    .references(() => portfolios.id, { onDelete: "cascade" }),
  name: text("name").notNull(),
  level: integer("level").notNull().default(80), // 0-100
  category: text("category"),
  order: integer("order").notNull().default(0),
}, (t) => [index("skills_portfolio_order_idx").on(t.portfolioId, t.order)])

export const experiences = pgTable("experiences", {
  id: text("id")
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  portfolioId: text("portfolio_id")
    .notNull()
    .references(() => portfolios.id, { onDelete: "cascade" }),
  company: text("company").notNull(),
  role: text("role").notNull(),
  startDate: text("start_date").notNull(),
  endDate: text("end_date"), // null = présent
  description: text("description"),
  order: integer("order").notNull().default(0),
}, (t) => [index("experiences_portfolio_order_idx").on(t.portfolioId, t.order)])

export const education = pgTable("education", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  portfolioId: text("portfolio_id").notNull().references(() => portfolios.id, { onDelete: "cascade" }),
  school: text("school").notNull(),
  degree: text("degree").notNull(),
  field: text("field"),
  startDate: text("start_date").notNull(),
  endDate: text("end_date"),
  description: text("description"),
  order: integer("order").notNull().default(0),
}, (t) => [index("education_portfolio_order_idx").on(t.portfolioId, t.order)])

export const services = pgTable("services", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  portfolioId: text("portfolio_id").notNull().references(() => portfolios.id, { onDelete: "cascade" }),
  title: text("title").notNull(),
  description: text("description"),
  price: text("price"),
  order: integer("order").notNull().default(0),
}, (t) => [index("services_portfolio_order_idx").on(t.portfolioId, t.order)])

export const contactMessages = pgTable("contact_messages", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  portfolioId: text("portfolio_id").notNull().references(() => portfolios.id, { onDelete: "cascade" }),
  senderName: text("sender_name").notNull(),
  senderEmail: text("sender_email").notNull(),
  message: text("message").notNull(),
  isRead: boolean("is_read").notNull().default(false),
  createdAt: timestamp("created_at", { mode: "date" }).notNull().defaultNow(),
}, (t) => [index("contact_messages_portfolio_created_idx").on(t.portfolioId, t.createdAt)])

export const passwordResets = pgTable("password_resets", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  userId: text("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  token: text("token").notNull().unique(), // SHA-256 du jeton envoyé par email
  expiresAt: timestamp("expires_at", { mode: "date" }).notNull(),
  createdAt: timestamp("created_at", { mode: "date" }).notNull().defaultNow(),
}, (t) => [index("password_resets_user_id_idx").on(t.userId)])

export const analytics = pgTable("analytics", {
  id: text("id")
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  portfolioId: text("portfolio_id")
    .notNull()
    .references(() => portfolios.id, { onDelete: "cascade" }),
  visitorIp: text("visitor_ip"), // empreinte HMAC, jamais l'adresse en clair
  country: text("country"),
  userAgent: text("user_agent"),
  visitedAt: timestamp("visited_at", { mode: "date" }).notNull().defaultNow(),
}, (t) => [index("analytics_portfolio_visited_idx").on(t.portfolioId, t.visitedAt)])

export const rateLimits = pgTable("rate_limits", {
  key: text("key").primaryKey(),
  count: integer("count").notNull(),
  resetAt: timestamp("reset_at", { mode: "date", withTimezone: true }).notNull(),
}, (t) => [index("rate_limits_reset_at_idx").on(t.resetAt)])

// ──────────────────────────────────────────────
// Types
// ──────────────────────────────────────────────

export type User = typeof users.$inferSelect
/** Seuls champs d'un compte pouvant être transmis au navigateur. */
export type PublicUser = Pick<User, "id" | "name" | "email" | "image" | "bio" | "profession">
export type Portfolio = typeof portfolios.$inferSelect
export type Project = typeof projects.$inferSelect
export type Skill = typeof skills.$inferSelect
export type Experience = typeof experiences.$inferSelect
export type Education = typeof education.$inferSelect
export type Service = typeof services.$inferSelect
export type Analytics = typeof analytics.$inferSelect
export type ContactMessage = typeof contactMessages.$inferSelect

export type SectionsConfig = {
  projects: boolean
  skills: boolean
  experience: boolean
  contact: boolean
  education: boolean
  services: boolean
  order: string[]
  titles: Record<string, string>
}

export type PortfolioData = {
  user: PublicUser
  portfolio: Portfolio
  projects: Project[]
  skills: Skill[]
  experiences: Experience[]
  education: Education[]
  services: Service[]
}
