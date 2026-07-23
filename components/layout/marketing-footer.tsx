import Link from "next/link"

import { AscentLogoLink } from "@/components/brand/ascent-logo"
import { APP_NAME, FOOTER_LINKS, HOME_SECTIONS } from "@/lib/constants"
import { cn } from "@/lib/utils"

type MarketingFooterProps = {
  className?: string
}

export function MarketingFooter({ className }: MarketingFooterProps) {
  const year = new Date().getFullYear()

  return (
    <footer
      className={cn("border-t border-border/60 bg-background content-defer", className)}
    >
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-12">
          <div className="sm:col-span-2 lg:col-span-6">
            <AscentLogoLink />
            <p className="mt-5 max-w-md text-sm leading-[1.65] text-pretty text-muted-foreground">
              {APP_NAME} is an AI-powered career platform built for women in
              technology—offering personalized guidance, practical resources, and
              professional development tools for every stage of your journey.
            </p>
          </div>

          <div className="lg:col-span-3">
            <h2 className="text-sm font-semibold tracking-wide text-foreground">
              Product
            </h2>
            <nav aria-label="Product links" className="mt-4 flex flex-col gap-3">
              {FOOTER_LINKS.product.map((link) => (
                <FooterLink key={link.label} href={link.href} label={link.label} />
              ))}
            </nav>
          </div>

          <div className="lg:col-span-3">
            <h2 className="text-sm font-semibold tracking-wide text-foreground">
              Company
            </h2>
            <nav aria-label="Company links" className="mt-4 flex flex-col gap-3">
              {FOOTER_LINKS.company.map((link) => (
                <FooterLink key={link.label} href={link.href} label={link.label} />
              ))}
            </nav>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-border pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted-foreground">
            © {year} {APP_NAME}. All rights reserved.
          </p>
          <p className="text-sm text-muted-foreground">
            Built with care for the{" "}
            <Link
              href={`#${HOME_SECTIONS.about}`}
              className="font-medium text-foreground underline-offset-4 motion-safe-transition hover:underline focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              Ascent community
            </Link>
            .
          </p>
        </div>
      </div>
    </footer>
  )
}

function FooterLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="inline-flex min-h-6 items-center text-sm text-muted-foreground motion-safe-transition hover:text-foreground focus-visible:rounded-sm focus-visible:ring-3 focus-visible:ring-ring/50"
    >
      {label}
    </Link>
  )
}
