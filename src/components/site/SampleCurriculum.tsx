import { Flag } from "lucide-react"
import { cn } from "@/lib/utils"

interface CurriculumModule {
  name: string
  body: string
  type: string
}

interface CurriculumDay {
  day: string
  focus?: string
  modules: CurriculumModule[]
}

interface SampleCurriculumProps {
  days: CurriculumDay[]
  className?: string
}

/** 수업 형태별 배지 색. 실습·프로젝트처럼 손으로 하는 시간이 눈에 띄도록 진하게 둡니다. */
function typeClass(type: string) {
  if (type.includes("프로젝트")) return "bg-brand text-brand-foreground"
  if (type.includes("실습")) return "bg-brand-soft text-brand"
  return "bg-muted text-muted-foreground"
}

/**
 * 대표 커리큘럼: 일차별 카드 안에 모듈을 번호 타임라인으로 잇고,
 * 마지막 모듈(최종 결과물)은 강조해 '배우고 → 만들어 보는' 흐름이 보이게 합니다.
 */
export function SampleCurriculum({ days, className }: SampleCurriculumProps) {
  const starts = days.map((_, di) => days.slice(0, di).reduce((n, d) => n + d.modules.length, 0))
  const lastDay = days.length - 1

  return (
    <ol className={cn("grid gap-6 lg:grid-cols-2", className)}>
      {days.map((d, di) => (
        <li key={d.day} className="flex flex-col rounded-2xl border bg-white p-6 md:p-7">
          {/* 일차 머리 */}
          <div className="border-b pb-5">
            <h3 className="text-xl font-bold text-brand">{d.day}</h3>
            {d.focus && <p className="mt-1 text-sm text-muted-foreground">{d.focus}</p>}
          </div>

          {/* 모듈 타임라인 */}
          <ol className="relative mt-5 flex-1 space-y-1">
            <span
              aria-hidden
              className="absolute top-4 bottom-4 left-[0.9375rem] border-l border-dashed border-brand/30"
            />
            {d.modules.map((m, mi) => {
              const no = starts[di] + mi + 1
              const isGoal = di === lastDay && mi === d.modules.length - 1
              return (
                <li
                  key={m.name}
                  className={cn("relative flex gap-4 rounded-xl py-3 pr-3", isGoal && "-mx-3 bg-brand-soft/60 px-3")}
                >
                  <span
                    className={cn(
                      "relative z-10 flex size-8 shrink-0 items-center justify-center rounded-full text-sm font-bold",
                      isGoal ? "bg-brand text-brand-foreground" : "border bg-white text-brand",
                    )}
                    aria-hidden
                  >
                    {isGoal ? <Flag className="size-4" /> : no}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                      <h4 className="font-semibold">{m.name}</h4>
                      <span className={cn("rounded-full px-2.5 py-0.5 text-xs font-semibold", typeClass(m.type))}>
                        {m.type}
                      </span>
                    </div>
                    <p className="mt-1 text-sm leading-relaxed text-pretty text-muted-foreground">{m.body}</p>
                  </div>
                </li>
              )
            })}
          </ol>
        </li>
      ))}
    </ol>
  )
}
