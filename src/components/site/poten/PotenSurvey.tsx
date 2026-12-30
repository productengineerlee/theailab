"use client"

import type { FormEvent, ReactNode } from "react"
import { Loader2 } from "lucide-react"
import { Choice } from "@/components/site/contest/ContestSurvey"
import { PotenSurveyFields } from "@/components/site/poten/PotenSurveyFields"
import { Button } from "@/components/ui/button"
import { eduPotenForm } from "@/content/site"
import type { ContestPhase } from "@/lib/contest"
import type { PotenMine } from "@/lib/poten"

const t = eduPotenForm.survey

interface PotenSurveyProps {
  mine: PotenMine
  phase: ContestPhase
  pending: boolean
  message: ReactNode
  /** 마지막 제출이 실패했는지. 실패 안내는 버튼 옆에, 성공 안내는 위에 보입니다. */
  failed: boolean
  onSubmit: (ev: FormEvent<HTMLFormElement>) => void
}

/** 공모전 만족도 조사. 팀은 팀원마다 이름을 골라 한 번씩 참여합니다. */
export function PotenSurvey({ mine, phase, pending, message, failed, onSubmit }: PotenSurveyProps) {
  const left = mine.members.map((m, i) => ({ value: String(i), label: m.name })).filter((_, i) => !mine.surveyed.includes(i))
  if (left.length === 0) return <p className="mt-1.5 font-semibold text-emerald-700">{mine.teamName ? t.allDone : t.done}</p>
  if (phase !== "open") return <p className="mt-1.5 leading-relaxed text-muted-foreground">{phase === "before" ? t.before : t.closed}</p>
  return (
    <>
      <p className="mt-1.5 leading-relaxed text-muted-foreground">{t.open}</p>
      {!pending && !failed && message}
      {/* 한 사람이 내면 다음 팀원을 위해 폼을 비웁니다. */}
      <form key={mine.surveyed.length} onSubmit={onSubmit} className="mt-6 space-y-7" noValidate>
        {mine.teamName ? (
          <div className="rounded-xl bg-muted/50 p-4 md:p-5">
            <Choice name="position" question={t.who} options={left} />
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              {t.whoNote}
              {mine.surveyed.length > 0 && ` ${t.finished}: ${mine.surveyed.map((i) => mine.members[i]?.name).join(", ")}`}
            </p>
          </div>
        ) : (
          <input type="hidden" name="position" value="0" />
        )}
        <PotenSurveyFields kind="contest" />
        {!pending && failed && message}
        <div className="space-y-2">
          <Button type="submit" size="lg" className="w-full" disabled={pending}>
            {pending && <Loader2 className="animate-spin" />}
            {t.submit}
          </Button>
          <p className="text-center text-sm text-muted-foreground">{t.submitNote}</p>
        </div>
      </form>
    </>
  )
}
