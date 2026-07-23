import Link from "next/link"

import { Button } from "@/components/ui/button"
import { APP_NAME, ROUTES } from "@/lib/constants"
import { cn } from "@/lib/utils"

type AppShellProps = {
  children: React.ReactNode
  className?: string
}

export function AppShell({ children, className }: AppShellProps) {
  return (
    <div className={cn("flex min-h-svh flex-col bg-background", className)}>
      <header className="border-b border-border/60 bg-background/90 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <Link
            href={ROUTES.home}
            className="font-heading text-lg font-semibold tracking-tight text-foreground transition-opacity hover:opacity-80"
          >
            {APP_NAME}
          </Link>

          <nav aria-label="App" className="flex items-center gap-2">
            <Button variant="ghost" size="sm" render={<Link href={ROUTES.dashboard} />}>
              Dashboard
            </Button>
            <Button variant="outline" size="sm" disabled>
              Sign out
            </Button>
          </nav>
        </div>
      </header>

      <main className="flex-1">{children}</main>
    </div>
  )
}
