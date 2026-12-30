"use client"

import Link from "next/link"
import { startTransition, useActionState, useState } from "react"
import { CheckCircle2, Copy, Loader2, UserPlus, X } from "lucide-react"
import { toast } from "sonner"
import { submitPotenEntry, type PotenApplyState } from "@/app/actions/poten"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { eduPoten, eduPotenForm } from "@/content/site"
import type { PotenTrack } from "@/lib/poten"
import { subsiteHref } from "@/lib/subsites"
import { cn } from "@/lib/utils"

const t = eduPotenForm.apply
const f = t.fields
const radioCard = "cursor-pointer border transition has-checked:border-brand has-checked:bg-brand-soft has-focus-visible:ring-[3px] has-focus-visible:ring-ring/50"

interface TextFieldProps {
  id: string
  name: string
  label: string
  error?: string
  hint?: string
  type?: string
  autoComplete?: string
  inputMode?: "numeric" | "tel"
  maxLength?: number
}

function TextField({ id, name, label, error, hint, ...input }: TextFieldProps) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>
        {label} <span className="text-destructive">*</span>
      </Label>
      <Input id={id} name={name} placeholder={hint} aria-invalid={!!error} aria-describedby={error ? `${id}-error` : undefined} className="bg-white" {...input} />
      {error && (
        <p id={`${id}-error`} className="text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  )
}

const MAX_MEMBERS = 6

interface PotenApplyFormProps {
  /** 시험 운영 중이면 접수 화면에 시험 신청임을 알립니다. */
  trial: boolean
}

/** 참가 신청. 트랙에 따라 개인 또는 팀 칸을 보입니다. 팀은 대표자가 팀원까지 함께 적습니다. */
export function PotenApplyForm({ trial }: PotenApplyFormProps) {
  const [state, action, pending] = useActionState<PotenApplyState, FormData>(submitPotenEntry, { status: "idle" })
  const [track, setTrack] = useState<PotenTrack>("learning")
  const [visionTeam, setVisionTeam] = useState(false)
  // 팀원 칸의 열쇠. 가운데 사람을 빼도 다른 칸에 적은 내용이 남게 합니다. 0은 대표자입니다.
  const [slots, setSlots] = useState([0, 1, 2])
  // 오류는 낼 때의 자리 번호로 오므로, 사람을 더하거나 빼면 엉뚱한 칸에 붙지 않게 숨깁니다.
  const [stale, setStale] = useState(false)

  if (state.status === "success" && state.receiptNo) return <ApplySuccess receiptNo={state.receiptNo} trial={trial} />

  const team = track === "creative" || (track === "vision" && visionTeam)
  const min = track === "creative" ? 3 : 2
  const people = team ? slots : [0]
  const e = stale ? {} : (state.fieldErrors ?? {})
  const change = (apply: () => void) => {
    apply()
    setStale(true)
  }
  const fill = (n: number) => setSlots((s) => (s.length >= n ? s : [...s, ...Array.from({ length: n - s.length }, (_, i) => Math.max(...s) + 1 + i)]))

  return (
    <form
      // 액션이 끝나면 입력값이 지워지지 않게 직접 제출합니다.
      onSubmit={(ev) => {
        ev.preventDefault()
        const fd = new FormData(ev.currentTarget)
        setStale(false)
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
        <div className="mt-2 grid gap-3 md:grid-cols-3">
          {eduPoten.tracks.map((k) => (
            <label key={k.key} className={cn(radioCard, "rounded-xl p-4")}>
              <input
                type="radio"
                name="track"
                value={k.key}
                checked={track === k.key}
                onChange={() =>
                  change(() => {
                    setTrack(k.key)
                    if (k.key === "creative") fill(3)
                  })
                }
                className="sr-only"
              />
              <span className="block text-sm text-muted-foreground">{k.tag}</span>
              <span className="block font-bold">{k.name}</span>
              <span className="mt-1 block text-sm font-semibold text-brand">{k.join}</span>
            </label>
          ))}
        </div>
      </fieldset>

      {track === "vision" && (
        <fieldset>
          <legend className="text-sm font-medium">
            {t.joinLegend} <span className="text-destructive">*</span>
          </legend>
          <div className="mt-2 flex gap-2">
            {t.joins.map((j) => (
              <label key={j.value} className={cn(radioCard, "rounded-lg px-5 py-2 text-sm has-checked:font-semibold has-checked:text-brand")}>
                <input type="radio" name="join" value={j.value} checked={visionTeam === (j.value === "team")} onChange={() => change(() => setVisionTeam(j.value === "team"))} className="sr-only" />
                {j.label}
              </label>
            ))}
          </div>
        </fieldset>
      )}

      {team && <TextField id="teamName" name="teamName" label={t.teamName} error={e.teamName} maxLength={50} />}

      <div className="space-y-4">
        {people.map((slot, i) => (
          <fieldset key={slot} className="rounded-xl bg-muted/50 p-4 md:p-5">
            <legend className="sr-only">{!team ? t.soloTitle : i === 0 ? t.leader : `${t.member} ${i}`}</legend>
            <div className="mb-4 flex h-8 items-center justify-between">
              <p className="font-bold">{!team ? t.soloTitle : i === 0 ? t.leader : `${t.member} ${i}`}</p>
              {i > 0 && people.length > min && (
                <Button type="button" variant="ghost" size="sm" onClick={() => change(() => setSlots((s) => s.filter((x) => x !== slot)))} aria-label={`${t.member} ${i} ${t.removeMember}`}>
                  <X /> {t.removeMember}
                </Button>
              )}
            </div>
            <div className={cn("grid gap-5 sm:grid-cols-2", i > 0 && "lg:grid-cols-3")}>
              <TextField id={`name-${slot}`} name="name" label={f.name} error={e[`name${i}`]} autoComplete={i === 0 ? "name" : "off"} maxLength={50} />
              <TextField id={`studentNo-${slot}`} name="studentNo" label={f.studentNo} error={e[`studentNo${i}`]} inputMode="numeric" autoComplete="off" maxLength={20} />
              <TextField id={`department-${slot}`} name="department" label={f.department} hint={f.departmentHint} error={e[`department${i}`]} autoComplete="off" maxLength={100} />
              {i === 0 && <TextField id="phone" name="phone" label={team ? f.leaderPhone : f.phone} hint={f.phoneHint} error={e.phone} type="tel" autoComplete="tel" />}
            </div>
          </fieldset>
        ))}
        {team && people.length < MAX_MEMBERS && (
          <Button type="button" variant="outline" onClick={() => change(() => fill(slots.length + 1))}>
            <UserPlus /> {t.addMember} ({people.length}/{MAX_MEMBERS}명)
          </Button>
        )}
      </div>

      <div>
        <p className="text-sm font-medium">{t.consentTitle}</p>
        <div className="mt-2 divide-y rounded-xl border">
          {t.consents
            .filter((c) => !c.team || team)
            .map((c) => (
              <div key={c.key} className={cn("p-4", e[c.key] && "bg-destructive/5")}>
                <label className="flex cursor-pointer items-start gap-3">
                  <input type="checkbox" name={c.key} className="mt-1 size-4 shrink-0 accent-brand" />
                  <span className="leading-relaxed">
                    <strong className="font-semibold">[{c.required ? t.required : t.optional}]</strong> {c.label}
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

      {state.status === "error" && state.message && !stale && (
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
      <Button variant="ghost" size="sm" className="mt-2" onClick={() => navigator.clipboard.writeText(receiptNo).then(() => toast.success(s.copied))}>
        <Copy /> {s.copy}
      </Button>
      <p className="mt-4 max-w-md leading-relaxed text-muted-foreground">{s.body}</p>
      {trial && <p className="mt-4 max-w-md rounded-lg bg-amber-50 p-3 text-sm leading-relaxed text-amber-950">{eduPotenForm.trial.applied}</p>}
      <Button asChild className="mt-8">
        <Link href={subsiteHref(`/challenge/${eduPoten.slug}/my`)}>{s.next}</Link>
      </Button>
    </div>
  )
}
