"use client"

import { useState } from "react"
import { CheckCircle2, Clock, FileCheck2, Users } from "lucide-react"
import type { WorkflowStep } from "@/content/site"
import { cn } from "@/lib/utils"

/** AX 6단계 워크플로우. 단계를 누르면 상세 내용이 바뀝니다. */
export function WorkflowExplorer({ steps }: { steps: WorkflowStep[] }) {
  const [active, setActive] = useState(0)
  const step = steps[active]

  return (
    <div>
      <div role="tablist" aria-label="AX 진행 단계" className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
        {steps.map((s, i) => (
          <button
            key={s.no}
            role="tab"
            id={`wf-tab-${s.no}`}
            aria-selected={i === active}
            aria-controls="wf-panel"
            onClick={() => setActive(i)}
            className={cn(
              "relative rounded-xl border p-4 text-left transition",
              i === active
                ? "border-brand bg-brand text-brand-foreground shadow-lg shadow-brand/20"
                : "bg-white hover:border-brand/40",
            )}
          >
            <span className={cn("text-xs font-semibold", i === active ? "text-white/70" : "text-brand")}>
              STEP {s.no}
            </span>
            <span className="mt-1 block text-[15px] leading-snug font-bold">{s.title}</span>
            {s.current && (
              <span
                className={cn(
                  "mt-2 inline-block rounded-full px-2 py-0.5 text-[11px] font-medium",
                  i === active ? "bg-white/20 text-white" : "bg-brand-soft text-brand",
                )}
              >
                바로 시작 가능
              </span>
            )}
          </button>
        ))}
      </div>

      <div
        id="wf-panel"
        role="tabpanel"
        aria-labelledby={`wf-tab-${step.no}`}
        className="mt-4 grid gap-6 rounded-2xl border bg-white p-6 md:grid-cols-[1.2fr_1fr_1fr] md:p-8"
      >
        <div>
          <p className="text-sm font-semibold text-brand">STEP {step.no}</p>
          <h3 className="mt-1 text-2xl font-bold">{step.title}</h3>
          <p className="mt-3 leading-relaxed text-muted-foreground">{step.summary}</p>
          <dl className="mt-6 space-y-3 text-sm">
            <div className="flex items-center gap-2">
              <Clock className="size-4 text-brand" />
              <dt className="text-muted-foreground">기간</dt>
              <dd className="font-semibold">{step.duration}</dd>
            </div>
            <div className="flex items-start gap-2">
              <Users className="mt-0.5 size-4 shrink-0 text-brand" />
              <dt className="shrink-0 text-muted-foreground">참여</dt>
              <dd className="font-semibold">{step.participants}</dd>
            </div>
          </dl>
        </div>
        <div>
          <p className="mb-3 text-sm font-semibold">하는 일</p>
          <ul className="space-y-2.5">
            {step.activities.map((a) => (
              <li key={a} className="flex gap-2 text-sm">
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-brand" />
                {a}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-xl bg-muted/70 p-5">
          <p className="mb-3 text-sm font-semibold">결과물</p>
          <ul className="space-y-2.5">
            {step.deliverables.map((d) => (
              <li key={d} className="flex gap-2 text-sm">
                <FileCheck2 className="mt-0.5 size-4 shrink-0 text-brand" />
                {d}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
