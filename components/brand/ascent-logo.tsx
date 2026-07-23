import Link from "next/link"

import { APP_NAME, ROUTES } from "@/lib/constants"
import { cn } from "@/lib/utils"

type AscentLogoProps = {
  className?: string
  showWordmark?: boolean
}

export function AscentLogo({ className, showWordmark = true }: AscentLogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span
        aria-hidden
        className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-sm"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className="size-4"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M12 4L4 20h4.5l1.2-3h4.6l1.2 3H20L12 4zm0 7.2L14.1 16h-4.2L12 11.2z"
            fill="currentColor"
          />
        </svg>
      </span>
      {showWordmark ? (
        <span className="font-heading text-lg font-semibold tracking-tight text-foreground">
          {APP_NAME}
        </span>
      ) : null}
    </span>
  )
}

export function AscentLogoLink({ className }: { className?: string }) {
  return (
    <Link
      href={ROUTES.home}
      className={cn(
        "rounded-lg outline-none transition-opacity hover:opacity-90 focus-visible:ring-3 focus-visible:ring-ring/50",
        className
      )}
    >
      <AscentLogo />
    </Link>
  )
}
