import { cache } from "react"
import NextAuth, { CredentialsSignin } from "next-auth"
import { DrizzleAdapter } from "@auth/drizzle-adapter"
import Google from "next-auth/providers/google"
import GitHub from "next-auth/providers/github"
import Credentials from "next-auth/providers/credentials"
import bcrypt from "bcryptjs"
import { eq, sql } from "drizzle-orm"
import { db } from "@/db"
import { users, accounts, sessions, verificationTokens } from "@/db/schema"
import { consumeRateLimit } from "@/lib/rate-limit"
import { getClientIp } from "@/lib/request"
import { loginSchema } from "@/lib/validations/auth"

class RateLimitedSignin extends CredentialsSignin {
  code = "rate_limited"
}

// Hash factice : la durée de réponse reste la même que le compte existe ou non.
const DUMMY_HASH = "$2b$12$WbIiPJnlFCVgPr.hj1eLcOkicpzl/eG/5kOrN.pCnsYlZQpRTfxqK"

/** État courant du compte, lu une seule fois par rendu serveur. */
const getAccountState = cache(async (userId: string) =>
  db.query.users.findFirst({
    where: eq(users.id, userId),
    columns: { role: true, onboardingCompleted: true, sessionVersion: true },
  })
)

export const { handlers, signIn, signOut, auth } = NextAuth({
  session: { strategy: "jwt" },
  pages: { signIn: "/login", error: "/login" },
  adapter: DrizzleAdapter(db, {
    usersTable: users,
    accountsTable: accounts,
    sessionsTable: sessions,
    verificationTokensTable: verificationTokens,
  }),
  providers: [
    Google,
    GitHub,
    Credentials({
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      // La limite est appliquée ici et non dans loginAction, car /api/auth/callback/credentials
      // est aussi appelable directement.
      async authorize(credentials) {
        const parsed = loginSchema.safeParse(credentials)
        if (!parsed.success) return null
        const { email, password } = parsed.data

        const ip = (await getClientIp()) ?? "unknown"
        const allowed = await Promise.all([
          consumeRateLimit("loginIp", ip),
          consumeRateLimit("loginAccount", `${email}|${ip}`),
        ])
        if (allowed.includes(false)) throw new RateLimitedSignin()

        const user = await db.query.users.findFirst({
          where: eq(sql`lower(${users.email})`, email),
        })
        const passwordMatch = await bcrypt.compare(password, user?.passwordHash ?? DUMMY_HASH)
        if (!user?.passwordHash || !passwordMatch) return null

        return { id: user.id, email: user.email, name: user.name, image: user.image }
      },
    }),
  ],
  callbacks: {
    /**
     * Le JWT est confronté à la base à chaque lecture : suppression de compte, changement
     * de rôle et réinitialisation du mot de passe prennent effet immédiatement.
     */
    async jwt({ token, user }) {
      if (user?.id) token.id = user.id
      if (!token.id) return null

      const account = await getAccountState(token.id)
      if (!account) return null

      if (user) token.sessionVersion = account.sessionVersion
      else if ((token.sessionVersion ?? 0) !== account.sessionVersion) return null

      token.role = account.role
      token.onboardingCompleted = account.onboardingCompleted
      return token
    },
    session({ session, token }) {
      session.user.id = token.id!
      session.user.role = token.role!
      session.user.onboardingCompleted = token.onboardingCompleted!
      return session
    },
  },
})
