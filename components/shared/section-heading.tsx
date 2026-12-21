import { cn } from "@/lib/utils"

type SectionHeadingProps = {
  eyebrow?: string
  title: React.ReactNode
  description?: React.ReactNode
  align?: "left" | "center"
  tone?: "light" | "dark"
  className?: string
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "light",
  className,
}: SectionHeadingProps) {
  const dark = tone === "dark"

  return (
    <div
      className={cn(
        "flex max-w-3xl flex-col gap-4",
        align === "center" && "mx-auto items-center text-center",
        className
      )}
    >
      {eyebrow && (
        <span
          className={cn(
            "inline-flex items-center gap-2 font-mono text-xs font-medium tracking-[0.2em] uppercase",
            dark ? "text-signal" : "text-brand-600"
          )}
        >
          <span className={cn("h-px w-8", dark ? "bg-signal" : "bg-brand-600")} aria-hidden />
          {eyebrow}
        </span>
      )}
      <h2
        className={cn(
          "text-3xl font-bold sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]",
          dark ? "text-white" : "text-brand-950"
        )}
      >
        {title}
      </h2>
      {description && (
        <p className={cn("text-base leading-relaxed sm:text-lg", dark ? "text-brand-100/80" : "text-muted-foreground")}>
          {description}
        </p>
      )}
    </div>
  )
}
