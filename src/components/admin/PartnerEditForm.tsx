"use client"

import { useActionState } from "react"
import { Loader2 } from "lucide-react"
import { updatePartner, type FormState } from "@/app/actions/admin"
import { FormMessage } from "@/components/admin/FormMessage"
import { submitWithoutReset } from "@/components/admin/submitWithoutReset"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { PARTNER_STATUS_LABEL, type PartnerApplication, type PartnerStatus } from "@/lib/types"

export function PartnerEditForm({ item }: { item: PartnerApplication }) {
  const [state, action, pending] = useActionState<FormState, FormData>(updatePartner.bind(null, item.id), {
    status: "idle",
  })
  return (
    <form onSubmit={submitWithoutReset(action)} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="status">진행 상태</Label>
        <Select name="status" defaultValue={item.status}>
          <SelectTrigger id="status" className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {(Object.keys(PARTNER_STATUS_LABEL) as PartnerStatus[]).map((s) => (
              <SelectItem key={s} value={s}>
                {PARTNER_STATUS_LABEL[s]}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="space-y-2">
        <Label htmlFor="adminMemo">내부 메모</Label>
        <Textarea
          id="adminMemo"
          name="adminMemo"
          rows={6}
          defaultValue={item.adminMemo ?? ""}
          placeholder="통화 내용, 연결한 대학·과정, 다음 연락 일정 등 (기업에 보이지 않습니다)"
        />
      </div>
      <FormMessage state={state} />
      <Button type="submit" disabled={pending} className="w-full">
        {pending && <Loader2 className="animate-spin" />}
        저장
      </Button>
    </form>
  )
}
