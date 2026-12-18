"use client"

import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { useActionState } from "react"
import { CheckCircle2, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { submitInquiry, type InquiryState } from "@/app/actions/inquiry"
import { CLIENT_TYPE_LABEL, INQUIRY_TYPE_LABEL, type ClientType, type InquiryType } from "@/lib/types"
import { cn } from "@/lib/utils"

const initialState: InquiryState = { status: "idle" }

function ChoiceGroup<T extends string>({
  name,
  legend,
  options,
  defaultValue,
  error,
}: {
  name: string
  legend: string
  options: { value: T; label: string }[]
  defaultValue?: string
  error?: string
}) {
  return (
    <fieldset>
      <legend className="mb-2 text-sm font-medium">
        {legend} <span className="text-destructive">*</span>
      </legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <label key={o.value} className="cursor-pointer">
            <input
              type="radio"
              name={name}
              value={o.value}
              defaultChecked={defaultValue === o.value}
              className="peer sr-only"
            />
            <span className="block rounded-lg border bg-white px-4 py-2 text-sm transition peer-checked:border-primary peer-checked:bg-primary peer-checked:text-primary-foreground peer-focus-visible:ring-[3px] peer-focus-visible:ring-ring/50 hover:border-primary/40">
              {o.label}
            </span>
          </label>
        ))}
      </div>
      {error && <p className="mt-1.5 text-sm text-destructive">{error}</p>}
    </fieldset>
  )
}

function Field({
  id,
  label,
  required,
  error,
  children,
}: {
  id: string
  label: string
  required?: boolean
  error?: string
  children: React.ReactNode
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>
        {label} {required && <span className="text-destructive">*</span>}
      </Label>
      {children}
      {error && (
        <p id={`${id}-error`} className="text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  )
}

export function InquiryForm() {
  const params = useSearchParams()
  const [state, action, pending] = useActionState(submitInquiry, initialState)

  if (state.status === "success") {
    return (
      <div className="flex flex-col items-center rounded-2xl border bg-white px-6 py-16 text-center">
        <CheckCircle2 className="size-14 text-brand" />
        <h2 className="mt-5 text-2xl font-bold">상담 요청이 접수되었습니다</h2>
        <p className="mt-3 max-w-md leading-relaxed text-muted-foreground">
          담당자가 1영업일 안에 연락드리겠습니다. 그동안 레퍼런스를 둘러보세요.
        </p>
        {state.message && <p className="mt-4 text-sm text-amber-700">{state.message}</p>}
        <Button asChild variant="outline" className="mt-8">
          <Link href="/references">레퍼런스 보기</Link>
        </Button>
      </div>
    )
  }

  const v = state.values ?? {}
  const e = state.fieldErrors ?? {}
  const typeParam = params.get("type")
  const defaultType = v.inquiryType ?? (typeParam && typeParam in INQUIRY_TYPE_LABEL && typeParam !== "bootcamp" && typeParam !== "challenge" ? typeParam : undefined)
  const defaultMessage = v.message

  return (
    <form
      action={action}
      // 오류 후 다시 그릴 때 입력값을 유지하도록 key를 바꿔 기본값을 다시 적용합니다.
      key={JSON.stringify(v)}
      className="space-y-6 rounded-2xl border bg-white p-6 md:p-8"
      noValidate
    >
      <input type="hidden" name="source" value={`contact${typeParam ? `?type=${typeParam}` : ""}`} />
      {/* 스팸 방지용 숨김 필드 */}
      <div aria-hidden className="absolute -left-[9999px] h-0 overflow-hidden">
        <label>
          웹사이트
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <ChoiceGroup<InquiryType>
        name="inquiryType"
        legend="문의 유형"
        defaultValue={defaultType}
        error={e.inquiryType}
        // 부트캠프 상담은 /bootcamp/consult 전용 양식에서 받습니다.
        options={(Object.keys(INQUIRY_TYPE_LABEL) as InquiryType[]).filter((k) => k !== "bootcamp" && k !== "challenge").map((k) => ({
          value: k,
          label: INQUIRY_TYPE_LABEL[k],
        }))}
      />
      <ChoiceGroup<ClientType>
        name="clientType"
        legend="고객 유형"
        defaultValue={v.clientType}
        error={e.clientType}
        options={(Object.keys(CLIENT_TYPE_LABEL) as ClientType[]).map((k) => ({
          value: k,
          label: CLIENT_TYPE_LABEL[k],
        }))}
      />

      <div className="grid gap-5 md:grid-cols-2">
        <Field id="organization" label="회사·기관명" required error={e.organization}>
          <Input id="organization" name="organization" defaultValue={v.organization} aria-invalid={!!e.organization} autoComplete="organization" />
        </Field>
        <Field id="department" label="부서·직무" error={e.department}>
          <Input id="department" name="department" defaultValue={v.department} placeholder="예: 인사팀, 교무처" />
        </Field>
        <Field id="name" label="담당자명" required error={e.name}>
          <Input id="name" name="name" defaultValue={v.name} aria-invalid={!!e.name} autoComplete="name" />
        </Field>
        <Field id="phone" label="연락처" required error={e.phone}>
          <Input id="phone" name="phone" type="tel" defaultValue={v.phone} aria-invalid={!!e.phone} autoComplete="tel" placeholder="010-0000-0000" />
        </Field>
        <Field id="email" label="이메일" required error={e.email}>
          <Input id="email" name="email" type="email" defaultValue={v.email} aria-invalid={!!e.email} autoComplete="email" />
        </Field>
        <Field id="headcount" label="대상 인원">
          <Input id="headcount" name="headcount" defaultValue={v.headcount} placeholder="예: 30명 내외" />
        </Field>
        <Field id="preferredTiming" label="희망 시기">
          <Input id="preferredTiming" name="preferredTiming" defaultValue={v.preferredTiming} placeholder="예: 2027년 2월" />
        </Field>
      </div>

      <Field id="message" label="문의 내용">
        <Textarea
          id="message"
          name="message"
          rows={6}
          defaultValue={defaultMessage}
          placeholder="자동화하고 싶은 업무, 교육 대상, 궁금한 점을 자유롭게 적어 주세요."
        />
      </Field>

      <div className={cn("rounded-lg bg-muted/70 p-4", e.consent && "ring-1 ring-destructive")}>
        <div className="flex items-start gap-3">
          <Checkbox id="consent" name="consent" defaultChecked={v.consent === "on"} className="mt-0.5 bg-white" />
          <Label htmlFor="consent" className="leading-relaxed font-normal">
            <span>
              <strong className="font-semibold">[필수]</strong> 상담을 위한 개인정보 수집·이용에 동의합니다. 수집 항목:
              회사·기관명, 담당자명, 연락처, 이메일 / 보유 기간: 상담 완료 후 1년.{" "}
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
        {pending ? "접수 중..." : "상담 요청하기"}
      </Button>
    </form>
  )
}
