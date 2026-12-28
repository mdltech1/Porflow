/**
 * Donne un nouveau mot de passe aléatoire à chaque compte de démo
 * et ferme leurs sessions ouvertes.
 *
 *   npm run db:rotate-demo          → simulation, aucune écriture
 *   npm run db:rotate-demo apply    → applique les changements
 */

import { config } from "dotenv"
config({ path: ".env.local", quiet: true })
import { randomBytes } from "node:crypto"
import { drizzle } from "drizzle-orm/node-postgres"
import { eq, inArray, sql } from "drizzle-orm"
import { Pool } from "pg"
import bcrypt from "bcryptjs"
import { users } from "../src/db/schema"

const DEMO_EMAILS = [
  "sophie@portflow.demo",
  "lucas@portflow.demo",
  "emma@portflow.demo",
  "theo@portflow.demo",
  "camille@portflow.demo",
]

async function main() {
  const apply = process.argv[2] === "apply"
  const url = process.env.DATABASE_URL
  if (!url) throw new Error("DATABASE_URL est absent de .env.local")

  const { hostname, pathname } = new URL(url)
  console.log(`Base ciblée : ${hostname}${pathname}`)

  const pool = new Pool({ connectionString: url, connectionTimeoutMillis: 10_000 })
  try {
    const db = drizzle(pool)
    const accounts = await db
      .select({ id: users.id, email: users.email })
      .from(users)
      .where(inArray(users.email, DEMO_EMAILS))

    console.log(`Comptes de démo trouvés : ${accounts.length}/${DEMO_EMAILS.length}`)
    for (const { email } of accounts) console.log(`  - ${email}`)
    if (accounts.length === 0) return

    if (!apply) {
      console.log("\nSimulation : rien n'a été modifié. Pour appliquer : npm run db:rotate-demo apply")
      return
    }

    const updates = await Promise.all(
      accounts.map(async ({ id, email }) => {
        const password = randomBytes(18).toString("base64url")
        return { id, email, password, passwordHash: await bcrypt.hash(password, 12) }
      })
    )

    // Tout ou rien : aucun compte ne garde l'ancien mot de passe en cas d'erreur.
    await db.transaction(async (tx) => {
      for (const { id, passwordHash } of updates) {
        await tx
          .update(users)
          .set({ passwordHash, sessionVersion: sql`${users.sessionVersion} + 1` })
          .where(eq(users.id, id))
      }
    })

    console.log("\nNouveaux mots de passe (affichés une seule fois, à conserver en lieu sûr) :")
    for (const { email, password } of updates) console.log(`  ${email}  ${password}`)
  } finally {
    await pool.end()
  }
}

main().catch((error) => {
  console.error("Échec, aucun mot de passe modifié :", error)
  process.exit(1)
})
