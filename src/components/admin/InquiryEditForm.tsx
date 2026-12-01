"use client"

import { useActionState } from "react"
import { Loader2 } from "lucide-react"
import { updateInquiry, type FormState } from "@/app/actions/admin"
import { FormMessage } from "@/components/admin/FormMessage"
import { submitWithoutReset } from "@/components/admin/submitWithoutReset"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { INQUIRY_STATUS_LABEL, type Inquiry, type InquiryStatus } from "@/lib/types"

export function InquiryEditForm({ inquiry }: { inquiry: Inquiry }) {
  const [state, action, pending] = useActionState<FormState, FormData>(
    updateInquiry.bind(null, inquiry.id),
    { status: "idle" },
  )
  return (
    <form onSubmit={submitWithoutReset(action)} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="status">진행 상태</Label>
        <Select name="status" defaultValue={inquiry.status}>
          <SelectTrigger id="status" className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {(Object.keys(INQUIRY_STATUS_LABEL) as InquiryStatus[]).map((s) => (
              <SelectItem key={s} value={s}>
                {INQUIRY_STATUS_LABEL[s]}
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
          defaultValue={inquiry.adminMemo ?? ""}
          placeholder="통화 내용, 다음 연락 일정 등 (고객에게 보이지 않습니다)"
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
