import Link from "next/link"

import { AscentLogoLink } from "@/components/brand/ascent-logo"
import { MarketingAuthActions } from "@/components/layout/marketing-auth-actions"
import { MobileNav } from "@/components/layout/mobile-nav"
import { SkipLink } from "@/components/layout/skip-link"
import { MARKETING_NAV_LINKS } from "@/lib/constants"
import { getAuthenticatedUser } from "@/services/auth/auth-service"

export async function MarketingHeader() {
  const user = await getAuthenticatedUser()
  const isAuthenticated = Boolean(user)

  return (
    <header className="sticky top-0 z-50 h-[var(--header-height)] border-b border-border/60 bg-background/90 supports-[backdrop-filter]:bg-background/80 supports-[backdrop-filter]:backdrop-blur-md">
      <SkipLink />
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <AscentLogoLink />

        <nav
          aria-label="Primary"
          className="hidden items-center gap-0.5 md:flex lg:gap-1"
        >
          {MARKETING_NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground motion-safe-transition hover:bg-muted hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <MarketingAuthActions
          isAuthenticated={isAuthenticated}
          className="hidden items-center gap-2 md:flex"
        />

        <MobileNav isAuthenticated={isAuthenticated} />
      </div>
    </header>
  )
}
