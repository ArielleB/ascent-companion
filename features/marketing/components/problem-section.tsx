import { SectionHeader } from "@/components/marketing/section-header"
import { SectionShell } from "@/components/marketing/section-shell"
import { PROBLEM_POINTS } from "@/lib/constants"
import { cn } from "@/lib/utils"

function getProblemCardLayout(index: number, total: number) {
  return cn(
    "marketing-card",
    "lg:col-span-2",
    index === 3 && "lg:col-start-2",
    index === 4 && "lg:col-start-4",
    total % 3 === 2 &&
      index === total - 1 &&
      "sm:col-span-2 sm:mx-auto sm:max-w-md lg:mx-0 lg:max-w-none"
  )
}

export function ProblemSection() {
  return (
    <SectionShell
      ariaLabelledBy="problem-heading"
      className="border-y border-border/60 bg-background"
      defer
    >
      <SectionHeader
        eyebrow="The challenge"
        title="Career growth wasn't designed for real life"
        titleId="problem-heading"
        description="Women in technology face a unique intersection of professional ambition and personal reality. Most career platforms ignore the full picture—leaving talented people to navigate complex challenges without the right support."
      />

      <ul className="mt-12 grid list-none gap-5 sm:mt-16 sm:grid-cols-2 sm:gap-6 lg:grid-cols-6 lg:gap-6">
        {PROBLEM_POINTS.map((point, index) => (
          <li key={point.title} className={getProblemCardLayout(index, PROBLEM_POINTS.length)}>
            <span
              aria-hidden
              className="inline-flex size-9 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary"
            >
              {index + 1}
            </span>
            <h3 className="mt-5 font-heading text-lg font-medium leading-snug text-foreground">
              {point.title}
            </h3>
            <p className="mt-3 text-sm leading-[1.65] text-pretty text-muted-foreground">
              {point.description}
            </p>
          </li>
        ))}
      </ul>

      <p className="text-body-md mx-auto mt-12 max-w-2xl text-center text-muted-foreground sm:mt-16">
        Ascent Companion exists because your career deserves tools that understand
        burnout, caregiving, workplace advocacy, chronic illness, and the pressure
        to always do more—with guidance that meets you where you are.
      </p>
    </SectionShell>
  )
}
