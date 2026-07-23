import Link from "next/link"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type MarketingButtonLinkProps = {
  href: string
  children: React.ReactNode
  variant?: "default" | "outline" | "secondary" | "ghost"
  className?: string
  onClick?: () => void
}

const marketingButtonClassName =
  "h-11 w-full px-6 text-base font-semibold sm:w-auto sm:min-w-[11rem]"

export function MarketingButtonLink({
  href,
  children,
  variant = "default",
  className,
  onClick,
}: MarketingButtonLinkProps) {
  return (
    <Button
      variant={variant}
      size="lg"
      className={cn(
        marketingButtonClassName,
        variant === "default" &&
          "shadow-sm hover:bg-[var(--ascent-brand-hover)] hover:shadow-md",
        className
      )}
      render={<Link href={href} onClick={onClick} />}
    >
      {children}
    </Button>
  )
}

type MarketingCtaGroupProps = {
  primary: { href: string; label: string }
  secondary?: { href: string; label: string }
  className?: string
}

export function MarketingCtaGroup({
  primary,
  secondary,
  className,
}: MarketingCtaGroupProps) {
  return (
    <div
      className={cn(
        "flex w-full max-w-md flex-col gap-3 sm:max-w-none sm:flex-row sm:justify-center",
        className
      )}
    >
      <MarketingButtonLink href={primary.href}>{primary.label}</MarketingButtonLink>
      {secondary ? (
        <MarketingButtonLink href={secondary.href} variant="outline">
          {secondary.label}
        </MarketingButtonLink>
      ) : null}
    </div>
  )
}
