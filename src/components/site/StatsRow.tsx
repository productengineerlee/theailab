import { DraftBadge } from "@/components/site/DraftBadge"
import type { SiteStat } from "@/lib/types"
import { cn } from "@/lib/utils"

interface StatsRowProps {
  stats: SiteStat[]
  invert?: boolean
}

export function StatsRow({ stats, invert }: StatsRowProps) {
  const anySample = stats.some((s) => s.isSample)
  return (
    <div>
      <dl
        className={cn(
          "grid grid-cols-2 gap-px overflow-hidden rounded-xl md:grid-cols-4",
          invert ? "bg-white/10" : "bg-border",
        )}
      >
        {stats.map((s) => (
          <div key={s.key} className={cn("px-5 py-6 md:px-6 md:py-7", invert ? "bg-ink" : "bg-white")}>
            <dt className={cn("text-sm", invert ? "text-white/60" : "text-muted-foreground")}>{s.label}</dt>
            <dd className="mt-2 text-2xl font-bold tracking-tight md:text-3xl">
              {s.value}
              <span className={cn("ml-0.5 text-lg font-semibold", invert ? "text-indigo-200" : "text-brand")}>
                {s.suffix}
              </span>
            </dd>
          </div>
        ))}
      </dl>
      {anySample && (
        <p className="mt-3 text-right">
          <DraftBadge label="임시 수치" />
        </p>
      )}
    </div>
  )
}
