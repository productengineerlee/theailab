"use client"

import { useActionState } from "react"
import { Loader2 } from "lucide-react"
import { saveBootcampCohort, type FormState } from "@/app/actions/admin"
import { CurriculumEditor, OutputsEditor, PhotosEditor } from "@/components/admin/CaseDetailFields"
import { FormMessage } from "@/components/admin/FormMessage"
import { submitWithoutReset } from "@/components/admin/submitWithoutReset"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { bootcamp } from "@/content/site"
import { BOOTCAMP_COHORT_PICKS, bootcampPickLabel, type BootcampCohort } from "@/lib/types"

function F({ id, label, hint, children }: { id: string; label: string; hint?: string; children: React.ReactNode }) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      {children}
      {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
    </div>
  )
}

export function BootcampCohortForm({ item }: { item?: BootcampCohort }) {
  const [state, action, pending] = useActionState<FormState, FormData>(
    saveBootcampCohort.bind(null, item?.id ?? null),
    { status: "idle" },
  )

  return (
    <form onSubmit={submitWithoutReset(action)} className="grid gap-6 lg:grid-cols-[1fr_20rem]">
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>기본 정보</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-5 md:grid-cols-2">
            <F id="university" label="대학명 *">
              <Input id="university" name="university" defaultValue={item?.university} list="cohort-universities" />
              <datalist id="cohort-universities">
                {bootcamp.universities.names.map((n) => (
                  <option key={n} value={n} />
                ))}
              </datalist>
            </F>
            <F id="term" label="회차 *" hint="예: 2026 여름 계절학기, 2026 2학기">
              <Input id="term" name="term" defaultValue={item?.term} />
            </F>
            <F id="slug" label="주소(slug) *" hint="영문 소문자·숫자·하이픈. 예: ajou-2026-summer">
              <Input id="slug" name="slug" defaultValue={item?.slug} pattern="[a-z0-9\-]+" />
            </F>
            <div className="grid grid-cols-2 gap-3">
              <F id="periodStart" label="시작일">
                <Input id="periodStart" name="periodStart" type="date" defaultValue={item?.periodStart ?? ""} />
              </F>
              <F id="periodEnd" label="종료일">
                <Input id="periodEnd" name="periodEnd" type="date" defaultValue={item?.periodEnd ?? ""} />
              </F>
            </div>
            <fieldset className="space-y-2 md:col-span-2">
              <legend className="text-sm font-medium">사업·유형</legend>
              <div className="flex flex-wrap gap-x-6 gap-y-2">
                {BOOTCAMP_COHORT_PICKS.map((p) => (
                  <label key={p} className="flex items-center gap-2 text-sm">
                    <Checkbox name="picks" value={p} defaultChecked={item?.picks.includes(p) ?? false} />
                    {bootcampPickLabel(p)}
                  </label>
                ))}
              </div>
            </fieldset>
            <F id="targetGroup" label="대상" hint="예: 공학계열 3·4학년">
              <Input id="targetGroup" name="targetGroup" defaultValue={item?.targetGroup ?? ""} />
            </F>
            <div className="grid grid-cols-2 gap-3">
              <F id="participants" label="인원(명)">
                <Input id="participants" name="participants" type="number" min={0} defaultValue={item?.participants ?? ""} />
              </F>
              <F id="hours" label="교육 시간">
                <Input id="hours" name="hours" type="number" min={0} step="0.5" defaultValue={item?.hours ?? ""} />
              </F>
            </div>
            <div className="md:col-span-2">
              <F id="certificates" label="자격 과정" hint="쉼표(,)로 구분. 예: AICE Associate, 생성형 AI 1급">
                <Input id="certificates" name="certificates" defaultValue={item?.certificates.join(", ")} />
              </F>
            </div>
            <div className="md:col-span-2">
              <F id="summary" label="교육 요약 *" hint="기간 동안 어떤 교육을 했는지 3~5줄. 카드에는 앞부분만 보입니다">
                <Textarea id="summary" name="summary" rows={5} defaultValue={item?.summary} />
              </F>
            </div>
          </CardContent>
        </Card>

        <CurriculumEditor
          initial={item?.curriculum ?? []}
          title="교육 일정"
          description="기간별 주제를 표로 보여 줍니다. 구분에는 주차·일차, 시간에는 날짜나 시간을 넣으세요. 비워 둔 줄은 저장하지 않습니다."
          placeholders={{ session: "1주차", time: "7.6 ~ 7.10" }}
        />
        <OutputsEditor initial={item?.outputs ?? []} />
      </div>

      <div className="space-y-6">
        <Card className="lg:sticky lg:top-6">
          <CardHeader>
            <CardTitle>공개 설정</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <label className="flex items-start gap-3">
              <Checkbox name="isPublished" defaultChecked={item?.isPublished ?? false} className="mt-0.5" />
              <span className="text-sm">
                <strong className="font-semibold">사이트에 공개</strong>
                <br />
                <span className="text-muted-foreground">
                  대학과 공개 범위를 확인하고, 사진·결과물은 학생 동의를 받은 것만 올리세요.
                </span>
              </span>
            </label>
            <F id="sortOrder" label="노출 순서" hint="숫자가 작을수록 먼저, 같으면 최근 운영 순">
              <Input id="sortOrder" name="sortOrder" type="number" defaultValue={item?.sortOrder ?? 0} />
            </F>
            <FormMessage state={state} />
            <Button type="submit" className="w-full" disabled={pending}>
              {pending && <Loader2 className="animate-spin" />}
              {item ? "저장" : "등록"}
            </Button>
          </CardContent>
        </Card>
        <PhotosEditor initial={item?.photos ?? []} />
      </div>
    </form>
  )
}
