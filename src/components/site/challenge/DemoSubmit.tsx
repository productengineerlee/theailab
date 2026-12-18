"use client"

import { useState } from "react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { knsuChallenge, knsuDemo } from "@/content/site"
import type { ChallengeSubmission, ChallengeTrack } from "@/lib/types"
import { cn } from "@/lib/utils"
import { Empty } from "./DemoMentors"
import { MY_SUBMISSION_ID, trackLabel, type DemoRole, type DemoStage } from "./demoModel"

interface DemoSubmitProps {
  role: DemoRole
  stage: DemoStage
  submissions: ChallengeSubmission[]
  onChange: (next: ChallengeSubmission[]) => void
}

type Draft = Pick<ChallengeSubmission, "track" | "title" | "team" | "affiliation" | "problem" | "process" | "outcome" | "link"> & { tools: string }

const blank: Draft = { track: "student", title: "", team: "", affiliation: "", tools: "", problem: "", process: "", outcome: "", link: "" }

const fields: { key: Exclude<keyof Draft, "track">; label: string; long?: boolean; placeholder: string }[] = [
  { key: "title", label: "작품명", placeholder: "예: 훈련 일지 기반 컨디션 알림 보조" },
  { key: "team", label: "참가자(팀명·인원)", placeholder: "예: 개인 또는 ○○팀 (3명)" },
  { key: "affiliation", label: "소속", placeholder: "예: 체육학과 / 학사지원팀" },
  { key: "tools", label: "활용 AI 도구 (쉼표로 구분)", placeholder: "예: ChatGPT, Google 스프레드시트" },
  { key: "problem", label: "해결한 문제", long: true, placeholder: "어떤 현장 문제였나요?" },
  { key: "process", label: "적용 과정", long: true, placeholder: "어떤 도구로 어떻게 만들었고, AI 결과는 어떻게 검증했나요?" },
  { key: "outcome", label: "실제 성과", long: true, placeholder: "시간 단축 등 전·후 비교로 적어 주세요." },
  { key: "link", label: "결과물·시연 영상 링크", placeholder: "https://" },
]

/** 과제 제출: 임시저장과 최종 제출. 심사가 시작되면 잠깁니다. */
export function DemoSubmit({ role, stage, submissions, onChange }: DemoSubmitProps) {
  const mine = submissions.find((s) => s.id === MY_SUBMISSION_ID)
  const [draft, setDraft] = useState<Draft>(() => (mine ? { ...mine, tools: mine.tools.join(", ") } : blank))
  const [checks, setChecks] = useState<boolean[]>(() => knsuDemo.submitChecks.map(() => mine?.status === "submitted"))
  const locked = stage === "review" || stage === "award"
  const sent = mine?.status === "submitted"

  if (role !== "participant") {
    const count = (t: ChallengeTrack, st: ChallengeSubmission["status"]) => submissions.filter((s) => s.track === t && s.status === st).length
    return (
      <div className="space-y-4">
        <Empty>과제 제출은 참가자 역할에서 체험할 수 있습니다. 아래는 현재 접수 현황입니다.</Empty>
        <div className="grid gap-3 sm:grid-cols-2">
          {knsuChallenge.tracks.map((t) => (
            <div key={t.key} className="rounded-xl border bg-white p-5">
              <p className="font-bold">
                {t.tag} · {t.name}
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                최종 제출 {count(t.key, "submitted")}건 · 임시저장 {count(t.key, "draft")}건 · 결격 {count(t.key, "disqualified")}건
              </p>
            </div>
          ))}
        </div>
      </div>
    )
  }

  const save = (status: ChallengeSubmission["status"]) => {
    const next: ChallengeSubmission = {
      id: MY_SUBMISSION_ID,
      ...draft,
      tools: draft.tools.split(",").map((t) => t.trim()).filter(Boolean),
      status,
      reviews: mine?.reviews ?? [],
      isSample: false,
    }
    onChange(mine ? submissions.map((s) => (s.id === MY_SUBMISSION_ID ? next : s)) : [...submissions, next])
    toast.success(status === "draft" ? "임시저장했습니다." : "최종 제출했습니다. 심사 단계에서 채점됩니다.")
  }
  const complete = fields.every((f) => draft[f.key].trim()) && checks.every(Boolean)

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_18rem]">
      <form
        className="space-y-5 rounded-2xl border bg-white p-5 md:p-7"
        onSubmit={(e) => {
          e.preventDefault()
          if (complete) save("submitted")
        }}
      >
        {locked && <p className="rounded-lg bg-amber-50 p-3 text-sm text-amber-800">접수가 마감되어 수정할 수 없습니다.</p>}
        <fieldset disabled={locked || sent} className="space-y-5">
          <div className="space-y-1.5">
            <Label>트랙</Label>
            <Select value={draft.track} onValueChange={(v) => setDraft({ ...draft, track: v as ChallengeTrack })}>
              <SelectTrigger className="w-full sm:w-64" aria-label="트랙">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {knsuChallenge.tracks.map((t) => (
                  <SelectItem key={t.key} value={t.key}>
                    {t.tag} · {t.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {fields.map((f) => (
              <div key={f.key} className={cn("space-y-1.5", f.long && "sm:col-span-2")}>
                <Label htmlFor={`sub-${f.key}`}>{f.label}</Label>
                {f.long ? (
                  <Textarea id={`sub-${f.key}`} rows={3} value={draft[f.key]} placeholder={f.placeholder} onChange={(e) => setDraft({ ...draft, [f.key]: e.target.value })} />
                ) : (
                  <Input id={`sub-${f.key}`} value={draft[f.key]} placeholder={f.placeholder} onChange={(e) => setDraft({ ...draft, [f.key]: e.target.value })} />
                )}
              </div>
            ))}
          </div>
          <div className="space-y-2.5 rounded-xl bg-muted/50 p-4">
            {knsuDemo.submitChecks.map((label, i) => (
              <div key={label} className="flex items-start gap-2.5">
                <Checkbox
                  id={`chk-${i}`}
                  checked={checks[i]}
                  onCheckedChange={(v) => setChecks(checks.map((c, j) => (j === i ? v === true : c)))}
                  className="mt-0.5"
                />
                <Label htmlFor={`chk-${i}`} className="leading-relaxed font-normal">
                  {label}
                </Label>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            <Button type="button" variant="outline" onClick={() => save("draft")} disabled={!draft.title.trim()}>
              임시저장
            </Button>
            <Button type="submit" disabled={!complete}>
              최종 제출
            </Button>
          </div>
        </fieldset>
      </form>

      <aside className="h-fit space-y-3 rounded-2xl border bg-white p-5 text-sm">
        <p className="font-bold">내 제출 상태</p>
        <p className={cn("w-fit rounded px-2 py-1 font-semibold", sent ? "bg-emerald-50 text-emerald-700" : mine ? "bg-amber-50 text-amber-700" : "bg-muted")}>
          {sent ? `최종 제출 (${trackLabel(mine.track)})` : mine ? "임시저장" : "미제출"}
        </p>
        <p className="leading-relaxed text-muted-foreground">
          모든 항목과 확인란을 채워야 최종 제출할 수 있습니다. 최종 제출 후에는 수정할 수 없습니다.
        </p>
        <p className="leading-relaxed text-muted-foreground">{knsuChallenge.submitNote}</p>
      </aside>
    </div>
  )
}
