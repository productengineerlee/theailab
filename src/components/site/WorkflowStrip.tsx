import { ChevronRight } from "lucide-react"

import type { WorkflowStep } from "@/content/site"

/** 홈에 쓰는 6단계 요약 (PC 3열 × 2행) */
export function WorkflowStrip({ steps }: { steps: WorkflowStep[] }) {
  return (
    <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
      {steps.map((s, i) => (
        <li
          key={s.no}
          className="relative flex flex-col rounded-2xl border border-white/10 bg-white/5 p-6 transition duration-200 hover:border-indigo-300/40 hover:bg-white/10 hover:shadow-lg hover:shadow-black/30 motion-safe:hover:-translate-y-1 md:p-7"
        >
          <div className="flex items-center justify-between gap-3">
            <span className="text-3xl font-bold tracking-tight text-indigo-300/90 tabular-nums">
              <span className="sr-only">STEP </span>
              {s.no}
            </span>
            <span className="rounded-full border border-white/15 px-2.5 py-0.5 text-xs font-medium text-white/70">
              {s.duration}
            </span>
          </div>
          <p className="mt-4 text-lg font-bold">{s.title}</p>
          <p className="mt-2 text-base leading-relaxed text-white/70">{s.summary}</p>
          {i % 3 !== 2 && i < steps.length - 1 && (
            <span
              aria-hidden
              className="absolute top-1/2 -right-[1.1rem] z-10 hidden size-6 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-ink text-indigo-200 lg:flex"
            >
              <ChevronRight className="size-3.5" />
            </span>
          )}
        </li>
      ))}
    </ol>
  )
}
