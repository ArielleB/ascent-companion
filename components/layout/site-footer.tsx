import Link from "next/link"

import { APP_NAME, ROUTES } from "@/lib/constants"
import { cn } from "@/lib/utils"

type SiteFooterProps = {
  className?: string
}

export function SiteFooter({ className }: SiteFooterProps) {
  const year = new Date().getFullYear()

  return (
    <footer className={cn("border-t border-border/60 bg-background", className)}>
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p className="text-sm text-muted-foreground">
          © {year} {APP_NAME}. Built for the Ascent community.
        </p>
        <nav aria-label="Footer" className="flex flex-wrap gap-4 text-sm">
          <Link
            href={ROUTES.login}
            className="text-muted-foreground transition-colors hover:text-foreground"
          >
            Log in
          </Link>
          <Link
            href={ROUTES.signup}
            className="text-muted-foreground transition-colors hover:text-foreground"
          >
            Sign up
          </Link>
        </nav>
      </div>
    </footer>
  )
}
