import { type NextRequest, NextResponse } from "next/server"

import {
  isAuthRoute,
  isProtectedRoute,
  ROUTES,
} from "@/lib/constants"
import { updateSession } from "@/lib/supabase/middleware"

export async function middleware(request: NextRequest) {
  const { supabaseResponse, user } = await updateSession(request)
  const { pathname } = request.nextUrl

  if (isProtectedRoute(pathname) && !user) {
    const redirectUrl = request.nextUrl.clone()
    redirectUrl.pathname = ROUTES.login
    redirectUrl.searchParams.set("redirectTo", pathname)
    return NextResponse.redirect(redirectUrl)
  }

  if (isAuthRoute(pathname) && user) {
    const redirectUrl = request.nextUrl.clone()
    redirectUrl.pathname = ROUTES.dashboard
    redirectUrl.search = ""
    return NextResponse.redirect(redirectUrl)
  }

  return supabaseResponse
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
}
