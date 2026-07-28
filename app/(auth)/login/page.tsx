import type { Metadata } from "next"

import { AuthShell } from "@/components/layout/auth-shell"
import { AuthForm } from "@/features/auth/components/auth-form"

export const metadata: Metadata = {
  title: "Log in",
  description: "Sign in to Ascent Companion.",
}

type LoginPageProps = {
  searchParams: Promise<{
    redirectTo?: string
    error?: string
  }>
}

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const params = await searchParams

  return (
    <AuthShell
      title="Log in"
      description="Access your coaching conversations and career dashboard."
    >
      {params.error === "auth_callback_failed" ? (
        <p className="mb-4 rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive" role="alert">
          Sign in failed. Please try again.
        </p>
      ) : null}
      <AuthForm mode="login" redirectTo={params.redirectTo} />
    </AuthShell>
  )
}
