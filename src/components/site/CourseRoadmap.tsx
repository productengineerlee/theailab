import Link from "next/link"
import { ArrowRight, BarChart3, Bot, ChevronRight } from "lucide-react"
import { courseRoadmap } from "@/content/site"
import { cn } from "@/lib/utils"

const pillarStyle = {
  analytic: { label: "분석형 AI", icon: BarChart3, chip: "bg-sky-50 text-sky-700" },
  generative: { label: "생성형·에이전트 AI", icon: Bot, chip: "bg-brand-soft text-brand" },
} as const

/** AICE → ML → 바이브코딩 → AI 에이전트 → AX 학습 경로 */
export function CourseRoadmap() {
  return (
    <div>
      <ol className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
        {courseRoadmap.steps.map((s, i) => {
          const p = pillarStyle[s.pillar]
          const Icon = p.icon
          return (
            <li key={s.no} className="relative flex flex-col rounded-2xl border bg-white p-6">
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-muted-foreground">STEP {s.no}</span>
                <span className={cn("flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold", p.chip)}>
                  <Icon className="size-3" /> {p.label}
                </span>
              </div>
              <h3 className="mt-3 text-xl font-bold">{s.name}</h3>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {s.courses.map((c) => (
                  <span key={c} className="rounded-md bg-muted px-2 py-1 text-xs font-medium">
                    {c}
                  </span>
                ))}
              </div>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
              <p className="mt-auto border-t pt-4 text-sm font-semibold">
                <span className="text-brand">→ </span>
                {s.outcome}
              </p>
              {i < courseRoadmap.steps.length - 1 && (
                <ChevronRight
                  aria-hidden
                  className="absolute top-1/2 -right-3 z-10 hidden size-5 -translate-y-1/2 rounded-full bg-white text-brand xl:block"
                />
              )}
            </li>
          )
        })}
      </ol>

      <div className="mt-3 flex flex-col gap-4 rounded-2xl bg-ink p-6 text-white md:flex-row md:items-center md:justify-between md:p-7">
        <div>
          <p className="text-sm font-semibold text-indigo-200">STEP 05</p>
          <p className="mt-1 text-xl font-bold">{courseRoadmap.ax.title}</p>
          <p className="mt-1 text-white/70">{courseRoadmap.ax.body}</p>
        </div>
        <Link
          href="/ax#workflow"
          className="inline-flex w-fit shrink-0 items-center gap-1 rounded-md bg-white px-4 py-2 text-sm font-semibold text-primary hover:bg-white/90"
        >
          AX 진행 방식 보기 <ArrowRight className="size-4" />
        </Link>
      </div>
    </div>
  )
}
