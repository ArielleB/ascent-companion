import type { Metadata } from "next"

import { AuthShell } from "@/components/layout/auth-shell"
import { AuthFormPlaceholder } from "@/features/auth/components/auth-form-placeholder"

export const metadata: Metadata = {
  title: "Sign up",
  description: "Create your Ascent Companion account.",
}

export default function SignUpPage() {
  return (
    <AuthShell
      title="Sign up"
      description="Join Ascent Companion and start building a career path that fits your life."
    >
      <AuthFormPlaceholder mode="signup" />
    </AuthShell>
  )
}
