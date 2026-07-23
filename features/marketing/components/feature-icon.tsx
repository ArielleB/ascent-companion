import {
  BookOpen,
  FileText,
  LayoutDashboard,
  MessageSquare,
  MessagesSquare,
  Mic,
  type LucideIcon,
} from "lucide-react"

import { HOMEPAGE_FEATURES } from "@/lib/constants"

const FEATURE_ICONS: Record<(typeof HOMEPAGE_FEATURES)[number]["icon"], LucideIcon> =
  {
    MessageSquare,
    FileText,
    Mic,
    MessagesSquare,
    BookOpen,
    LayoutDashboard,
  }

type FeatureIconProps = {
  name: (typeof HOMEPAGE_FEATURES)[number]["icon"]
  className?: string
}

export function FeatureIcon({ name, className }: FeatureIconProps) {
  const Icon = FEATURE_ICONS[name]
  return <Icon className={className} aria-hidden />
}
