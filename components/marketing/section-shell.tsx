import { cn } from "@/lib/utils"

type SectionShellProps = {
  id?: string
  ariaLabelledBy: string
  children: React.ReactNode
  className?: string
  innerClassName?: string
  defer?: boolean
}

export function SectionShell({
  id,
  ariaLabelledBy,
  children,
  className,
  innerClassName,
  defer = false,
}: SectionShellProps) {
  return (
    <section
      id={id}
      aria-labelledby={ariaLabelledBy}
      className={cn("section-shell", defer && "content-defer", className)}
    >
      <div className={cn("mx-auto max-w-6xl px-4 sm:px-6", innerClassName)}>
        {children}
      </div>
    </section>
  )
}
