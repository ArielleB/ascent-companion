import Link from "next/link"

import { AscentLogoLink } from "@/components/brand/ascent-logo"
import { MobileNav } from "@/components/layout/mobile-nav"
import { SkipLink } from "@/components/layout/skip-link"
import { Button } from "@/components/ui/button"
import { MARKETING_NAV_LINKS, ROUTES } from "@/lib/constants"

export function MarketingHeader() {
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

        <div className="hidden items-center gap-2 md:flex">
          <Button
            variant="ghost"
            size="sm"
            className="h-10 px-3"
            render={<Link href={ROUTES.login} />}
          >
            Sign In
          </Button>
          <Button
            size="sm"
            className="h-10 px-4 shadow-sm hover:bg-[var(--ascent-brand-hover)]"
            render={<Link href={ROUTES.signup} />}
          >
            Get Started
          </Button>
        </div>

        <MobileNav />
      </div>
    </header>
  )
}
