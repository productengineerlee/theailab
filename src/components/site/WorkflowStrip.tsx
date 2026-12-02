import type { WorkflowStep } from "@/content/site"

/** 홈에 쓰는 6단계 요약 */
export function WorkflowStrip({ steps }: { steps: WorkflowStep[] }) {
  return (
    <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
      {steps.map((s, i) => (
        <li key={s.no} className="relative rounded-xl border border-white/10 bg-white/5 p-5 transition duration-200 hover:border-indigo-300/40 hover:bg-white/10 hover:shadow-lg hover:shadow-black/30 motion-safe:hover:-translate-y-1">
          <span className="text-xs font-semibold text-indigo-200">STEP {s.no}</span>
          <p className="mt-1 font-bold">{s.title}</p>
          <p className="mt-2 text-sm leading-relaxed text-white/60">{s.summary}</p>
          {i < steps.length - 1 && (
            <span aria-hidden className="absolute top-1/2 -right-2 z-10 hidden h-px w-4 bg-indigo-300/50 lg:block" />
          )}
        </li>
      ))}
    </ol>
  )
}
