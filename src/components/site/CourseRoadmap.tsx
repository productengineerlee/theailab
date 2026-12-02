import Link from "next/link"
import { ArrowRight, ChevronRight } from "lucide-react"
import { RoadmapChip } from "@/components/site/roadmapParts"
import { courseRoadmap } from "@/content/site"
import { cn } from "@/lib/utils"

/**
 * 교육 로드맵: AICE → ML → 바이브코딩 → AI 에이전트 → AX.
 * 다섯 카드를 한 그리드에 두고, 카드 안을 (제목 / 과정 / 설명 / 결과) 네 줄 서브그리드로 나눠
 * PC에서 과정·설명·가로선 높이가 모든 카드에서 같도록 맞춥니다.
 */
export function CourseRoadmap() {
  const { steps, ax } = courseRoadmap
  return (
    <div className="grid gap-x-3 gap-y-3 md:grid-cols-2 xl:grid-cols-5">
      <PhaseBar label="AI 교육" sub="역량 쌓기 · STEP 01~04" className="md:col-span-2 xl:col-span-4" />

      {/* STEP 01~04 */}
      {steps.map((s) => (
        <div
          key={s.no}
          className="relative row-span-4 grid grid-rows-subgrid gap-0 rounded-2xl border bg-white p-5 xl:row-start-2"
        >
          <div>
            <span className="text-sm font-bold text-muted-foreground">STEP {s.no}</span>
            <h3 className="mt-2 text-lg font-bold">{s.name}</h3>
            <div className="mt-2">
              <RoadmapChip kind={s.pillar} />
            </div>
          </div>
          <div className="mt-3 flex flex-wrap content-start gap-1.5">
            {s.courses.map((c) => (
              <span key={c} className="rounded-md bg-muted px-2 py-1 text-xs font-medium">
                {c}
              </span>
            ))}
          </div>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
          <p className="mt-4 border-t pt-4 text-sm font-semibold">
            <span className="text-brand">→ </span>
            {s.outcome}
          </p>
          <ChevronRight
            aria-hidden
            className="absolute top-1/2 -right-3 z-10 hidden size-5 -translate-y-1/2 rounded-full bg-white text-brand xl:block"
          />
        </div>
      ))}

      {/* STEP 05 · AX (PC에서는 오른쪽 위 칸에 고정, 모바일·태블릿에서는 STEP 04 다음) */}
      <PhaseBar
        label="AX"
        sub="업무 적용 · STEP 05"
        accent
        className="mt-3 md:col-span-2 xl:col-span-1 xl:col-start-5 xl:row-start-1 xl:mt-0"
      />
      <div className="row-span-4 grid grid-rows-subgrid gap-0 rounded-2xl border-2 border-brand bg-white p-5 xl:col-start-5 xl:row-start-2">
        <div>
          <span className="text-sm font-bold text-brand">STEP 05</span>
          <h3 className="mt-2 text-lg font-bold">{ax.title}</h3>
          <div className="mt-2">
            <RoadmapChip kind="ax" />
          </div>
        </div>
        {/* 과정 칸이 없으므로 설명이 과정·설명 두 칸에 걸쳐 바로 이어집니다. */}
        <p className="row-span-2 mt-3 text-sm leading-relaxed text-muted-foreground">{ax.body}</p>
        <Link
          href={ax.href}
          className="mt-4 flex items-center gap-1 border-t pt-4 text-sm font-semibold text-brand hover:underline"
        >
          {ax.cta} <ArrowRight className="size-4" />
        </Link>
      </div>
    </div>
  )
}

interface PhaseBarProps {
  label: string
  sub: string
  accent?: boolean
  className?: string
}

function PhaseBar({ label, sub, accent, className }: PhaseBarProps) {
  return (
    <div
      className={cn(
        "flex items-baseline justify-between gap-2 rounded-lg px-4 py-2",
        accent ? "bg-brand text-brand-foreground" : "bg-primary text-primary-foreground",
        className,
      )}
    >
      <span className="font-bold">{label}</span>
      <span className="text-xs opacity-75">{sub}</span>
    </div>
  )
}
