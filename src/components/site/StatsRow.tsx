import type { SiteStat } from "@/lib/types"
import { cn } from "@/lib/utils"

interface StatsRowProps {
  stats: SiteStat[]
  invert?: boolean
}

export function StatsRow({ stats, invert }: StatsRowProps) {
  return (
    // 바깥 테두리 + 칸 사이 1px 선. 모바일 2×2, PC 한 줄.
    <dl
      className={cn(
        "grid grid-cols-2 gap-px overflow-hidden rounded-2xl border md:grid-cols-4",
        invert ? "border-white/10 bg-white/10" : "bg-border",
      )}
    >
      {stats.map((s) => (
        <div
          key={s.key}
          className={cn("flex flex-col-reverse px-5 py-5 md:px-6 md:py-6", invert ? "bg-ink" : "bg-white")}
        >
          <dt className={cn("mt-1 text-sm", invert ? "text-white/60" : "text-muted-foreground")}>{s.label}</dt>
          <dd className="text-2xl font-bold tracking-tight tabular-nums md:text-3xl">
            {s.value}
            <span className={cn("ml-0.5 text-lg font-semibold", invert ? "text-indigo-200" : "text-brand")}>
              {s.suffix}
            </span>
          </dd>
        </div>
      ))}
    </dl>
  )
}
