import { redirect } from "next/navigation"

import { AppShell } from "@/components/layout/app-shell"
import { ROUTES } from "@/lib/constants"
import { getAuthenticatedUser } from "@/services/auth/auth-service"
import { getProfileDisplayName } from "@/services/auth/profile-service"

export default async function AppLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const user = await getAuthenticatedUser()

  if (!user) {
    redirect(ROUTES.login)
  }

  const displayName =
    (await getProfileDisplayName(user.id)) ??
    (typeof user.user_metadata?.display_name === "string"
      ? user.user_metadata.display_name
      : null)

  return <AppShell displayName={displayName}>{children}</AppShell>
}
