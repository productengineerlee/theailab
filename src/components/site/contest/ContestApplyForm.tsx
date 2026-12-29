"use client"

import Link from "next/link"
import { startTransition, useActionState, useState } from "react"
import { CheckCircle2, Copy, Loader2 } from "lucide-react"
import { toast } from "sonner"
import { submitContestEntry, type ContestApplyState } from "@/app/actions/contest"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { knsu2026, knsu2026Form } from "@/content/site"
import type { ContestTrack } from "@/lib/contest"
import { subsiteHref } from "@/lib/subsites"
import { cn } from "@/lib/utils"

const t = knsu2026Form.apply
const f = t.fields

interface TextFieldProps {
  name: string
  label: string
  error?: string
  hint?: string
  type?: string
  autoComplete?: string
  inputMode?: "numeric" | "tel"
}

function TextField({ name, label, error, hint, ...input }: TextFieldProps) {
  return (
    <div className="space-y-2">
      <Label htmlFor={name}>
        {label} <span className="text-destructive">*</span>
      </Label>
      <Input id={name} name={name} placeholder={hint} aria-invalid={!!error} aria-describedby={error ? `${name}-error` : undefined} {...input} />
      {error && (
        <p id={`${name}-error`} className="text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  )
}

interface ContestApplyFormProps {
  /** 시험 운영 중이면 접수 화면에 시험 신청임을 알립니다. */
  trial?: boolean
}

/** 참가 신청. 트랙을 고르면 필요한 칸만 보입니다. (A: 이름·학번·학과·연락처, B: 구분·소속·이름·연락처) */
export function ContestApplyForm({ trial = false }: ContestApplyFormProps) {
  const [state, action, pending] = useActionState<ContestApplyState, FormData>(submitContestEntry, { status: "idle" })
  const [track, setTrack] = useState<ContestTrack>("student")
  const e = state.fieldErrors ?? {}

  if (state.status === "success" && state.receiptNo) return <ApplySuccess receiptNo={state.receiptNo} trial={trial} />

  return (
    <form
      // 액션이 끝나면 입력값이 지워지지 않게 직접 제출합니다.
      onSubmit={(ev) => {
        ev.preventDefault()
        const fd = new FormData(ev.currentTarget)
        startTransition(() => action(fd))
      }}
      className="space-y-7 rounded-2xl border bg-white p-6 md:p-8"
      noValidate
    >
      <div aria-hidden className="absolute -left-[9999px] h-0 overflow-hidden">
        <label>
          웹사이트
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <fieldset>
        <legend className="text-sm font-medium">
          {t.trackLegend} <span className="text-destructive">*</span>
        </legend>
        <div className="mt-2 grid gap-3 sm:grid-cols-2">
          {knsu2026.tracks.map((k) => (
            <label key={k.key} className="cursor-pointer rounded-xl border p-4 transition has-checked:border-brand has-checked:bg-brand-soft has-focus-visible:ring-[3px] has-focus-visible:ring-ring/50">
              <input type="radio" name="track" value={k.key} checked={track === k.key} onChange={() => setTrack(k.key)} className="sr-only" />
              <span className="block font-bold">
                {k.tag} · {k.name}
              </span>
              <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">{k.target}</span>
            </label>
          ))}
        </div>
        {e.track && <p className="mt-1.5 text-sm text-destructive">{e.track}</p>}
      </fieldset>

      {track === "student" ? (
        <div key="student" className="grid gap-5 sm:grid-cols-2">
          <TextField name="name" label={f.name} error={e.name} autoComplete="name" />
          <TextField name="studentNo" label={f.studentNo} error={e.studentNo} inputMode="numeric" />
          <TextField name="department" label={f.studentDept} error={e.department} hint={f.studentDeptHint} />
          <TextField name="phone" label={f.phone} error={e.phone} hint={f.phoneHint} type="tel" autoComplete="tel" />
        </div>
      ) : (
        <div key="staff" className="grid gap-5 sm:grid-cols-2">
          <fieldset className="sm:col-span-2">
            <legend className="text-sm font-medium">
              {f.staffType} <span className="text-destructive">*</span>
            </legend>
            <div className="mt-2 flex gap-2">
              {t.staffTypes.map((s) => (
                <label key={s.value} className="cursor-pointer rounded-lg border px-5 py-2 text-sm transition has-checked:border-brand has-checked:bg-brand-soft has-checked:font-semibold has-checked:text-brand has-focus-visible:ring-[3px] has-focus-visible:ring-ring/50">
                  <input type="radio" name="staffType" value={s.value} className="sr-only" />
                  {s.label}
                </label>
              ))}
            </div>
            {e.staffType && <p className="mt-1.5 text-sm text-destructive">{e.staffType}</p>}
          </fieldset>
          <TextField name="department" label={f.staffDept} error={e.department} hint={f.staffDeptHint} />
          <TextField name="name" label={f.name} error={e.name} autoComplete="name" />
          <TextField name="phone" label={f.phone} error={e.phone} hint={f.phoneHint} type="tel" autoComplete="tel" />
        </div>
      )}

      <div>
        <p className="text-sm font-medium">{t.consentTitle}</p>
        <div className="mt-2 divide-y rounded-xl border">
          {t.consents.map((c) => (
            <div key={c.key} className={cn("p-4", e[c.key] && "bg-destructive/5")}>
              <label className="flex cursor-pointer items-start gap-3">
                <input type="checkbox" name={c.key} className="mt-1 size-4 shrink-0 accent-brand" />
                <span className="leading-relaxed">
                  <strong className="font-semibold">[{c.required ? knsu2026.requiredLabel : knsu2026.optionalLabel}]</strong> {c.label}
                </span>
              </label>
              <ul className="mt-2 space-y-1 pl-7 text-sm leading-relaxed text-muted-foreground">
                {c.details.map((x) => (
                  <li key={x}>· {x}</li>
                ))}
              </ul>
              {e[c.key] && <p className="mt-2 pl-7 text-sm text-destructive">{e[c.key]}</p>}
            </div>
          ))}
        </div>
      </div>

      {state.status === "error" && state.message && (
        <p role="alert" className="rounded-lg bg-destructive/10 p-3 text-sm text-destructive">
          {state.message}
        </p>
      )}

      <Button type="submit" size="lg" className="w-full" disabled={pending}>
        {pending && <Loader2 className="animate-spin" />}
        {pending ? t.pending : t.submit}
      </Button>
    </form>
  )
}

function ApplySuccess({ receiptNo, trial }: { receiptNo: string; trial: boolean }) {
  const s = t.success
  return (
    <div className="flex flex-col items-center rounded-2xl border bg-white px-6 py-14 text-center" role="status">
      <CheckCircle2 className="size-14 text-brand" />
      <h2 className="mt-5 text-2xl font-bold">{s.title}</h2>
      <p className="mt-6 rounded-xl bg-brand-soft px-6 py-4 font-mono text-2xl font-bold tracking-wider text-brand">{receiptNo}</p>
      <Button
        variant="ghost"
        size="sm"
        className="mt-2"
        onClick={() => navigator.clipboard.writeText(receiptNo).then(() => toast.success(s.copied))}
      >
        <Copy /> {s.copy}
      </Button>
      <p className="mt-4 max-w-md leading-relaxed text-muted-foreground">{s.body}</p>
      {trial && <p className="mt-4 max-w-md rounded-lg bg-amber-50 p-3 text-sm leading-relaxed text-amber-950">{knsu2026Form.trial.applied}</p>}
      <Button asChild className="mt-8">
        <Link href={subsiteHref(`/challenge/${knsu2026.slug}/my`)}>{s.next}</Link>
      </Button>
    </div>
  )
}
