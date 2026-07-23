"use client"

import Link from "next/link"
import { Menu, X } from "lucide-react"
import { useCallback, useEffect, useId, useRef, useState } from "react"

import { Button } from "@/components/ui/button"
import { MARKETING_NAV_LINKS, ROUTES } from "@/lib/constants"

export function MobileNav() {
  const [open, setOpen] = useState(false)
  const menuId = useId()
  const toggleRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)

  const close = useCallback(() => {
    setOpen(false)
    toggleRef.current?.focus()
  }, [])

  useEffect(() => {
    if (!open) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault()
        close()
        return
      }

      if (event.key !== "Tab" || !panelRef.current) return

      const focusable = panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )

      if (focusable.length === 0) return

      const first = focusable[0]
      const last = focusable[focusable.length - 1]

      if (!first || !last) return

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener("keydown", handleKeyDown)
    document.body.style.overflow = "hidden"

    const firstLink = panelRef.current?.querySelector<HTMLElement>("a[href]")
    firstLink?.focus()

    return () => {
      document.removeEventListener("keydown", handleKeyDown)
      document.body.style.overflow = ""
    }
  }, [open, close])

  return (
    <>
      <Button
        ref={toggleRef}
        variant="outline"
        size="icon"
        className="size-11 md:hidden"
        aria-expanded={open}
        aria-controls={menuId}
        aria-haspopup="dialog"
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        onClick={() => setOpen((current) => !current)}
      >
        {open ? <X aria-hidden /> : <Menu aria-hidden />}
      </Button>

      {open ? (
        <div className="fixed inset-0 z-40 md:hidden">
          <button
            type="button"
            aria-label="Close navigation menu"
            className="absolute inset-0 bg-foreground/20 motion-safe-transition hover:bg-foreground/25"
            onClick={close}
          />

          <div
            ref={panelRef}
            id={menuId}
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            className="absolute inset-x-0 top-[var(--header-height)] border-b border-border bg-background shadow-lg motion-safe-transition"
          >
            <nav
              aria-label="Mobile primary"
              className="mx-auto flex max-w-6xl flex-col px-4 py-4 sm:px-6"
            >
              {MARKETING_NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={close}
                  className="rounded-lg px-3 py-3.5 text-base font-medium text-foreground motion-safe-transition hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  {link.label}
                </Link>
              ))}

              <div className="mt-4 flex flex-col gap-3 border-t border-border pt-4">
                <Button
                  variant="outline"
                  size="lg"
                  className="h-11 w-full text-base"
                  render={<Link href={ROUTES.login} onClick={close} />}
                >
                  Sign In
                </Button>
                <Button
                  size="lg"
                  className="h-11 w-full text-base shadow-sm hover:bg-[var(--ascent-brand-hover)]"
                  render={<Link href={ROUTES.signup} onClick={close} />}
                >
                  Get Started
                </Button>
              </div>
            </nav>
          </div>
        </div>
      ) : null}
    </>
  )
}
