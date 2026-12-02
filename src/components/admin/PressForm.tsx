"use client"

import Image from "next/image"
import { useActionState } from "react"
import { Loader2 } from "lucide-react"
import { savePress, type FormState } from "@/app/actions/admin"
import { FormMessage } from "@/components/admin/FormMessage"
import { submitWithoutReset } from "@/components/admin/submitWithoutReset"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import type { PressItem } from "@/lib/types"

function F({ id, label, hint, children }: { id: string; label: string; hint?: string; children: React.ReactNode }) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      {children}
      {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
    </div>
  )
}

export function PressForm({ item }: { item?: PressItem }) {
  const [state, action, pending] = useActionState<FormState, FormData>(savePress.bind(null, item?.id ?? null), {
    status: "idle",
  })

  return (
    <form onSubmit={submitWithoutReset(action)} className="grid gap-6 lg:grid-cols-[1fr_20rem]">
      <Card>
        <CardHeader>
          <CardTitle>기사 정보</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-5 md:grid-cols-2">
          <div className="md:col-span-2">
            <F id="title" label="기사 제목 *">
              <Input id="title" name="title" defaultValue={item?.title} required />
            </F>
          </div>
          <F id="outlet" label="매체명 *" hint="예: 이머니뉴스">
            <Input id="outlet" name="outlet" defaultValue={item?.outlet} required />
          </F>
          <F id="category" label="분류" hint="카드에 배지로 보입니다. 예: AI 교육, AX">
            <Input id="category" name="category" defaultValue={item?.category ?? ""} />
          </F>
          <F id="publishedAt" label="보도일">
            <Input id="publishedAt" name="publishedAt" type="date" defaultValue={item?.publishedAt ?? ""} />
          </F>
          <div className="md:col-span-2">
            <F id="url" label="기사 링크 *" hint="카드를 누르면 이 주소가 새 창으로 열립니다">
              <Input id="url" name="url" type="url" placeholder="https://" defaultValue={item?.url} required />
            </F>
          </div>
          <div className="md:col-span-2">
            <F id="summary" label="한 줄 요약" hint="카드 제목 아래에 보입니다">
              <Textarea id="summary" name="summary" rows={2} defaultValue={item?.summary ?? ""} />
            </F>
          </div>
        </CardContent>
      </Card>

      <div className="space-y-6">
        <Card className="lg:sticky lg:top-6">
          <CardHeader>
            <CardTitle>공개 설정</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <label className="flex items-start gap-3">
              <Checkbox name="isPublished" defaultChecked={item?.isPublished ?? true} className="mt-0.5" />
              <span className="text-sm">
                <strong className="font-semibold">사이트에 공개</strong>
                <br />
                <span className="text-muted-foreground">언론 보도 페이지와 회사소개에 보입니다.</span>
              </span>
            </label>
            <F id="sortOrder" label="노출 순서" hint="보도일이 같을 때 숫자가 작은 기사가 먼저 보입니다">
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
            <CardTitle>기사 이미지</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {item?.imageUrl && (
              <Image
                src={item.imageUrl}
                alt="현재 기사 이미지"
                width={320}
                height={180}
                unoptimized
                className="aspect-video w-full rounded-lg border object-cover"
              />
            )}
            <input type="hidden" name="imageUrl" value={item?.imageUrl ?? ""} />
            <F
              id="imageFile"
              label={item?.imageUrl ? "이미지 바꾸기" : "이미지 올리기"}
              hint="가로 16:9 권장, 4MB 이하. 기사 사진은 사용 허락을 받은 것만 올리세요."
            >
              <Input id="imageFile" name="imageFile" type="file" accept="image/*" />
            </F>
          </CardContent>
        </Card>
      </div>
    </form>
  )
}
