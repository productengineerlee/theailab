import { BarChart3, Bot, Rocket } from "lucide-react"
import { cn } from "@/lib/utils"

/** 교육 로드맵 카드에 쓰는 분야 표시 (분석형 / 생성형·에이전트 / AX) */
const chipStyle = {
  analytic: { label: "분석형 AI", icon: BarChart3, className: "bg-sky-50 text-sky-700" },
  generative: { label: "생성형·에이전트 AI", icon: Bot, className: "bg-brand-soft text-brand" },
  ax: { label: "AX", icon: Rocket, className: "bg-brand text-brand-foreground" },
} as const

export type RoadmapChipKind = keyof typeof chipStyle

export function RoadmapChip({ kind }: { kind: RoadmapChipKind }) {
  const c = chipStyle[kind]
  const Icon = c.icon
  return (
    <span
      className={cn(
        "inline-flex w-fit shrink-0 items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold whitespace-nowrap",
        c.className,
      )}
    >
      <Icon className="size-3" /> {c.label}
    </span>
  )
}
