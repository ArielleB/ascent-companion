import type { Metadata } from "next"

import { DashboardOverview } from "@/features/dashboard/components/dashboard-overview"
import { getAuthenticatedUser } from "@/services/auth/auth-service"
import { getProfileDisplayName } from "@/services/auth/profile-service"

export const metadata: Metadata = {
  title: "Dashboard",
  description: "Your Ascent Companion dashboard.",
}

export default async function DashboardPage() {
  const user = await getAuthenticatedUser()
  const displayName = user
    ? ((await getProfileDisplayName(user.id)) ??
      (typeof user.user_metadata?.display_name === "string"
        ? user.user_metadata.display_name
        : null))
    : null

  return <DashboardOverview displayName={displayName} />
}
