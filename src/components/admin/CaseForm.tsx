"use client"

import Image from "next/image"
import { useActionState } from "react"
import { Loader2 } from "lucide-react"
import { saveCase, type FormState } from "@/app/actions/admin"
import { CurriculumEditor, OutputsEditor, PhotosEditor } from "@/components/admin/CaseDetailFields"
import { FormMessage } from "@/components/admin/FormMessage"
import { submitWithoutReset } from "@/components/admin/submitWithoutReset"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { CASE_TYPE_LABEL, CLIENT_TYPE_LABEL, type CaseStudy, type CaseType, type ClientType } from "@/lib/types"

function F({ id, label, hint, children }: { id: string; label: string; hint?: string; children: React.ReactNode }) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      {children}
      {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
    </div>
  )
}

export function CaseForm({ item }: { item?: CaseStudy }) {
  const [state, action, pending] = useActionState<FormState, FormData>(saveCase.bind(null, item?.id ?? null), {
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
              <F id="title" label="제목 *">
                <Input id="title" name="title" defaultValue={item?.title} required />
              </F>
            </div>
            <F id="slug" label="주소(slug) *" hint="영문 소문자·숫자·하이픈. 예: abc-univ-agent-2026">
              <Input id="slug" name="slug" defaultValue={item?.slug} required pattern="[a-z0-9\-]+" />
            </F>
            <F id="clientName" label="고객명 *" hint="비공개 고객은 '○○ 제조기업'처럼 입력">
              <Input id="clientName" name="clientName" defaultValue={item?.clientName} required />
            </F>
            <F id="caseType" label="유형">
              <Select name="caseType" defaultValue={item?.caseType ?? "education"}>
                <SelectTrigger id="caseType" className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {(Object.keys(CASE_TYPE_LABEL) as CaseType[]).map((k) => (
                    <SelectItem key={k} value={k}>
                      {CASE_TYPE_LABEL[k]}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </F>
            <F id="clientType" label="고객 유형">
              <Select name="clientType" defaultValue={item?.clientType ?? "company"}>
                <SelectTrigger id="clientType" className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {(Object.keys(CLIENT_TYPE_LABEL) as ClientType[]).map((k) => (
                    <SelectItem key={k} value={k}>
                      {CLIENT_TYPE_LABEL[k]}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </F>
            <div className="md:col-span-2">
              <F id="summary" label="요약 *" hint="목록 카드에 보이는 2~3줄 설명">
                <Textarea id="summary" name="summary" rows={3} defaultValue={item?.summary} required />
              </F>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>규모·기간</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-5 md:grid-cols-3">
            <div className="md:col-span-3">
              <F id="targetGroup" label="대상" hint="예: 교수 50명 · 직원 50명">
                <Input id="targetGroup" name="targetGroup" defaultValue={item?.targetGroup ?? ""} />
              </F>
            </div>
            <F id="periodStart" label="시작일">
              <Input id="periodStart" name="periodStart" type="date" defaultValue={item?.periodStart ?? ""} />
            </F>
            <F id="periodEnd" label="종료일">
              <Input id="periodEnd" name="periodEnd" type="date" defaultValue={item?.periodEnd ?? ""} />
            </F>
            <F id="hours" label="교육 시간(시간)">
              <Input id="hours" name="hours" type="number" min={0} defaultValue={item?.hours ?? ""} />
            </F>
            <F id="participants" label="참여 인원(명)">
              <Input id="participants" name="participants" type="number" min={0} defaultValue={item?.participants ?? ""} />
            </F>
            <F id="outputsCount" label="결과물 수(건)">
              <Input id="outputsCount" name="outputsCount" type="number" min={0} defaultValue={item?.outputsCount ?? ""} />
            </F>
            <F id="satisfaction" label="만족도(5점 만점)">
              <Input
                id="satisfaction"
                name="satisfaction"
                type="number"
                min={0}
                max={5}
                step={0.1}
                defaultValue={item?.satisfaction ?? ""}
              />
            </F>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>상세 페이지 내용</CardTitle>
          </CardHeader>
          <CardContent className="space-y-5">
            <F id="challenge" label="과제" hint="고객이 풀고 싶었던 문제">
              <Textarea id="challenge" name="challenge" rows={3} defaultValue={item?.challenge ?? ""} />
            </F>
            <F id="approach" label="진행 내용">
              <Textarea id="approach" name="approach" rows={4} defaultValue={item?.approach ?? ""} />
            </F>
            <F id="impact" label="성과">
              <Textarea id="impact" name="impact" rows={3} defaultValue={item?.impact ?? ""} />
            </F>
            <F id="testimonial" label="고객 후기" hint="고객 동의를 받은 문구만 입력하세요">
              <Textarea id="testimonial" name="testimonial" rows={3} defaultValue={item?.testimonial ?? ""} />
            </F>
          </CardContent>
        </Card>

        <CurriculumEditor initial={item?.curriculum ?? []} />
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
                <span className="text-muted-foreground">고객의 공개 허락을 받은 경우에만 켜세요.</span>
              </span>
            </label>
            <label className="flex items-start gap-3">
              <Checkbox name="hasDetailPage" defaultChecked={item?.hasDetailPage ?? false} className="mt-0.5" />
              <span className="text-sm">
                <strong className="font-semibold">상세 페이지 사용</strong>
                <br />
                <span className="text-muted-foreground">끄면 목록 카드만 보입니다.</span>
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

        <Card>
          <CardHeader>
            <CardTitle>이미지</CardTitle>
          </CardHeader>
          <CardContent className="space-y-5">
            <F id="logoFile" label="고객 로고" hint="4MB 이하 이미지">
              {item?.clientLogoUrl && (
                <Image
                  src={item.clientLogoUrl}
                  alt="현재 로고"
                  width={160}
                  height={60}
                  unoptimized
                  className="h-12 w-auto rounded border bg-white object-contain p-1"
                />
              )}
              <input type="hidden" name="clientLogoUrl" value={item?.clientLogoUrl ?? ""} />
              <Input id="logoFile" name="logoFile" type="file" accept="image/*" />
            </F>
            <F id="coverFile" label="대표 이미지" hint="상세 페이지 상단에 보입니다">
              {item?.coverImageUrl && (
                <Image
                  src={item.coverImageUrl}
                  alt="현재 대표 이미지"
                  width={320}
                  height={180}
                  unoptimized
                  className="aspect-video w-full rounded border object-cover"
                />
              )}
              <input type="hidden" name="coverImageUrl" value={item?.coverImageUrl ?? ""} />
              <Input id="coverFile" name="coverFile" type="file" accept="image/*" />
            </F>
          </CardContent>
        </Card>

        <PhotosEditor initial={item?.photos ?? []} />
      </div>
    </form>
  )
}
