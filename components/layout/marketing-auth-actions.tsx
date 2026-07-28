import Link from "next/link"

import { buttonVariants } from "@/components/ui/button"
import { ROUTES } from "@/lib/constants"
import { cn } from "@/lib/utils"

type MarketingAuthActionsProps = {
  isAuthenticated: boolean
  className?: string
  layout?: "inline" | "stacked"
  onNavigate?: () => void
}

export function MarketingAuthActions({
  isAuthenticated,
  className,
  layout = "inline",
  onNavigate,
}: MarketingAuthActionsProps) {
  const isStacked = layout === "stacked"

  if (isAuthenticated) {
    return (
      <div className={cn(isStacked ? "flex w-full flex-col" : "flex items-center gap-2", className)}>
        <Link
          href={ROUTES.dashboard}
          onClick={onNavigate}
          className={cn(
            buttonVariants({ size: isStacked ? "lg" : "sm" }),
            "shadow-sm hover:bg-[var(--ascent-brand-hover)]",
            isStacked ? "h-11 w-full text-base" : "h-10 px-4",
          )}
        >
          Dashboard
        </Link>
      </div>
    )
  }

  return (
    <div className={cn(isStacked ? "flex w-full flex-col gap-3" : "flex items-center gap-2", className)}>
      <Link
        href={ROUTES.login}
        onClick={onNavigate}
        className={cn(
          buttonVariants({ variant: "ghost", size: isStacked ? "lg" : "sm" }),
          isStacked ? "h-11 w-full text-base" : "h-10 px-3",
        )}
      >
        Sign In
      </Link>
      <Link
        href={ROUTES.signup}
        onClick={onNavigate}
        className={cn(
          buttonVariants({ size: isStacked ? "lg" : "sm" }),
          "shadow-sm hover:bg-[var(--ascent-brand-hover)]",
          isStacked ? "h-11 w-full text-base" : "h-10 px-4",
        )}
      >
        Get Started
      </Link>
    </div>
  )
}
