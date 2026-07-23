import { cn } from "@/lib/utils"

type SectionHeaderProps = {
  eyebrow: string
  title: string
  titleId: string
  description?: string
  align?: "center" | "left"
  className?: string
}

export function SectionHeader({
  eyebrow,
  title,
  titleId,
  description,
  align = "center",
  className,
}: SectionHeaderProps) {
  return (
    <header
      className={cn(
        align === "center" && "mx-auto max-w-3xl text-center",
        align === "left" && "max-w-xl",
        className
      )}
    >
      <p className="text-overline">{eyebrow}</p>
      <h2 id={titleId} className="text-display-md mt-4 text-foreground">
        {title}
      </h2>
      {description ? (
        <p className="text-body-lg mt-5 text-muted-foreground">{description}</p>
      ) : null}
    </header>
  )
}
