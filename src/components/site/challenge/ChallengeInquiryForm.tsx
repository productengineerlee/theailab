"use client"

import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { useActionState } from "react"
import { Check, CheckCircle2, Loader2 } from "lucide-react"
import { submitChallengeInquiry, type ChallengeInquiryState } from "@/app/actions/challengeInquiry"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { challengeConsult as cc } from "@/content/site"
import { CHALLENGE_FORMAT_LABEL, CHALLENGE_FORMATS, CLIENT_TYPE_LABEL, type ClientType } from "@/lib/types"
import { subsiteHref } from "@/lib/subsites"
import { cn } from "@/lib/utils"

const initialState: ChallengeInquiryState = { status: "idle" }
const CLIENT_TYPES = Object.keys(CLIENT_TYPE_LABEL) as ClientType[]

interface FieldProps {
  id: string
  label: string
  required?: boolean
  error?: string
  children: React.ReactNode
}

function Field({ id, label, required, error, children }: FieldProps) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>
        {label} {required && <span className="text-destructive">*</span>}
      </Label>
      {children}
      {error && <p className="text-sm text-destructive">{error}</p>}
    </div>
  )
}

interface ChipProps {
  type: "checkbox" | "radio"
  name: string
  value: string
  label: string
  checked: boolean
  muted?: boolean
}

/** 고르면 체크 표시가 나오는 선택 칩 (여러 개 고르기 / 하나 고르기) */
function Chip({ type, name, value, label, checked, muted }: ChipProps) {
  return (
    <label
      className={cn(
        "group flex cursor-pointer items-center gap-2 rounded-lg border bg-white py-2 pr-3.5 pl-3 text-sm transition select-none",
        "hover:border-primary/40 has-checked:border-primary has-checked:bg-brand-soft has-checked:font-semibold has-checked:text-primary",
        "has-focus-visible:ring-[3px] has-focus-visible:ring-ring/50",
        muted && "border-dashed text-muted-foreground has-checked:border-solid",
      )}
    >
      <input type={type} name={name} value={value} defaultChecked={checked} className="sr-only" />
      <span
        aria-hidden
        className={cn(
          "flex size-4 shrink-0 items-center justify-center border border-muted-foreground/40 bg-white text-white transition group-has-checked:border-primary group-has-checked:bg-primary",
          type === "radio" ? "rounded-full" : "rounded",
        )}
      >
        <Check className="size-3 opacity-0 group-has-checked:opacity-100" strokeWidth={3} />
      </span>
      {label}
    </label>
  )
}

export function ChallengeInquiryForm() {
  const params = useSearchParams()
  const [state, action, pending] = useActionState(submitChallengeInquiry, initialState)

  if (state.status === "success") {
    return (
      <div className="flex flex-col items-center rounded-2xl border bg-white px-6 py-16 text-center">
        <CheckCircle2 className="size-14 text-brand" />
        <h2 className="mt-5 text-2xl font-bold">{cc.success.title}</h2>
        <p className="mt-3 max-w-md leading-relaxed text-muted-foreground">{cc.success.body}</p>
        {state.message && <p className="mt-4 text-sm text-amber-700">{state.message}</p>}
        <Button asChild variant="outline" className="mt-8">
          <Link href={subsiteHref("/challenge")}>{cc.success.cta}</Link>
        </Button>
      </div>
    )
  }

  const v = state.values ?? {}
  const e = state.fieldErrors ?? {}
  const str = (k: string) => (typeof v[k] === "string" ? (v[k] as string) : undefined)
  const f = cc.fields

  // 대회 안내에서 ?format=contest 처럼 넘어오면 미리 선택합니다.
  const formatParam = params.get("format")
  const defaultFormats: string[] = Array.isArray(v.formats)
    ? v.formats
    : formatParam && (CHALLENGE_FORMATS as readonly string[]).includes(formatParam)
      ? [formatParam]
      : []
  const defaultClientType = str("clientType") ?? "university"

  return (
    <form
      action={action}
      // 오류 후 다시 그릴 때 입력값을 유지하도록 key를 바꿔 기본값을 다시 적용합니다.
      key={JSON.stringify(v)}
      className="space-y-6 rounded-2xl border bg-white p-6 md:p-8"
      noValidate
    >
      <input type="hidden" name="source" value={`challenge/consult${params.size ? `?${params.toString()}` : ""}`.slice(0, 100)} />
      {/* 스팸 방지용 숨김 필드 */}
      <div aria-hidden className="absolute -left-[9999px] h-0 overflow-hidden">
        <label>
          웹사이트
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <fieldset>
        <legend className="text-sm font-medium">
          {cc.formatsLegend} <span className="text-destructive">*</span>
        </legend>
        <div className={cn("mt-2 flex flex-wrap gap-2 rounded-xl border p-4", e.formats && "border-destructive")}>
          {CHALLENGE_FORMATS.map((k) => (
            <Chip
              key={k}
              type="checkbox"
              name="formats"
              value={k}
              label={CHALLENGE_FORMAT_LABEL[k]}
              checked={defaultFormats.includes(k)}
              muted={k === "undecided"}
            />
          ))}
        </div>
        <p className="mt-2 text-sm text-muted-foreground">{cc.formatsHint}</p>
        {e.formats && <p className="mt-1.5 text-sm text-destructive">{e.formats}</p>}
      </fieldset>

      <fieldset>
        <legend className="text-sm font-medium">
          {cc.clientTypeLegend} <span className="text-destructive">*</span>
        </legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {CLIENT_TYPES.map((k) => (
            <Chip key={k} type="radio" name="clientType" value={k} label={CLIENT_TYPE_LABEL[k]} checked={defaultClientType === k} />
          ))}
        </div>
        {e.clientType && <p className="mt-1.5 text-sm text-destructive">{e.clientType}</p>}
      </fieldset>

      <div className="grid gap-5 md:grid-cols-2">
        <Field id="organization" label={f.organization.label} required error={e.organization}>
          <Input id="organization" name="organization" defaultValue={str("organization")} aria-invalid={!!e.organization} autoComplete="organization" placeholder={f.organization.placeholder} />
        </Field>
        <Field id="department" label={f.department.label}>
          <Input id="department" name="department" defaultValue={str("department")} placeholder={f.department.placeholder} />
        </Field>
        <Field id="name" label={f.name.label} required error={e.name}>
          <Input id="name" name="name" defaultValue={str("name")} aria-invalid={!!e.name} autoComplete="name" />
        </Field>
        <Field id="phone" label={f.phone.label} required error={e.phone}>
          <Input id="phone" name="phone" type="tel" defaultValue={str("phone")} aria-invalid={!!e.phone} autoComplete="tel" placeholder={f.phone.placeholder} />
        </Field>
        <Field id="email" label={f.email.label} required error={e.email}>
          <Input id="email" name="email" type="email" defaultValue={str("email")} aria-invalid={!!e.email} autoComplete="email" />
        </Field>
        <Field id="headcount" label={f.headcount.label}>
          <Input id="headcount" name="headcount" defaultValue={str("headcount")} placeholder={f.headcount.placeholder} />
        </Field>
        <Field id="preferredTiming" label={f.preferredTiming.label}>
          <Input id="preferredTiming" name="preferredTiming" defaultValue={str("preferredTiming")} placeholder={f.preferredTiming.placeholder} />
        </Field>
      </div>

      <Field id="message" label={f.message.label}>
        <Textarea id="message" name="message" rows={6} defaultValue={str("message")} placeholder={f.message.placeholder} />
      </Field>

      <div className={cn("rounded-lg bg-muted/70 p-4", e.consent && "ring-1 ring-destructive")}>
        <div className="flex items-start gap-3">
          <Checkbox id="consent" name="consent" defaultChecked={str("consent") === "on"} className="mt-0.5 bg-white" />
          <Label htmlFor="consent" className="leading-relaxed font-normal">
            <span>
              <strong className="font-semibold">[필수]</strong> {cc.consent}{" "}
              <Link href="/privacy" className="underline" target="_blank">
                자세히 보기
              </Link>
            </span>
          </Label>
        </div>
        {e.consent && <p className="mt-2 text-sm text-destructive">{e.consent}</p>}
      </div>

      {state.status === "error" && state.message && (
        <p role="alert" className="rounded-lg bg-destructive/10 p-3 text-sm text-destructive">
          {state.message}
        </p>
      )}

      <Button type="submit" size="lg" className="w-full" disabled={pending}>
        {pending && <Loader2 className="animate-spin" />}
        {pending ? cc.pending : cc.submit}
      </Button>
    </form>
  )
}
