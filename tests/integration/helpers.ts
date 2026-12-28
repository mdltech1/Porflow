import bcrypt from "bcryptjs"
import { db } from "@/db"
import { portfolios, users } from "@/db/schema"

export const state = {
  user: null as { id: string; role: string } | null,
  ip: "203.0.113.1",
  emails: [] as { to: string; html: string }[],
  afterTasks: [] as Promise<unknown>[],
}

export async function createAccount(username: string, options: { isPublished?: boolean; role?: string } = {}) {
  const [user] = await db.insert(users).values({
    name: username,
    email: `${username}@example.com`,
    passwordHash: bcrypt.hashSync("Ancien-Mdp1", 4),
    role: options.role ?? "user",
    onboardingCompleted: true,
  }).returning()
  const [portfolio] = await db.insert(portfolios).values({
    userId: user.id, username, isPublished: options.isPublished ?? true,
  }).returning()
  return { user, portfolio }
}

export function loginAs(user: { id: string; role: string }) {
  state.user = { id: user.id, role: user.role }
}
