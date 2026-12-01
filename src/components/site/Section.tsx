import { DraftBadge } from "@/components/site/DraftBadge"
import { cn } from "@/lib/utils"

interface SectionProps {
  id?: string
  className?: string
  tone?: "default" | "muted" | "ink"
  children: React.ReactNode
}

export function Section({ id, className, tone = "default", children }: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "scroll-mt-20 py-16 md:py-24",
        tone === "muted" && "bg-muted/60",
        tone === "ink" && "bg-ink text-white",
        className,
      )}
    >
      <div className="mx-auto w-full max-w-6xl px-5 md:px-8">{children}</div>
    </section>
  )
}

interface SectionHeaderProps {
  eyebrow?: string
  title: React.ReactNode
  description?: React.ReactNode
  draft?: boolean
  align?: "left" | "center"
  invert?: boolean
  className?: string
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  draft,
  align = "left",
  invert,
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "mb-10 max-w-3xl md:mb-14",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {(eyebrow || draft) && (
        <p
          className={cn(
            "mb-3 flex items-center gap-2 text-sm font-semibold tracking-wide",
            align === "center" && "justify-center",
            invert ? "text-indigo-200" : "text-brand",
          )}
        >
          {eyebrow}
          <DraftBadge when={Boolean(draft)} />
        </p>
      )}
      <h2 className="text-2xl leading-snug font-bold tracking-tight md:text-4xl md:leading-tight">
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-4 text-base leading-relaxed md:text-lg",
            invert ? "text-white/70" : "text-muted-foreground",
          )}
        >
          {description}
        </p>
      )}
    </div>
  )
}
