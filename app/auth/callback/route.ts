import { NextResponse } from "next/server"

import { createClient } from "@/lib/supabase/server"
import { ROUTES } from "@/lib/constants"

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url)
  const code = searchParams.get("code")
  const next = searchParams.get("next") ?? ROUTES.dashboard

  if (code) {
    const supabase = await createClient()
    const { error } = await supabase.auth.exchangeCodeForSession(code)

    if (!error) {
      const safeNext = next.startsWith("/") && !next.startsWith("//") ? next : ROUTES.dashboard
      return NextResponse.redirect(`${origin}${safeNext}`)
    }
  }

  return NextResponse.redirect(`${origin}${ROUTES.login}?error=auth_callback_failed`)
}
