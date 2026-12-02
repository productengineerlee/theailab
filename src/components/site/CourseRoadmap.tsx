import Link from "next/link"
import { ArrowRight, ChevronRight } from "lucide-react"
import { RoadmapChip } from "@/components/site/roadmapParts"
import { courseRoadmap } from "@/content/site"

/** 교육 로드맵: AICE → ML → 바이브코딩 → AI 에이전트 → AX. 다섯 단계를 한 줄로 잇고, 위에 'AI 교육(01~04) / AX(05)' 묶음 띠를 둡니다. */
export function CourseRoadmap() {
  const { steps, ax } = courseRoadmap
  return (
    <div className="grid gap-6 xl:grid-cols-[4fr_1fr] xl:gap-3">
      {/* AI 교육 묶음 */}
      <div>
        <PhaseBar label="AI 교육" sub="역량 쌓기 · STEP 01~04" />
        <ol className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          {steps.map((s) => (
            <li key={s.no} className="relative flex flex-col rounded-2xl border bg-white p-5">
              <span className="text-sm font-bold text-muted-foreground">STEP {s.no}</span>
              <h3 className="mt-2 text-lg font-bold">{s.name}</h3>
              <div className="mt-2">
                <RoadmapChip kind={s.pillar} />
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {s.courses.map((c) => (
                  <span key={c} className="rounded-md bg-muted px-2 py-1 text-xs font-medium">
                    {c}
                  </span>
                ))}
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
              <p className="mt-auto border-t pt-4 text-sm font-semibold">
                <span className="text-brand">→ </span>
                {s.outcome}
              </p>
              <ChevronRight
                aria-hidden
                className="absolute top-1/2 -right-3 z-10 hidden size-5 -translate-y-1/2 rounded-full bg-white text-brand xl:block"
              />
            </li>
          ))}
        </ol>
      </div>

      {/* AX 묶음 */}
      <div className="flex flex-col">
        <PhaseBar label="AX" sub="업무 적용 · STEP 05" accent />
        <div className="flex flex-1 flex-col rounded-2xl border-2 border-brand bg-white p-5">
          <span className="text-sm font-bold text-brand">STEP 05</span>
          <h3 className="mt-2 text-lg font-bold">{ax.title}</h3>
          <div className="mt-2">
            <RoadmapChip kind="ax" />
          </div>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{ax.body}</p>
          <Link
            href={ax.href}
            className="mt-auto flex items-center gap-1 border-t pt-4 text-sm font-semibold text-brand hover:underline"
          >
            {ax.cta} <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>
    </div>
  )
}

function PhaseBar({ label, sub, accent }: { label: string; sub: string; accent?: boolean }) {
  return (
    <div
      className={
        accent
          ? "mb-3 flex items-baseline justify-between gap-2 rounded-lg bg-brand px-4 py-2 text-brand-foreground"
          : "mb-3 flex items-baseline justify-between gap-2 rounded-lg bg-primary px-4 py-2 text-primary-foreground"
      }
    >
      <span className="font-bold">{label}</span>
      <span className="text-xs opacity-75">{sub}</span>
    </div>
  )
}
