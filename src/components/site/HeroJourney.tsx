import { Building2, Check, GraduationCap, Wrench, type LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"

interface HeroJourneyProps {
  label: string
  steps: readonly { title: string }[]
  stages: readonly { tag: string; result: string }[]
  className?: string
}

const ICONS: LucideIcon[] = [GraduationCap, Wrench, Building2]

/**
 * 홈 배너 오른쪽 그림: 배운다 → 만들어 본다 → 일이 바뀐다를 어두운 배경 위 카드로 보여 줍니다.
 * 단계 설명(body)은 바로 아래 '우리의 방식' 섹션에 있으므로 여기서는 단계 이름과 결과물만 씁니다.
 */
export function HeroJourney({ label, steps, stages, className }: HeroJourneyProps) {
  return (
    <div
      className={cn(
        "relative rounded-3xl border border-white/10 bg-white/[0.04] p-6 shadow-2xl shadow-black/30 backdrop-blur-sm md:p-7",
        className,
      )}
    >
      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold text-indigo-200">{label}</p>
        <span aria-hidden className="flex gap-1.5">
          <span className="size-2 rounded-full bg-white/20" />
          <span className="size-2 rounded-full bg-white/20" />
          <span className="size-2 rounded-full bg-indigo-300" />
        </span>
      </div>

      <ol className="mt-6 flex flex-col gap-5">
        {steps.map((s, i) => {
          const Icon = ICONS[i] ?? Building2
          const stage = stages[i]
          const last = i === steps.length - 1
          return (
            // 아이콘은 오른쪽 카드의 세로 가운데에 둡니다.
            <li key={s.title} className="relative flex items-center gap-4">
              {/* 단계를 잇는 점선: 이 아이콘 아래 끝(가운데 + 1.5rem)에서 다음 아이콘 위 끝까지.
                  카드 높이가 같으므로 길이 = 카드 높이 + 간격(1.25rem) - 아이콘 높이(3rem) */}
              {!last && (
                <span
                  aria-hidden
                  className="absolute top-[calc(50%+1.5rem)] left-6 h-[calc(100%-1.75rem)] border-l-2 border-dashed border-white/15"
                />
              )}
              <span
                className={cn(
                  "relative flex size-12 shrink-0 items-center justify-center rounded-2xl",
                  last ? "bg-brand text-white shadow-lg shadow-brand/40" : "bg-white/10 text-indigo-200",
                )}
              >
                <Icon className="size-5" aria-hidden />
              </span>
              <div
                className={cn(
                  "flex-1 rounded-2xl border p-4",
                  last ? "border-indigo-300/30 bg-brand/15" : "border-white/10 bg-white/[0.03]",
                )}
              >
                {stage && (
                  <p className="text-xs font-semibold tracking-wide text-indigo-200/80">
                    0{i + 1} · {stage.tag}
                  </p>
                )}
                <p className="mt-1 font-bold text-white">{s.title}</p>
                {stage && (
                  <p className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 text-xs font-medium text-white/85">
                    <Check className="size-3.5 text-indigo-200" aria-hidden />
                    {stage.result}
                  </p>
                )}
              </div>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
