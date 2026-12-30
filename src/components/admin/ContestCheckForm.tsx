"use client"

import { useActionState } from "react"
import type { FormState } from "@/app/actions/admin"
import { FormMessage } from "@/components/admin/FormMessage"
import { submitWithoutReset } from "@/components/admin/submitWithoutReset"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { CHECK_LABEL, type ReviewRow } from "@/lib/contestReview"

interface ContestCheckFormProps {
  /** 점검 결과를 저장하는 서버 액션 (작품 번호까지 묶어서 넘깁니다) */
  save: (prev: FormState, fd: FormData) => Promise<FormState>
  review?: ReviewRow
}

/** 작품별 사전 점검: 필수 제출물, 결격, 이름 노출 여부를 확인하고 표시합니다. */
export function ContestCheckForm({ save, review }: ContestCheckFormProps) {
  const [state, action, pending] = useActionState<FormState, FormData>(save, { status: "idle" })
  const status = review?.check_status ?? "pending"
  return (
    <form key={status} onSubmit={submitWithoutReset(action)} className="mt-4 space-y-3 rounded-lg bg-muted/50 p-4">
      <div className="flex flex-col gap-2 md:flex-row">
        <Select name="status" defaultValue={status}>
          <SelectTrigger className="w-full bg-white md:w-36" aria-label="사전 점검 결과">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {Object.entries(CHECK_LABEL).map(([value, label]) => (
              <SelectItem key={value} value={value}>
                {label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Input name="note" maxLength={500} defaultValue={review?.check_note ?? ""} placeholder="사유 (보완 필요로 저장하면 신청자에게 보입니다)" aria-label="점검 사유" className="bg-white" />
        <Button type="submit" variant="outline" disabled={pending}>
          점검 저장
        </Button>
      </div>
      <FormMessage state={state} />
    </form>
  )
}
