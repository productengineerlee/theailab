"use client"

import Image from "next/image"
import { useActionState } from "react"
import { Loader2 } from "lucide-react"
import { saveExpert, type FormState } from "@/app/actions/admin"
import { FormMessage } from "@/components/admin/FormMessage"
import { submitWithoutReset } from "@/components/admin/submitWithoutReset"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { EXPERT_AREA_LABEL, type Expert, type ExpertArea } from "@/lib/types"

function F({ id, label, hint, children }: { id: string; label: string; hint?: string; children: React.ReactNode }) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      {children}
      {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
    </div>
  )
}

export function ExpertForm({ item }: { item?: Expert }) {
  const [state, action, pending] = useActionState<FormState, FormData>(saveExpert.bind(null, item?.id ?? null), {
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
            <F id="name" label="이름 *">
              <Input id="name" name="name" defaultValue={item?.name} />
            </F>
            <F id="title" label="직함 *" hint="예: 수석 강사, AX 컨설턴트">
              <Input id="title" name="title" defaultValue={item?.title} />
            </F>
            <F id="slug" label="주소(slug) *" hint="영문 소문자·숫자·하이픈. 예: kwon-sujeong → /experts/kwon-sujeong">
              <Input id="slug" name="slug" defaultValue={item?.slug} placeholder="kwon-sujeong" />
            </F>
            <fieldset className="space-y-2 md:col-span-2">
              <legend className="text-sm font-medium">담당 분야 *</legend>
              <div className="flex gap-6">
                {(Object.keys(EXPERT_AREA_LABEL) as ExpertArea[]).map((a) => (
                  <label key={a} className="flex items-center gap-2 text-sm">
                    <Checkbox name="areas" value={a} defaultChecked={item?.areas.includes(a) ?? false} />
                    {EXPERT_AREA_LABEL[a]}
                  </label>
                ))}
              </div>
              <p className="text-xs text-muted-foreground">
                AI 교육 페이지와 AX 서비스 페이지의 강사진 미리보기에 이 분야 기준으로 나옵니다.
              </p>
            </fieldset>
            <div className="md:col-span-2">
              <F id="tags" label="전문 분야 태그" hint="쉼표(,)로 구분. 예: AICE, 머신러닝, AI 에이전트">
                <Input id="tags" name="tags" defaultValue={item?.tags.join(", ")} />
              </F>
            </div>
            <div className="md:col-span-2">
              <F id="summary" label="한 줄 소개 *" hint="카드에 보이는 문장입니다">
                <Textarea id="summary" name="summary" rows={2} defaultValue={item?.summary} />
              </F>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>약력·경력</CardTitle>
          </CardHeader>
          <CardContent className="space-y-5">
            <F id="profile" label="약력 (학력·자격)" hint="한 줄에 하나씩">
              <Textarea id="profile" name="profile" rows={4} defaultValue={item?.profile.join("\n")} />
            </F>
            <F id="career" label="주요 경력" hint="한 줄에 하나씩">
              <Textarea id="career" name="career" rows={5} defaultValue={item?.career.join("\n")} />
            </F>
            <F id="highlights" label="대표 강의·프로젝트" hint="한 줄에 하나씩">
              <Textarea id="highlights" name="highlights" rows={5} defaultValue={item?.highlights.join("\n")} />
            </F>
          </CardContent>
        </Card>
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
                <span className="text-muted-foreground">본인이 사진·경력 공개에 동의한 경우에만 켜세요.</span>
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
            <CardTitle>사진</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {item?.photoUrl && (
              <Image
                src={item.photoUrl}
                alt="현재 사진"
                width={240}
                height={300}
                unoptimized
                className="aspect-[4/5] w-40 rounded-lg border object-cover"
              />
            )}
            <input type="hidden" name="photoUrl" value={item?.photoUrl ?? ""} />
            <F id="photoFile" label={item?.photoUrl ? "사진 바꾸기" : "사진 올리기"} hint="세로 4:5 비율 권장, 4MB 이하">
              <Input id="photoFile" name="photoFile" type="file" accept="image/*" />
            </F>
          </CardContent>
        </Card>
      </div>
    </form>
  )
}
