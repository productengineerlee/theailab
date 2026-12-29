"use client"

import { useActionState } from "react"
import type { FormState } from "@/app/actions/admin"
import { purgeContest, saveReportDate } from "@/app/actions/contestCloseAdmin"
import { FormMessage } from "@/components/admin/FormMessage"
import { submitWithoutReset } from "@/components/admin/submitWithoutReset"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { PURGE_PHRASE } from "@/lib/contest"

const idle: FormState = { status: "idle" }

export function ReportDateForm({ date }: { date: string | null }) {
  const [state, action, pending] = useActionState<FormState, FormData>(saveReportDate, idle)
  return (
    <form onSubmit={submitWithoutReset(action)} className="space-y-3">
      <div className="flex flex-wrap items-end gap-3">
        <div className="space-y-2">
          <Label htmlFor="report-date">결과보고서 최종 제출일</Label>
          <Input id="report-date" name="date" type="date" defaultValue={date ?? ""} className="w-48" />
        </div>
        <Button type="submit" variant="outline" disabled={pending}>
          저장
        </Button>
      </div>
      <FormMessage state={state} />
    </form>
  )
}

const HANDOVER = [
  { name: "entries", label: "참가 신청 명단을 내려받아 학교에 전달했습니다." },
  { name: "review", label: "심사 결과(트랙 A·B)를 내려받아 학교에 전달했습니다." },
  { name: "mileage", label: "마일리지 지급 명단을 내려받아 학교에 전달했습니다." },
  { name: "works", label: "보관이 필요한 작품 파일을 모두 내려받아 학교에 전달했습니다." },
]

export function PurgeForm({ disabled }: { disabled: boolean }) {
  const [state, action, pending] = useActionState<FormState, FormData>(purgeContest, idle)
  const submit = submitWithoutReset(action)
  return (
    <form
      onSubmit={(ev) => {
        if (!window.confirm("정말 파기할까요? 신청 정보와 제출 파일이 모두 지워지고 되돌릴 수 없습니다.")) return ev.preventDefault()
        return submit(ev)
      }}
      className="space-y-4"
    >
      <fieldset disabled={disabled} className="space-y-4 disabled:opacity-60">
        <ul className="space-y-2.5">
          {HANDOVER.map((h) => (
            <li key={h.name} className="flex items-start gap-2.5">
              <Checkbox id={`purge-${h.name}`} name={h.name} className="mt-0.5" />
              <Label htmlFor={`purge-${h.name}`} className="leading-relaxed">
                {h.label}
              </Label>
            </li>
          ))}
        </ul>
        <div className="space-y-2">
          <Label htmlFor="purge-backup">DB 백업 보관 기간 (Supabase의 Database &gt; Backups에서 확인)</Label>
          <Input id="purge-backup" name="backup" maxLength={200} placeholder="예: 7일" className="max-w-sm" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="purge-phrase">확인 문구: {PURGE_PHRASE}</Label>
          <Input id="purge-phrase" name="phrase" autoComplete="off" placeholder="위 문구를 그대로 입력해 주세요" className="max-w-sm" />
        </div>
        <Button type="submit" variant="destructive" disabled={pending}>
          {pending ? "파기하는 중" : "개인정보 파기하기"}
        </Button>
      </fieldset>
      <FormMessage state={state} />
    </form>
  )
}
