"use client"

import Link from "next/link"
import { startTransition, useActionState, useState, type FormEvent, type ReactNode } from "react"
import { CheckCircle2, Loader2, Plus, Trash2 } from "lucide-react"
import { submitPartner, type PartnerState } from "@/app/actions/partner"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { bootcampPartner as bp } from "@/content/site"
import type { PartnerWay } from "@/lib/types"
import { cn } from "@/lib/utils"

const initialState: PartnerState = { status: "idle" }

type Option = string | { value: string; label: string }
const optValue = (o: Option) => (typeof o === "string" ? o : o.value)
const optLabel = (o: Option) => (typeof o === "string" ? o : o.label)

interface ChipsProps {
  name: string
  legend: string
  options: readonly Option[]
  /** 여러 개 고르기(체크박스) / 하나 고르기(라디오) */
  multiple?: boolean
  required?: boolean
  error?: string
  hint?: string
}

/** 버튼처럼 보이는 체크박스·라디오 묶음 */
function Chips({ name, legend, options, multiple, required, error, hint }: ChipsProps) {
  return (
    <fieldset>
      <legend className="mb-2 text-sm font-medium">
        {legend} {required && <span className="text-destructive">*</span>}
        {hint && <span className="ml-1 font-normal text-muted-foreground">{hint}</span>}
      </legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <label key={optValue(o)} className="cursor-pointer">
            <input type={multiple ? "checkbox" : "radio"} name={name} value={optValue(o)} className="peer sr-only" />
            <span className="block rounded-lg border bg-white px-3.5 py-2 text-sm transition peer-checked:border-primary peer-checked:bg-primary peer-checked:text-primary-foreground peer-focus-visible:ring-[3px] peer-focus-visible:ring-ring/50 hover:border-primary/40">
              {optLabel(o)}
            </span>
          </label>
        ))}
      </div>
      {error && <p className="mt-1.5 text-sm text-destructive">{error}</p>}
    </fieldset>
  )
}

interface FieldProps {
  id: string
  label: string
  required?: boolean
  error?: string
  children: ReactNode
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

function Block({ no, title, description, children }: { no: string; title: string; description?: string; children: ReactNode }) {
  return (
    <section className="space-y-5 border-t pt-8 first-of-type:border-t-0 first-of-type:pt-0">
      <div>
        <p className="text-sm font-semibold text-brand">{no}</p>
        <h2 className="mt-1 text-xl font-bold">{title}</h2>
        {description && <p className="mt-1 text-sm text-muted-foreground">{description}</p>}
      </div>
      {children}
    </section>
  )
}

const selectClass =
  "h-9 w-full rounded-md border border-input bg-transparent px-3 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 aria-invalid:border-destructive"

export function PartnerForm() {
  const [state, action, pending] = useActionState(submitPartner, initialState)
  const [ways, setWays] = useState<PartnerWay[]>([])
  // 문제 칸은 지워도 번호가 섞이지 않도록 고유 키로 관리합니다.
  const [problemKeys, setProblemKeys] = useState<number[]>([0])
  const [nextKey, setNextKey] = useState(1)

  if (state.status === "success") {
    return (
      <div className="flex flex-col items-center rounded-2xl border bg-white px-6 py-16 text-center">
        <CheckCircle2 className="size-14 text-brand" />
        <h2 className="mt-5 text-2xl font-bold">{bp.success.title}</h2>
        <p className="mt-3 max-w-md leading-relaxed text-muted-foreground">{bp.success.body}</p>
        {state.message && <p className="mt-4 text-sm text-amber-700">{state.message}</p>}
        <Button asChild variant="outline" className="mt-8">
          <Link href="/">홈으로</Link>
        </Button>
      </div>
    )
  }

  const e = state.fieldErrors ?? {}
  const has = (w: PartnerWay) => ways.includes(w)
  // 고른 참여 방식에 따라 섹션이 생기고 빠지므로 번호를 그때그때 매깁니다.
  const no = (() => {
    let n = 2
    const next = () => String(++n).padStart(2, "0")
    return { intern: has("intern") ? next() : "", problem: has("problem") ? next() : "", contact: next() }
  })()
  const toggleWay = (w: PartnerWay, on: boolean) =>
    setWays((prev) => (on ? [...prev, w] : prev.filter((x) => x !== w)))

  // React 19는 폼 액션 뒤 입력값을 지웁니다. 오류가 나도 입력이 남도록 제출을 직접 처리합니다.
  const onSubmit = (ev: FormEvent<HTMLFormElement>) => {
    ev.preventDefault()
    const fd = new FormData(ev.currentTarget)
    startTransition(() => action(fd))
  }

  return (
    <form onSubmit={onSubmit} className="space-y-8 rounded-2xl border bg-white p-6 md:p-10" noValidate>
      {/* 스팸 방지용 숨김 필드 */}
      <div aria-hidden className="absolute -left-[9999px] h-0 overflow-hidden">
        <label>
          웹사이트
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <Block no="01" title="참여 방식" description="여러 개를 고를 수 있습니다. 고른 항목의 질문만 아래에 나옵니다.">
        <fieldset>
          <legend className="sr-only">참여 방식</legend>
          <div className="grid gap-3 sm:grid-cols-2">
            {bp.ways.map((w) => {
              const value = w.value as PartnerWay
              return (
                <label
                  key={value}
                  className={cn(
                    "flex cursor-pointer gap-3 rounded-xl border p-4 transition hover:border-primary/40",
                    has(value) && "border-primary bg-brand-soft/60",
                  )}
                >
                  <Checkbox
                    name="participation"
                    value={value}
                    checked={has(value)}
                    onCheckedChange={(c) => toggleWay(value, c === true)}
                    className="mt-0.5 bg-white"
                  />
                  <span>
                    <span className="block font-semibold">{w.title}</span>
                    <span className="mt-0.5 block text-sm text-muted-foreground">{w.body}</span>
                  </span>
                </label>
              )
            })}
          </div>
          {e.participation && <p className="mt-2 text-sm text-destructive">{e.participation}</p>}
        </fieldset>
      </Block>

      <Block no="02" title="기업·기관 정보">
        <div className="grid gap-5 md:grid-cols-2">
          <Field id="orgName" label="기업·기관명" required error={e.orgName}>
            <Input id="orgName" name="orgName" aria-invalid={!!e.orgName} autoComplete="organization" />
          </Field>
          <Field id="industry" label="업종">
            <Input id="industry" name="industry" placeholder="예: 의료기기 제조, 지역 공공기관" />
          </Field>
          <Field id="region" label="소재지" required error={e.region}>
            <select id="region" name="region" defaultValue="" aria-invalid={!!e.region} className={selectClass}>
              <option value="" disabled>
                시·도 선택
              </option>
              {bp.regions.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          </Field>
          <Field id="orgUrl" label="홈페이지">
            <Input id="orgUrl" name="orgUrl" type="url" placeholder="https://" />
          </Field>
        </div>
        <Chips name="orgType" legend="기관 유형" options={bp.orgTypes} required error={e.orgType} />
        <Chips name="employees" legend="직원 수" options={bp.employees} />
        <Chips name="interestFields" legend="관심 분야" hint="(여러 개 선택)" options={bp.interestFields} multiple />
      </Block>

      {has("intern") && (
        <Block no={no.intern} title="인턴 수용" description="받으실 수 있는 범위를 알려 주시면 맞는 과정의 수료생을 연결해 드립니다.">
          <Chips
            name="internRoles"
            legend="받을 수 있는 직무"
            hint="(여러 개 선택)"
            options={bp.intern.roles}
            multiple
            required
            error={e.internRoles}
          />
          <div className="grid gap-5 md:grid-cols-3">
            <Field id="internRoleOther" label="기타 직무">
              <Input id="internRoleOther" name="internRoleOther" placeholder="예: 품질 데이터 관리" />
            </Field>
            <Field id="internHeadcount" label="인원">
              <Input id="internHeadcount" name="internHeadcount" placeholder="예: 2명" />
            </Field>
            <Field id="internDuration" label="기간">
              <Input id="internDuration" name="internDuration" placeholder="예: 2개월" />
            </Field>
          </div>
          <Chips name="internTimings" legend="시기" hint="(여러 개 선택)" options={bp.intern.timings} multiple />
          <div className="grid gap-5 md:grid-cols-3">
            <Chips name="internWorkMode" legend="근무 형태" options={bp.intern.workModes} />
            <Chips name="internPaid" legend="급여" options={bp.intern.paid} />
            <Chips name="internHiring" legend="채용 연계" options={bp.intern.hiring} />
          </div>
          <Field id="internSkills" label="원하는 역량·전공">
            <Textarea id="internSkills" name="internSkills" rows={3} placeholder="예: Python 기초, 엑셀 데이터 정리, 콘텐츠 기획 경험" />
          </Field>
        </Block>
      )}

      {has("problem") && (
        <Block
          no={no.problem}
          title="제시할 문제"
          description="실제로 겪고 있는 문제를 적어 주세요. 대학생 팀이 단기 프로젝트로 풀어 봅니다. 아직 막연해도 괜찮습니다. 담당자가 함께 다듬어 드립니다."
        >
          <input type="hidden" name="problemCount" value={problemKeys.length} />
          {problemKeys.map((key, i) => (
            <div key={key} className="space-y-5 rounded-xl border bg-muted/30 p-5 md:p-6">
              <div className="flex items-center justify-between">
                <p className="font-semibold">문제 {i + 1}</p>
                {problemKeys.length > 1 && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => setProblemKeys((k) => k.filter((x) => x !== key))}
                  >
                    <Trash2 /> 삭제
                  </Button>
                )}
              </div>
              <Field id={`p${i}Title`} label="문제 제목" required>
                <Input id={`p${i}Title`} name={`p${i}Title`} className="bg-white" placeholder="예: 고객 문의가 많아 응대가 늦어집니다" />
              </Field>
              <Field id={`p${i}Background`} label="현재 상황과 어려운 점" required>
                <Textarea
                  id={`p${i}Background`}
                  name={`p${i}Background`}
                  rows={4}
                  className="bg-white"
                  placeholder="지금 어떻게 처리하고 있는지, 무엇이 불편한지, 어떻게 바뀌면 좋겠는지 적어 주세요."
                />
              </Field>
              <Chips name={`p${i}Outputs`} legend="원하는 결과물" hint="(여러 개 선택)" options={bp.problem.outputs} multiple />
              <Chips name={`p${i}Data`} legend="데이터 제공" options={bp.problem.data} />
              <Field id={`p${i}DataNote`} label="데이터 형태·보안 수준">
                <Input
                  id={`p${i}DataNote`}
                  name={`p${i}DataNote`}
                  className="bg-white"
                  placeholder="예: 최근 1년 문의 엑셀, 개인정보 제거 후 제공 가능"
                />
              </Field>
              <Chips name={`p${i}Support`} legend="기업·기관 지원" hint="(여러 개 선택)" options={bp.problem.support} multiple />
              <Chips name={`p${i}Confidential`} legend="결과 공개" options={bp.problem.confidential} />
              <Field id={`p${i}Link`} label="참고 자료 링크">
                <Input id={`p${i}Link`} name={`p${i}Link`} type="url" className="bg-white" placeholder="공유 드라이브 등 링크가 있으면 적어 주세요." />
              </Field>
            </div>
          ))}
          {e.problems && <p className="text-sm text-destructive">{e.problems}</p>}
          {problemKeys.length < bp.problem.max && (
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setProblemKeys((k) => [...k, nextKey])
                setNextKey((n) => n + 1)
              }}
            >
              <Plus /> 문제 추가 (최대 {bp.problem.max}개)
            </Button>
          )}
        </Block>
      )}

      <Block no={no.contact} title="담당자 정보">
        <div className="grid gap-5 md:grid-cols-2">
          <Field id="contactName" label="담당자명" required error={e.contactName}>
            <Input id="contactName" name="contactName" aria-invalid={!!e.contactName} autoComplete="name" />
          </Field>
          <Field id="contactDept" label="부서·직위">
            <Input id="contactDept" name="contactDept" placeholder="예: 인사팀 과장" />
          </Field>
          <Field id="contactPhone" label="연락처" required error={e.contactPhone}>
            <Input id="contactPhone" name="contactPhone" type="tel" aria-invalid={!!e.contactPhone} autoComplete="tel" placeholder="010-0000-0000" />
          </Field>
          <Field id="contactEmail" label="이메일" required error={e.contactEmail}>
            <Input id="contactEmail" name="contactEmail" type="email" aria-invalid={!!e.contactEmail} autoComplete="email" />
          </Field>
        </div>
        <Field id="message" label="남기실 말씀">
          <Textarea id="message" name="message" rows={4} placeholder="궁금한 점이나 원하시는 조건을 자유롭게 적어 주세요." />
        </Field>
      </Block>

      <div className="space-y-3">
        <div className="flex items-start gap-3 rounded-lg border p-4">
          <Checkbox id="discloseName" name="discloseName" className="mt-0.5" />
          <Label htmlFor="discloseName" className="leading-relaxed font-normal">
            {bp.discloseLabel}
          </Label>
        </div>
        <div className={cn("rounded-lg bg-muted/70 p-4", e.consent && "ring-1 ring-destructive")}>
          <div className="flex items-start gap-3">
            <Checkbox id="consent" name="consent" className="mt-0.5 bg-white" />
            <Label htmlFor="consent" className="leading-relaxed font-normal">
              <span>
                <strong className="font-semibold">[필수]</strong> {bp.consent}{" "}
                <Link href="/privacy" className="underline" target="_blank">
                  자세히 보기
                </Link>
              </span>
            </Label>
          </div>
          {e.consent && <p className="mt-2 text-sm text-destructive">{e.consent}</p>}
        </div>
      </div>

      {state.status === "error" && state.message && (
        <p role="alert" className="rounded-lg bg-destructive/10 p-3 text-sm text-destructive">
          {state.message}
        </p>
      )}

      <Button type="submit" size="lg" className="w-full" disabled={pending}>
        {pending && <Loader2 className="animate-spin" />}
        {pending ? "접수 중..." : "참여 신청하기"}
      </Button>
    </form>
  )
}
