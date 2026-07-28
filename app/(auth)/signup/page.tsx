import type { Metadata } from "next"

import { AuthShell } from "@/components/layout/auth-shell"
import { AuthForm } from "@/features/auth/components/auth-form"

export const metadata: Metadata = {
  title: "Sign up",
  description: "Create your Ascent Companion account.",
}

export default function SignupPage() {
  return (
    <AuthShell
      title="Get started"
      description="Create an account to access your personalized career dashboard."
    >
      <AuthForm mode="signup" />
    </AuthShell>
  )
}
