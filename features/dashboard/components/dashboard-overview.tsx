import { MessageSquare, Sparkles, BookOpen } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import type { DashboardQuickAction, DashboardStat } from "@/types"

type DashboardOverviewProps = {
  displayName?: string | null
}

const PLACEHOLDER_STATS: DashboardStat[] = [
  {
    id: "conversations",
    label: "Conversations",
    value: "—",
    description: "Coaching chats will appear here once AI chat ships.",
  },
  {
    id: "resources",
    label: "Resources saved",
    value: "—",
    description: "Bookmarked guides from the resource library.",
  },
  {
    id: "insights",
    label: "Daily insight",
    value: "Soon",
    description: "Personalized prompts tailored to your career goals.",
  },
]

const QUICK_ACTIONS: DashboardQuickAction[] = [
  {
    id: "coach",
    title: "Start coaching chat",
    description: "Talk with your AI career companion about your next move.",
    href: "#",
    disabled: true,
  },
  {
    id: "resources",
    title: "Browse resources",
    description: "Workplace accommodations, interview prep, and more.",
    href: "#",
    disabled: true,
  },
  {
    id: "profile",
    title: "Complete your profile",
    description: "Share your role and goals so coaching can personalize.",
    href: "#",
    disabled: true,
  },
]

const ACTION_ICONS = {
  coach: MessageSquare,
  resources: BookOpen,
  profile: Sparkles,
} as const

export function DashboardOverview({ displayName }: DashboardOverviewProps) {
  const greeting = displayName ? `Welcome back, ${displayName}` : "Welcome back"

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-8 sm:px-6 sm:py-10">
      <section aria-labelledby="dashboard-greeting">
        <p className="text-sm font-medium text-primary">Dashboard</p>
        <h1
          id="dashboard-greeting"
          className="mt-1 font-heading text-3xl font-semibold tracking-tight sm:text-4xl"
        >
          {greeting}
        </h1>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          Your personalized career companion lives here. Coaching chat and live
          data will connect in upcoming milestones.
        </p>
      </section>

      <section aria-labelledby="dashboard-stats">
        <h2 id="dashboard-stats" className="sr-only">
          Overview stats
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PLACEHOLDER_STATS.map((stat) => (
            <Card key={stat.id} size="sm">
              <CardHeader>
                <CardDescription>{stat.label}</CardDescription>
                <CardTitle className="text-2xl">{stat.value}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{stat.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section aria-labelledby="dashboard-actions">
        <div className="mb-4">
          <h2 id="dashboard-actions" className="font-heading text-xl font-semibold">
            Quick actions
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Placeholder actions for upcoming MVP features.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {QUICK_ACTIONS.map((action) => {
            const Icon = ACTION_ICONS[action.id as keyof typeof ACTION_ICONS]

            return (
              <Card key={action.id}>
                <CardHeader>
                  <div className="mb-2 flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Icon className="size-4" aria-hidden />
                  </div>
                  <CardTitle>{action.title}</CardTitle>
                  <CardDescription>{action.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button variant="outline" className="w-full" disabled={action.disabled}>
                    Coming soon
                  </Button>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </section>
    </div>
  )
}
