import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { SectionHeader } from "@/components/marketing/section-header"
import { SectionShell } from "@/components/marketing/section-shell"
import { FeatureIcon } from "@/features/marketing/components/feature-icon"
import { HOME_SECTIONS, HOMEPAGE_FEATURES } from "@/lib/constants"

export function SolutionSection() {
  return (
    <SectionShell
      id={HOME_SECTIONS.features}
      ariaLabelledBy="solution-heading"
      className="bg-muted/40"
      defer
    >
      <SectionHeader
        eyebrow="The solution"
        title="Everything you need to move forward—at your pace"
        titleId="solution-heading"
        description="Ascent Companion brings together AI coaching, career tools, and curated resources in one calm, professional workspace built for sustainable growth."
      />

      <ul className="mt-12 grid list-none gap-5 sm:mt-16 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
        {HOMEPAGE_FEATURES.map((feature) => {
          const isResourceLibrary = feature.id === "resource-library"

          return (
            <li
              key={feature.id}
              id={isResourceLibrary ? HOME_SECTIONS.resources : undefined}
              className="motion-safe-lift"
            >
              <Card className="h-full border-border/70 bg-card/95 shadow-none">
                <CardHeader className="gap-4">
                  <div
                    aria-hidden
                    className="flex size-11 items-center justify-center rounded-lg bg-primary/10 text-primary"
                  >
                    <FeatureIcon name={feature.icon} className="size-5" />
                  </div>
                  <div className="space-y-2">
                    <CardTitle className="text-lg leading-snug">{feature.title}</CardTitle>
                    <CardDescription className="text-sm leading-[1.65] text-pretty">
                      {feature.description}
                    </CardDescription>
                  </div>
                </CardHeader>
              </Card>
            </li>
          )
        })}
      </ul>
    </SectionShell>
  )
}
