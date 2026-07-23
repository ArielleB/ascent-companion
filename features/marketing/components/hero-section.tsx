import { MarketingCtaGroup } from "@/components/marketing/marketing-cta-group"
import { HOME_SECTIONS, ROUTES } from "@/lib/constants"

function ScrollHintIcon() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 16 16"
      fill="none"
      className="size-4 motion-safe-transition group-hover:translate-y-0.5"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M8 3v8m0 0 3-3m-3 3-3-3"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-hero-gradient bg-subtle-glow"
    >
      <div className="mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 sm:pb-20 sm:pt-16 lg:pb-24 lg:pt-20">
        <div className="mx-auto max-w-3xl text-center lg:max-w-4xl">
          <p className="text-overline">
            AI-powered career guidance for women in technology
          </p>

          <h1 id="hero-heading" className="text-display-lg mt-5 text-foreground">
            Navigate Your Career with Confidence.
          </h1>

          <p className="text-body-lg mx-auto mt-6 max-w-2xl text-muted-foreground">
            An AI-powered career companion built to help women in technology grow
            professionally with personalized guidance, practical resources, and
            support for every stage of their journey.
          </p>

          <div className="mt-10 flex justify-center">
            <MarketingCtaGroup
              primary={{ href: ROUTES.signup, label: "Get Started" }}
              secondary={{
                href: `#${HOME_SECTIONS.features}`,
                label: "Learn More",
              }}
            />
          </div>
        </div>

        <div className="mt-14 hidden justify-center sm:flex">
          <a
            href={`#${HOME_SECTIONS.features}`}
            className="group inline-flex flex-col items-center gap-2 rounded-lg px-3 py-2 text-sm text-muted-foreground motion-safe-transition hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            <span>Explore what&apos;s included</span>
            <ScrollHintIcon />
          </a>
        </div>
      </div>
    </section>
  )
}
