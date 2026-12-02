"use client"

import { useActionState } from "react"
import { Loader2 } from "lucide-react"
import { saveJob, type FormState } from "@/app/actions/admin"
import { FormMessage } from "@/components/admin/FormMessage"
import { submitWithoutReset } from "@/components/admin/submitWithoutReset"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { EMPLOYMENT_TYPE_LABEL, type EmploymentType, type JobPosting } from "@/lib/types"

function F({ id, label, hint, children }: { id: string; label: string; hint?: string; children: React.ReactNode }) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      {children}
      {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
    </div>
  )
}

export function JobForm({ item }: { item?: JobPosting }) {
  const [state, action, pending] = useActionState<FormState, FormData>(saveJob.bind(null, item?.id ?? null), {
    status: "idle",
  })

  return (
    <form onSubmit={submitWithoutReset(action)} className="grid gap-6 lg:grid-cols-[1fr_20rem]">
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>기본 정보</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-5 md:grid-cols-2">
            <div className="md:col-span-2">
              <F id="title" label="직무명 *" hint="예: FDE (Forward Deployed Engineer), AI Agent 강사">
                <Input id="title" name="title" defaultValue={item?.title} required />
              </F>
            </div>
            <F id="slug" label="주소(slug) *" hint="영문 소문자·숫자·하이픈. 예: fde → /careers/fde">
              <Input id="slug" name="slug" defaultValue={item?.slug} required pattern="[a-z0-9\-]+" />
            </F>
            <F id="employmentType" label="고용 형태">
              <Select name="employmentType" defaultValue={item?.employmentType ?? "fulltime"}>
                <SelectTrigger id="employmentType" className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {(Object.keys(EMPLOYMENT_TYPE_LABEL) as EmploymentType[]).map((k) => (
                    <SelectItem key={k} value={k}>
                      {EMPLOYMENT_TYPE_LABEL[k]}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </F>
            <F id="location" label="근무 형태·지역" hint="예: 서울 강남 · 고객사 현장 병행">
              <Input id="location" name="location" defaultValue={item?.location ?? ""} />
            </F>
            <F id="deadline" label="마감일" hint="비워 두면 '상시 채용'으로 보입니다">
              <Input id="deadline" name="deadline" type="date" defaultValue={item?.deadline ?? ""} />
            </F>
            <div className="md:col-span-2">
              <F id="summary" label="한 줄 소개 *" hint="공고 목록에 보이는 문장입니다">
                <Textarea id="summary" name="summary" rows={2} defaultValue={item?.summary} required />
              </F>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>공고 내용</CardTitle>
          </CardHeader>
          <CardContent className="space-y-5">
            <F id="duties" label="주요 업무" hint="한 줄에 하나씩">
              <Textarea id="duties" name="duties" rows={5} defaultValue={item?.duties.join("\n")} />
            </F>
            <F id="requirements" label="자격 요건" hint="한 줄에 하나씩">
              <Textarea id="requirements" name="requirements" rows={4} defaultValue={item?.requirements.join("\n")} />
            </F>
            <F id="preferred" label="우대 사항" hint="한 줄에 하나씩">
              <Textarea id="preferred" name="preferred" rows={4} defaultValue={item?.preferred.join("\n")} />
            </F>
            <F
              id="applyUrl"
              label="지원 링크"
              hint="외부 채용 사이트로 지원받을 때만 입력하세요. 비워 두면 채용 메일로 지원하도록 안내합니다."
            >
              <Input id="applyUrl" name="applyUrl" type="url" placeholder="https://" defaultValue={item?.applyUrl ?? ""} />
            </F>
          </CardContent>
        </Card>
      </div>

      <div>
        <Card className="lg:sticky lg:top-6">
          <CardHeader>
            <CardTitle>공개 설정</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <label className="flex items-start gap-3">
              <Checkbox name="isOpen" defaultChecked={item?.isOpen ?? true} className="mt-0.5" />
              <span className="text-sm">
                <strong className="font-semibold">모집 중</strong>
                <br />
                <span className="text-muted-foreground">끄면 &apos;마감&apos;으로 표시되고 목록 아래로 내려갑니다.</span>
              </span>
            </label>
            <label className="flex items-start gap-3">
              <Checkbox name="isPublished" defaultChecked={item?.isPublished ?? false} className="mt-0.5" />
              <span className="text-sm">
                <strong className="font-semibold">사이트에 공개</strong>
                <br />
                <span className="text-muted-foreground">채용 페이지와 회사소개에 보입니다.</span>
              </span>
            </label>
            <F id="sortOrder" label="노출 순서" hint="숫자가 작을수록 먼저 보입니다">
              <Input id="sortOrder" name="sortOrder" type="number" defaultValue={item?.sortOrder ?? 0} />
            </F>
            <FormMessage state={state} />
            <Button type="submit" className="w-full" disabled={pending}>
              {pending && <Loader2 className="animate-spin" />}
              {item ? "저장" : "등록"}
            </Button>
          </CardContent>
        </Card>
      </div>
    </form>
  )
}
