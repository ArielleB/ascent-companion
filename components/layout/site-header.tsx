import Link from "next/link"

import { Button } from "@/components/ui/button"
import { APP_NAME, ROUTES } from "@/lib/constants"
import { cn } from "@/lib/utils"

type SiteHeaderProps = {
  className?: string
}

export function SiteHeader({ className }: SiteHeaderProps) {
  return (
    <header
      className={cn(
        "border-b border-border/60 bg-background/80 backdrop-blur-sm",
        className
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link
          href={ROUTES.home}
          className="font-heading text-lg font-semibold tracking-tight text-foreground transition-opacity hover:opacity-80"
        >
          {APP_NAME}
        </Link>

        <nav aria-label="Primary" className="flex items-center gap-2 sm:gap-3">
          <Button variant="ghost" size="sm" render={<Link href={ROUTES.login} />}>
            Log in
          </Button>
          <Button size="sm" render={<Link href={ROUTES.signup} />}>
            Sign up
          </Button>
        </nav>
      </div>
    </header>
  )
}
