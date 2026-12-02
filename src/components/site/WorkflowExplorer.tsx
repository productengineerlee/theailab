"use client"

import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { Suspense, useState } from "react"
import { ArrowRight, CheckCircle2, Clock, FileCheck2, Info, Users } from "lucide-react"
import type { WorkflowStep } from "@/content/site"
import { cn } from "@/lib/utils"

interface WorkflowExplorerProps {
  steps: WorkflowStep[]
}

/**
 * AX 6단계 워크플로우. 단계를 누르면 상세 내용이 바뀝니다.
 * 주소에 ?step=3 이 있으면 3단계를 선택한 채로 엽니다. (예: /ax?step=3#workflow)
 */
export function WorkflowExplorer({ steps }: WorkflowExplorerProps) {
  return (
    <Suspense fallback={<StepTabs steps={steps} initialIndex={0} />}>
      <WorkflowFromParams steps={steps} />
    </Suspense>
  )
}

function WorkflowFromParams({ steps }: WorkflowExplorerProps) {
  const n = Number(useSearchParams().get("step"))
  const index = Number.isInteger(n) && n >= 1 && n <= steps.length ? n - 1 : 0
  // 주소의 단계가 바뀌면 key가 바뀌어 선택 상태가 다시 맞춰집니다.
  return <StepTabs key={index} steps={steps} initialIndex={index} />
}

function StepTabs({ steps, initialIndex }: WorkflowExplorerProps & { initialIndex: number }) {
  const [active, setActive] = useState(initialIndex)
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
          {step.note && (
            <div className="mt-4 rounded-lg bg-brand-soft p-3 text-sm">
              <p className="flex gap-2">
                <Info className="mt-0.5 size-4 shrink-0 text-brand" />
                {step.note.text}
              </p>
              <Link
                href={step.note.href}
                className="mt-2 ml-6 inline-flex items-center gap-1 font-semibold text-brand hover:underline"
              >
                {step.note.label} <ArrowRight className="size-3.5" />
              </Link>
            </div>
          )}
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
