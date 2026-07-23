import { SectionShell } from "@/components/marketing/section-shell"
import { HOME_SECTIONS } from "@/lib/constants"

export function AboutSection() {
  return (
    <SectionShell
      id={HOME_SECTIONS.about}
      ariaLabelledBy="about-heading"
      defer
    >
      <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-16">
        <header className="lg:col-span-5">
          <p className="text-overline">About Ascent</p>
          <h2
            id="about-heading"
            className="text-display-md mt-4 text-foreground"
          >
            A community mission, extended through technology
          </h2>
        </header>

        <div className="space-y-5 lg:col-span-7">
          <p className="text-body-md text-muted-foreground">
            Ascent is a community dedicated to supporting women in technology who
            navigate chronic illness, disability, and the everyday demands of building
            a career in a fast-moving industry.
          </p>
          <p className="text-body-md text-muted-foreground">
            For years, members have shared knowledge, encouragement, and practical
            advice with one another. Ascent Companion extends that mission by pairing
            community values with AI-powered coaching and structured career tools—so
            guidance is available whenever you need it, not only when someone else is
            online.
          </p>
          <p className="text-body-md text-muted-foreground">
            We believe professional growth should not require sacrificing your health,
            hiding your reality, or navigating workplace challenges alone. Ascent
            Companion is built to help you advocate for yourself, plan with intention,
            and move forward with confidence.
          </p>
        </div>
      </div>
    </SectionShell>
  )
}
