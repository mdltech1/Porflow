import { drizzle } from "drizzle-orm/node-postgres"
import { migrate } from "drizzle-orm/node-postgres/migrator"
import { Pool } from "pg"
import type { TestProject } from "vitest/node"

/** Applique les vraies migrations : elles sont donc testées elles aussi. */
export default async function setup(project: TestProject) {
  const pool = new Pool({ connectionString: project.config.env.DATABASE_URL })
  await migrate(drizzle(pool), { migrationsFolder: "drizzle" })
  await pool.end()
}
