"use client"

import { startTransition, useActionState } from "react"
import { Loader2 } from "lucide-react"
import { submitPotenEventSurvey, type PotenEventSurveyState } from "@/app/actions/potenSurvey"
import { PotenSurveyFields } from "@/components/site/poten/PotenSurveyFields"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { eduPotenForm } from "@/content/site"
import type { ContestPhase } from "@/lib/contest"

const t = eduPotenForm.survey
const card = "rounded-2xl border bg-white p-6 md:p-8"

interface PotenEventSurveyProps {
  phase: ContestPhase
  /** 안내 주소에 들어 있는 참여 코드 */
  code: string
}

/** 에듀-포텐 데이 만족도 조사. 참석자는 접수번호 없이 참여합니다. */
export function PotenEventSurvey({ phase, code }: PotenEventSurveyProps) {
  const [state, action, pending] = useActionState<PotenEventSurveyState, FormData>(submitPotenEventSurvey, { status: "idle" })
  if (state.status === "success") {
    return (
      <p role="status" className={`${card} text-center text-lg font-bold text-emerald-700`}>
        {t.done}
      </p>
    )
  }
  if (phase !== "open") return <p className={`${card} text-center text-muted-foreground`}>{phase === "before" ? t.eventBefore : t.closed}</p>
  return (
    <form
      onSubmit={(ev) => {
        ev.preventDefault()
        const fd = new FormData(ev.currentTarget)
        startTransition(() => action(fd))
      }}
      className={`${card} space-y-7`}
      noValidate
    >
      {code ? (
        <input type="hidden" name="code" value={code} />
      ) : (
        <div className="space-y-2">
          <Label htmlFor="code">{t.code}</Label>
          <Input id="code" name="code" maxLength={20} autoComplete="off" placeholder={t.codeHint} className="uppercase placeholder:normal-case" />
        </div>
      )}
      <PotenSurveyFields kind="event" />
      {!pending && state.message && (
        <p role="alert" className="rounded-lg bg-destructive/10 p-3 text-sm text-destructive">
          {state.message}
        </p>
      )}
      <div className="space-y-2">
        <Button type="submit" size="lg" className="w-full" disabled={pending}>
          {pending && <Loader2 className="animate-spin" />}
          {t.submit}
        </Button>
        <p className="text-center text-sm text-muted-foreground">{t.submitNote}</p>
      </div>
    </form>
  )
}
