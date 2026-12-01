"use client"

import { useActionState } from "react"
import { Loader2 } from "lucide-react"
import { saveStats, type FormState } from "@/app/actions/admin"
import { FormMessage } from "@/components/admin/FormMessage"
import { submitWithoutReset } from "@/components/admin/submitWithoutReset"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import type { SiteStat } from "@/lib/types"

export function StatsForm({ stats }: { stats: SiteStat[] }) {
  const [state, action, pending] = useActionState<FormState, FormData>(saveStats, { status: "idle" })
  return (
    <Card className="max-w-3xl">
      <CardContent>
        <form onSubmit={submitWithoutReset(action)} className="space-y-4">
          <div className="hidden grid-cols-[1fr_8rem_5rem] gap-3 text-sm font-medium text-muted-foreground md:grid">
            <span>항목명</span>
            <span>숫자</span>
            <span>단위</span>
          </div>
          {stats.map((s) => (
            <div key={s.key} className="grid grid-cols-[1fr_8rem_5rem] gap-3">
              <input type="hidden" name="key" value={s.key} />
              <Input name="label" defaultValue={s.label} aria-label="항목명" />
              <Input name="value" defaultValue={s.value} aria-label="숫자" />
              <Input name="suffix" defaultValue={s.suffix} aria-label="단위" placeholder="+" />
            </div>
          ))}
          <p className="text-xs text-muted-foreground">
            홈 화면과 레퍼런스 페이지 상단에 이 순서대로 보입니다. 예: 누적 수강생 / 10,000 / +
          </p>
          <FormMessage state={state} />
          <Button type="submit" disabled={pending}>
            {pending && <Loader2 className="animate-spin" />}
            저장
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
