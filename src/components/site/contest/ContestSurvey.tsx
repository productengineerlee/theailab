"use client"

import type { FormEvent, ReactNode } from "react"
import { Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { knsu2026, knsu2026Form } from "@/content/site"
import type { ContestPhase } from "@/lib/contest"
import { cn } from "@/lib/utils"

const t = knsu2026Form.survey
const { basic, rating, open } = knsu2026.survey

interface ContestSurveyProps {
  hidden?: boolean
  className?: string
  phase: ContestPhase
  surveyed: boolean
  student: boolean
  pending: boolean
  message: ReactNode
  onSubmit: (ev: FormEvent<HTMLFormElement>) => void
}

/** 만족도 조사. 답변은 신청 정보와 연결되지 않게 저장합니다. */
export function ContestSurvey({ hidden, className, phase, surveyed, student, pending, message, onSubmit }: ContestSurveyProps) {
  const body = surveyed ? t.done : phase === "before" ? t.before : phase === "after" ? t.closed : t.open
  return (
    <section hidden={hidden} className={cn(className, phase === "before" && "border-dashed")}>
      <h2 className="text-xl font-bold">{t.title}</h2>
      <p className={cn("mt-1.5 leading-relaxed", surveyed ? "font-semibold text-emerald-700" : "text-muted-foreground")}>{body}</p>
      {!surveyed && student && phase !== "after" && <p className="mt-1.5 leading-relaxed font-medium">{t.mileage}</p>}
      {!surveyed && phase === "open" && (
        <form onSubmit={onSubmit} className="mt-6 space-y-7" noValidate>
          {basic.map((b, i) => (
            <Choice key={b.q} name={`basic${i}`} question={`${i + 1}. ${b.q}`} options={b.options.map((o) => ({ value: o, label: o }))} />
          ))}
          {rating.map((r, i) =>
            r.off ? (
              <p key={r.q} className="text-sm leading-relaxed text-muted-foreground">
                <del>
                  {basic.length + i + 1}. {r.q}
                </del>
              </p>
            ) : (
              <Choice key={r.q} name={`rating${i}`} question={`${basic.length + i + 1}. ${r.q}`} options={t.scale.map((label, k) => ({ value: String(5 - k), label }))} />
            ),
          )}
          {open.map((q, i) => (
            <div key={q} className="space-y-2">
              <Label htmlFor={`open${i}`} className="leading-relaxed">
                {basic.length + rating.length + i + 1}. {q}
              </Label>
              <Textarea id={`open${i}`} name={`open${i}`} rows={3} maxLength={1000} placeholder={t.openHint} />
            </div>
          ))}
          {!pending && message}
          <div className="space-y-2">
            <Button type="submit" size="lg" className="w-full" disabled={pending}>
              {pending && <Loader2 className="animate-spin" />}
              {t.submit}
            </Button>
            <p className="text-center text-sm text-muted-foreground">{t.submitNote}</p>
          </div>
        </form>
      )}
    </section>
  )
}

/** 보기 하나를 고르는 문항 */
export function Choice({ name, question, options }: { name: string; question: string; options: { value: string; label: string }[] }) {
  return (
    <fieldset>
      <legend className="text-sm leading-relaxed font-medium">{question}</legend>
      <div className="mt-2 flex flex-wrap gap-2">
        {options.map((o) => (
          <label
            key={o.value}
            className="cursor-pointer rounded-lg border px-3.5 py-2 text-sm transition has-checked:border-brand has-checked:bg-brand-soft has-checked:font-semibold has-checked:text-brand has-focus-visible:ring-[3px] has-focus-visible:ring-ring/50"
          >
            <input type="radio" name={name} value={o.value} className="sr-only" />
            {o.label}
          </label>
        ))}
      </div>
    </fieldset>
  )
}
