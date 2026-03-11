import NextAuth from "next-auth"
import { authConfig } from "@/auth.config"
import { NextResponse } from "next/server"

// Edge-compatible auth — no Node.js modules (no bcrypt, no pg)
const { auth } = NextAuth(authConfig)

export default auth((req) => {
  const { nextUrl } = req
  const session = req.auth
  const pathname = nextUrl.pathname

  const isLoggedIn = !!session
  const isDashboard = pathname.startsWith("/dashboard")
  const isAdmin = pathname.startsWith("/admin")
  const isOnboarding = pathname.startsWith("/onboarding")
  const isAuth = pathname.startsWith("/login") || pathname.startsWith("/signup")

  // Redirect unauthenticated users from protected routes
  if ((isDashboard || isAdmin || isOnboarding) && !isLoggedIn) {
    return NextResponse.redirect(new URL("/login", nextUrl))
  }

  // Redirect logged-in users away from auth pages → toujours vers dashboard
  // (le dashboard layout gère la redirection vers /onboarding si nécessaire)
  if (isAuth && isLoggedIn) {
    return NextResponse.redirect(new URL("/dashboard", nextUrl))
  }

  // Admin protection
  if (isAdmin && isLoggedIn) {
    const role = (session.user as { role?: string }).role
    if (role !== "admin") {
      return NextResponse.redirect(new URL("/dashboard", nextUrl))
    }
  }

  return NextResponse.next()
})

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
}
