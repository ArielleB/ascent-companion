import { MarketingCtaGroup } from "@/components/marketing/marketing-cta-group"
import { SectionShell } from "@/components/marketing/section-shell"
import { ROUTES } from "@/lib/constants"

export function CtaSection() {
  return (
    <SectionShell
      ariaLabelledBy="cta-heading"
      className="border-t border-border/60 bg-hero-gradient"
      innerClassName="max-w-3xl"
      defer
    >
      <div className="rounded-2xl bg-card/90 p-8 text-center ring-1 ring-foreground/8 sm:p-10 lg:p-12">
        <h2 id="cta-heading" className="text-display-md text-foreground">
          Ready to take the next step?
        </h2>
        <p className="text-body-lg mt-5 text-muted-foreground">
          Create your free account and start building a career path that works for
          your life—with personalized AI guidance, practical resources, and a
          dashboard designed around how you actually work.
        </p>

        <div className="mt-8 flex justify-center">
          <MarketingCtaGroup
            primary={{ href: ROUTES.signup, label: "Create your account" }}
            secondary={{ href: ROUTES.login, label: "Sign In" }}
          />
        </div>

        <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
          No credit card required. Start with coaching and resources at your own
          pace.
        </p>
      </div>
    </SectionShell>
  )
}
