export type { AuthActionState, AuthUser, SessionUser } from "@/types/auth"

export type NavLink = {
  href: string
  label: string
}

export type DashboardStat = {
  id: string
  label: string
  value: string
  description: string
}

export type DashboardQuickAction = {
  id: string
  title: string
  description: string
  href: string
  disabled?: boolean
}
