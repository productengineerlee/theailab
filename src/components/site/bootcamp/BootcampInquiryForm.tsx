"use client"

import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { useActionState } from "react"
import { Check, CheckCircle2, Loader2 } from "lucide-react"
import { submitBootcampInquiry, type BootcampInquiryState } from "@/app/actions/bootcampInquiry"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { bootcampConsult } from "@/content/site"
import {
  BOOTCAMP_PICK_GROUPS,
  BOOTCAMP_PICK_UNDECIDED,
  BOOTCAMP_PICKS,
  BOOTCAMP_TYPE_LABEL,
  bootcampPickLabel,
} from "@/lib/types"
import { subsiteHref } from "@/lib/subsites"
import { cn } from "@/lib/utils"

const initialState: BootcampInquiryState = { status: "idle" }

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

/** 사업·유형 한 칸: 앞에 V 체크 상자가 있는 버튼. 고르면 상자에 체크가 표시됩니다. */
function PickChip({ value, label, checked, muted }: { value: string; label: string; checked: boolean; muted?: boolean }) {
  return (
    <label
      className={cn(
        "group flex cursor-pointer items-center gap-2 rounded-lg border bg-white py-2 pr-3.5 pl-3 text-sm transition select-none",
        "hover:border-primary/40 has-checked:border-primary has-checked:bg-brand-soft has-checked:font-semibold has-checked:text-primary",
        "has-focus-visible:ring-[3px] has-focus-visible:ring-ring/50",
        muted && "border-dashed text-muted-foreground has-checked:border-solid",
      )}
    >
      <input
        type="checkbox"
        name="picks"
        value={value}
        defaultChecked={checked}
        aria-label={bootcampPickLabel(value)}
        className="sr-only"
      />
      <span
        aria-hidden
        className="flex size-4 shrink-0 items-center justify-center rounded border border-muted-foreground/40 bg-white text-white transition group-has-checked:border-primary group-has-checked:bg-primary"
      >
        <Check className="size-3 opacity-0 group-has-checked:opacity-100" strokeWidth={3} />
      </span>
      {label}
    </label>
  )
}

export function BootcampInquiryForm() {
  const params = useSearchParams()
  const [state, action, pending] = useActionState(submitBootcampInquiry, initialState)

  if (state.status === "success") {
    return (
      <div className="flex flex-col items-center rounded-2xl border bg-white px-6 py-16 text-center">
        <CheckCircle2 className="size-14 text-brand" />
        <h2 className="mt-5 text-2xl font-bold">{bootcampConsult.success.title}</h2>
        <p className="mt-3 max-w-md leading-relaxed text-muted-foreground">{bootcampConsult.success.body}</p>
        {state.message && <p className="mt-4 text-sm text-amber-700">{state.message}</p>}
        <Button asChild variant="outline" className="mt-8">
          <Link href={subsiteHref("/bootcamp")}>{bootcampConsult.success.cta}</Link>
        </Button>
      </div>
    )
  }

  const v = state.values ?? {}
  const e = state.fieldErrors ?? {}
  const str = (k: string) => (typeof v[k] === "string" ? (v[k] as string) : undefined)

  const bizParam = params.get("biz")
  const typeParam = params.get("type")
  // 제안서에서 넘어오면 해당 사업·유형을 미리 선택 (유형이 없으면 그 사업의 '유형 미정')
  const fromParams = bizParam ? `${bizParam}:${typeParam ?? "any"}` : null
  const defaultPicks: string[] = Array.isArray(v.picks)
    ? v.picks
    : fromParams && BOOTCAMP_PICKS.includes(fromParams)
      ? [fromParams]
      : []

  return (
    <form
      action={action}
      // 오류 후 다시 그릴 때 입력값을 유지하도록 key를 바꿔 기본값을 다시 적용합니다.
      key={JSON.stringify(v)}
      className="space-y-6 rounded-2xl border bg-white p-6 md:p-8"
      noValidate
    >
      <input type="hidden" name="source" value={`bootcamp/consult${params.size ? `?${params.toString()}` : ""}`.slice(0, 100)} />
      {/* 스팸 방지용 숨김 필드 */}
      <div aria-hidden className="absolute -left-[9999px] h-0 overflow-hidden">
        <label>
          웹사이트
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <fieldset>
        <legend className="text-sm font-medium">
          관심 사업·유형 <span className="text-destructive">*</span>{" "}
          <span className="font-normal text-muted-foreground">(여러 개 선택 가능)</span>
        </legend>
        <div className={cn("mt-2 divide-y rounded-xl border", e.picks && "border-destructive")}>
          {BOOTCAMP_PICK_GROUPS.map((g) => (
            <div key={g.business} className="flex flex-col gap-3 p-4 md:flex-row md:items-center md:gap-4">
              <p className="shrink-0 text-sm font-semibold md:w-32">{g.label}</p>
              <div className="flex flex-wrap gap-2">
                {g.types.map((t) => (
                  <PickChip
                    key={t}
                    value={`${g.business}:${t}`}
                    label={BOOTCAMP_TYPE_LABEL[t]}
                    checked={defaultPicks.includes(`${g.business}:${t}`)}
                  />
                ))}
                <PickChip
                  value={`${g.business}:any`}
                  label={BOOTCAMP_TYPE_LABEL.any}
                  checked={defaultPicks.includes(`${g.business}:any`)}
                  muted
                />
              </div>
            </div>
          ))}
          <div className="flex p-4">
            <PickChip
              value={BOOTCAMP_PICK_UNDECIDED}
              label={bootcampPickLabel(BOOTCAMP_PICK_UNDECIDED)}
              checked={defaultPicks.includes(BOOTCAMP_PICK_UNDECIDED)}
              muted
            />
          </div>
        </div>
        <p className="mt-2 text-sm text-muted-foreground">
          사업만 정하셨으면 그 사업의 &lsquo;유형 미정&rsquo;을 골라 주세요.
        </p>
        {e.picks && <p className="mt-1.5 text-sm text-destructive">{e.picks}</p>}
      </fieldset>

      <div className="grid gap-5 md:grid-cols-2">
        <Field id="organization" label="대학·기관명" required error={e.organization}>
          <Input id="organization" name="organization" defaultValue={str("organization")} aria-invalid={!!e.organization} autoComplete="organization" placeholder="예: ○○대학교" />
        </Field>
        <Field id="department" label="소속 (사업단·부서)">
          <Input id="department" name="department" defaultValue={str("department")} placeholder="예: 첨단산업 인재양성 사업단" />
        </Field>
        <Field id="name" label="담당자명" required error={e.name}>
          <Input id="name" name="name" defaultValue={str("name")} aria-invalid={!!e.name} autoComplete="name" />
        </Field>
        <Field id="phone" label="연락처" required error={e.phone}>
          <Input id="phone" name="phone" type="tel" defaultValue={str("phone")} aria-invalid={!!e.phone} autoComplete="tel" placeholder="010-0000-0000" />
        </Field>
        <Field id="email" label="이메일" required error={e.email}>
          <Input id="email" name="email" type="email" defaultValue={str("email")} aria-invalid={!!e.email} autoComplete="email" />
        </Field>
        <Field id="headcount" label="예상 인원">
          <Input id="headcount" name="headcount" defaultValue={str("headcount")} placeholder="예: 트랙별 30명" />
        </Field>
        <Field id="preferredTiming" label="운영 희망 시기">
          <Input id="preferredTiming" name="preferredTiming" defaultValue={str("preferredTiming")} placeholder="예: 2027년 1학기, 여름 계절학기" />
        </Field>
      </div>

      <Field id="message" label="문의 내용">
        <Textarea
          id="message"
          name="message"
          rows={6}
          defaultValue={str("message")}
          placeholder="예산 규모, 학생 전공·수준, 원하시는 과목이나 자격, 궁금한 점을 자유롭게 적어 주세요."
        />
      </Field>

      <div className={cn("rounded-lg bg-muted/70 p-4", e.consent && "ring-1 ring-destructive")}>
        <div className="flex items-start gap-3">
          <Checkbox id="consent" name="consent" defaultChecked={str("consent") === "on"} className="mt-0.5 bg-white" />
          <Label htmlFor="consent" className="leading-relaxed font-normal">
            <span>
              <strong className="font-semibold">[필수]</strong> 상담을 위한 개인정보 수집·이용에 동의합니다. 수집 항목:
              대학·기관명, 담당자명, 연락처, 이메일 / 보유 기간: 상담 완료 후 1년.{" "}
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
        {pending ? "접수 중..." : bootcampConsult.submit}
      </Button>
    </form>
  )
}
