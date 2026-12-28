import { NextResponse } from "next/server"
import { auth } from "@/auth"

/**
 * Redirections d'accès. C'est un confort de navigation, pas la barrière de sécurité :
 * chaque page, action et route API revérifie la session.
 */
export default auth((req) => {
  const { nextUrl } = req
  const user = req.auth?.user
  const isAuthPage = nextUrl.pathname === "/login" || nextUrl.pathname === "/signup"

  if (isAuthPage) {
    return user ? NextResponse.redirect(new URL("/dashboard", nextUrl)) : NextResponse.next()
  }
  if (!user) return NextResponse.redirect(new URL("/login", nextUrl))
  if (nextUrl.pathname.startsWith("/admin") && user.role !== "admin") {
    return NextResponse.redirect(new URL("/dashboard", nextUrl))
  }
  return NextResponse.next()
})

export const config = {
  matcher: ["/dashboard/:path*", "/admin/:path*", "/onboarding/:path*", "/login", "/signup"],
}
