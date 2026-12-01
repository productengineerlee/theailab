"use client"

import Image from "next/image"
import { useActionState } from "react"
import { Loader2 } from "lucide-react"
import { saveShowcase, type FormState } from "@/app/actions/admin"
import { FormMessage } from "@/components/admin/FormMessage"
import { submitWithoutReset } from "@/components/admin/submitWithoutReset"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { CLIENT_TYPE_LABEL, type ClientType, type Showcase } from "@/lib/types"

export function ShowcaseForm({ item }: { item?: Showcase }) {
  const [state, action, pending] = useActionState<FormState, FormData>(
    saveShowcase.bind(null, item?.id ?? null),
    { status: "idle" },
  )

  return (
    <Card className="max-w-2xl">
      <CardContent>
        <form onSubmit={submitWithoutReset(action)} className="space-y-5">
          <div className="space-y-2">
            <Label htmlFor="title">에이전트 이름 *</Label>
            <Input id="title" name="title" defaultValue={item?.title} placeholder="예: 수업 설계 에이전트" />
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="role">만든 사람의 직무 *</Label>
              <Input id="role" name="role" defaultValue={item?.role} placeholder="예: 교수, 영업팀" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="clientType">고객 유형</Label>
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
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="description">설명 *</Label>
            <Textarea
              id="description"
              name="description"
              rows={4}
              defaultValue={item?.description}
              placeholder="무엇을 넣으면 무엇을 해 주는지 2~3줄로"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="imageFile">화면 이미지 (선택, 4MB 이하)</Label>
            {item?.imageUrl && (
              <Image
                src={item.imageUrl}
                alt="현재 이미지"
                width={320}
                height={180}
                unoptimized
                className="aspect-video w-60 rounded border object-cover"
              />
            )}
            <input type="hidden" name="imageUrl" value={item?.imageUrl ?? ""} />
            <Input id="imageFile" name="imageFile" type="file" accept="image/*" />
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            <label className="flex items-center gap-3">
              <Checkbox name="isPublished" defaultChecked={item?.isPublished ?? false} />
              <span className="text-sm font-medium">사이트에 공개</span>
            </label>
            <div className="space-y-2">
              <Label htmlFor="sortOrder">노출 순서</Label>
              <Input id="sortOrder" name="sortOrder" type="number" defaultValue={item?.sortOrder ?? 0} />
            </div>
          </div>
          <FormMessage state={state} />
          <Button type="submit" disabled={pending}>
            {pending && <Loader2 className="animate-spin" />}
            {item ? "저장" : "등록"}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
