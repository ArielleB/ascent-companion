import type { Metadata } from "next"

import { AuthShell } from "@/components/layout/auth-shell"
import { AuthFormPlaceholder } from "@/features/auth/components/auth-form-placeholder"

export const metadata: Metadata = {
  title: "Log in",
  description: "Sign in to Ascent Companion.",
}

export default function LoginPage() {
  return (
    <AuthShell
      title="Log in"
      description="Access your coaching conversations and career dashboard."
    >
      <AuthFormPlaceholder mode="login" />
    </AuthShell>
  )
}
