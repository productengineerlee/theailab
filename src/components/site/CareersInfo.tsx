import { Check, Mail } from "lucide-react"
import { careers } from "@/content/site"

/** 채용 공통 안내: 복지 · 전형 절차 · 지원 방법 */
export function CareersInfo() {
  return (
    <div className="grid gap-5 lg:grid-cols-3">
      <div className="rounded-2xl border bg-white p-6 md:p-7">
        <h3 className="text-lg font-bold">함께 일하는 방식</h3>
        <ul className="mt-4 space-y-2.5">
          {careers.benefits.map((b) => (
            <li key={b} className="flex gap-2 text-sm">
              <Check className="mt-0.5 size-4 shrink-0 text-brand" />
              {b}
            </li>
          ))}
        </ul>
      </div>

      <div className="rounded-2xl border bg-white p-6 md:p-7">
        <h3 className="text-lg font-bold">전형 절차</h3>
        <ol className="mt-4 space-y-3">
          {careers.process.map((p, i) => (
            <li key={p} className="flex items-center gap-3 text-sm">
              <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-brand-soft text-xs font-bold text-brand">
                {i + 1}
              </span>
              {p}
            </li>
          ))}
        </ol>
      </div>

      <div className="rounded-2xl bg-ink p-6 text-white md:p-7">
        <h3 className="text-lg font-bold">지원 방법</h3>
        <p className="mt-4 text-sm leading-relaxed text-white/75">{careers.documents}</p>
        <a
          href={`mailto:${careers.email}`}
          className="mt-5 inline-flex items-center gap-2 rounded-lg bg-white/10 px-4 py-2.5 text-sm font-semibold hover:bg-white/15"
        >
          <Mail className="size-4" /> {careers.email}
        </a>
      </div>
    </div>
  )
}
