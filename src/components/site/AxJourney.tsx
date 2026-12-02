import { Building2, GraduationCap, Wrench, type LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"

interface AxJourneyProps {
  label: string
  steps: readonly { title: string; body: string }[]
  className?: string
}

const ICONS: LucideIcon[] = [GraduationCap, Wrench, Building2]

/** 배운다 → 만들어 본다 → 일이 바뀐다: 그림(아이콘·연결선)과 설명을 한 판에 담은 흐름 */
export function AxJourney({ label, steps, className }: AxJourneyProps) {
  return (
    <div
      className={cn(
        "rounded-3xl bg-brand-soft bg-[radial-gradient(circle,oklch(0.55_0.21_272/0.12)_1.5px,transparent_1.5px)] bg-[length:22px_22px] p-6 md:p-8",
        className,
      )}
    >
      <p className="text-sm font-semibold text-brand">{label}</p>
      <ol className="mt-5">
        {steps.map((s, i) => {
          const Icon = ICONS[i] ?? Building2
          const last = i === steps.length - 1
          return (
            <li key={s.title} className="relative flex gap-4 pb-6 last:pb-0">
              {/* 단계를 잇는 점선 */}
              {!last && (
                <span
                  aria-hidden
                  className="absolute top-14 bottom-1 left-7 border-l-2 border-dashed border-brand/40"
                />
              )}
              <span
                className={cn(
                  "relative flex size-14 shrink-0 items-center justify-center rounded-2xl shadow-sm",
                  last ? "bg-brand text-white" : "bg-white text-brand",
                )}
              >
                <Icon className="size-6" />
              </span>
              <div className="flex-1 rounded-2xl bg-white p-4 shadow-sm">
                <p className="font-bold">
                  <span className="mr-2 text-xs text-brand">0{i + 1}</span>
                  {s.title}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
              </div>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
