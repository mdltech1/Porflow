import { sql } from "drizzle-orm"
import { beforeEach, vi } from "vitest"
import { db } from "@/db"
import { state } from "./helpers"

vi.mock("next/cache", () => ({ revalidatePath: vi.fn() }))
vi.mock("next/headers", () => ({ headers: async () => new Headers({ "x-real-ip": state.ip }) }))
vi.mock("next/server", async (original) => ({
  ...(await original<typeof import("next/server")>()),
  after: (task: () => Promise<unknown>) => { state.afterTasks.push(task()) },
}))
vi.mock("@/lib/email", () => ({
  sendEmail: async (email: { to: string; html: string }) => { state.emails.push(email); return true },
}))
vi.mock("@/auth", () => ({
  auth: async () => (state.user ? { user: state.user } : null),
  signIn: vi.fn(),
  signOut: vi.fn(),
}))

beforeEach(async () => {
  state.user = null
  state.ip = "203.0.113.1"
  state.emails = []
  state.afterTasks = []
  await db.execute(sql`TRUNCATE users, rate_limits CASCADE`)
})
