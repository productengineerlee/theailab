"use client"

import Image from "next/image"
import { useActionState } from "react"
import { Loader2 } from "lucide-react"
import { saveBootcampCompany, type FormState } from "@/app/actions/admin"
import { FormMessage } from "@/components/admin/FormMessage"
import { submitWithoutReset } from "@/components/admin/submitWithoutReset"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { bootcampPartner } from "@/content/site"
import type { BootcampCompany, PartnerWay } from "@/lib/types"

function F({ id, label, hint, children }: { id: string; label: string; hint?: string; children: React.ReactNode }) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      {children}
      {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
    </div>
  )
}

export function BootcampCompanyForm({ item }: { item?: BootcampCompany }) {
  const [state, action, pending] = useActionState<FormState, FormData>(
    saveBootcampCompany.bind(null, item?.id ?? null),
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
            <F id="name" label="기업·기관명 *">
              <Input id="name" name="name" defaultValue={item?.name} />
            </F>
            <F id="orgType" label="구분">
              <Select name="orgType" defaultValue={item?.orgType ?? "small"}>
                <SelectTrigger id="orgType" className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {bootcampPartner.orgTypes.map((o) => (
                    <SelectItem key={o.value} value={o.value}>
                      {o.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </F>
            <F id="industry" label="분야" hint="예: 제조, 바이오, IT·소프트웨어">
              <Input id="industry" name="industry" defaultValue={item?.industry ?? ""} />
            </F>
            <F id="region" label="지역" hint="예: 서울, 경기">
              <Input id="region" name="region" defaultValue={item?.region ?? ""} />
            </F>
            <div className="md:col-span-2">
              <F id="description" label="소개 *" hint="카드에 보이는 한두 문장">
                <Textarea id="description" name="description" rows={3} defaultValue={item?.description} />
              </F>
            </div>
            <fieldset className="space-y-2 md:col-span-2">
              <legend className="text-sm font-medium">참여 방식</legend>
              <div className="flex flex-wrap gap-x-6 gap-y-2">
                {bootcampPartner.ways.map((w) => (
                  <label key={w.value} className="flex items-center gap-2 text-sm">
                    <Checkbox
                      name="ways"
                      value={w.value}
                      defaultChecked={item?.ways.includes(w.value as PartnerWay) ?? false}
                    />
                    {w.title}
                  </label>
                ))}
              </div>
            </fieldset>
            <div className="md:col-span-2">
              <F id="roles" label="관심 직무" hint="쉼표(,)로 구분. 예: 데이터 분석, 품질 관리">
                <Input id="roles" name="roles" defaultValue={item?.roles.join(", ")} />
              </F>
            </div>
            <div className="md:col-span-2">
              <F id="url" label="홈페이지" hint="https://로 시작. 비워 두면 링크 없이 보입니다">
                <Input id="url" name="url" type="url" defaultValue={item?.url ?? ""} />
              </F>
            </div>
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
                <span className="text-muted-foreground">기업이 이름 공개에 동의한 경우에만 켜세요.</span>
              </span>
            </label>
            <label className="flex items-start gap-3">
              <Checkbox name="isSample" defaultChecked={item?.isSample ?? false} className="mt-0.5" />
              <span className="text-sm">
                <strong className="font-semibold">예시(가상) 기업</strong>
                <br />
                <span className="text-muted-foreground">
                  &lsquo;예시&rsquo; 배지가 붙고, 예시 표시를 끄면 목록에서 빠집니다.
                </span>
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
            <CardTitle>로고</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {item?.logoUrl && (
              <Image
                src={item.logoUrl}
                alt="현재 로고"
                width={160}
                height={80}
                unoptimized
                className="h-16 w-auto rounded border bg-white object-contain p-2"
              />
            )}
            <input type="hidden" name="logoUrl" value={item?.logoUrl ?? ""} />
            <F id="logoFile" label={item?.logoUrl ? "로고 바꾸기" : "로고 올리기"} hint="가로형 권장, 4MB 이하. 없으면 이름 첫 글자로 보입니다">
              <Input id="logoFile" name="logoFile" type="file" accept="image/*" />
            </F>
          </CardContent>
        </Card>
      </div>
    </form>
  )
}
