import Link from "next/link"

import { APP_NAME, ROUTES } from "@/lib/constants"
import { cn } from "@/lib/utils"

type AuthShellProps = {
  children: React.ReactNode
  title: string
  description: string
  className?: string
}

export function AuthShell({
  children,
  title,
  description,
  className,
}: AuthShellProps) {
  return (
    <div className={cn("flex min-h-svh flex-col bg-hero-gradient", className)}>
      <header className="px-4 py-6 sm:px-6">
        <Link
          href={ROUTES.home}
          className="font-heading text-lg font-semibold tracking-tight text-foreground transition-opacity hover:opacity-80"
        >
          {APP_NAME}
        </Link>
      </header>

      <main className="flex flex-1 items-center justify-center px-4 pb-12 sm:px-6">
        <div className="w-full max-w-md">
          <div className="mb-8 text-center">
            <h1 className="font-heading text-3xl font-semibold tracking-tight text-foreground">
              {title}
            </h1>
            <p className="mt-2 text-sm text-muted-foreground">{description}</p>
          </div>
          {children}
        </div>
      </main>
    </div>
  )
}
