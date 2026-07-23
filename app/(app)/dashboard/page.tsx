import type { Metadata } from "next"

import { DashboardOverview } from "@/features/dashboard/components/dashboard-overview"

export const metadata: Metadata = {
  title: "Dashboard",
  description: "Your Ascent Companion dashboard.",
}

export default function DashboardPage() {
  return <DashboardOverview />
}
