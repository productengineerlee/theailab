"use client"

import { useState } from "react"
import { toast } from "sonner"
import { DraftBadge } from "@/components/site/DraftBadge"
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
import { averageScore, criteria, rankTrack, total, type DemoRole } from "./demoModel"

interface DemoReviewProps {
  role: DemoRole
  submissions: ChallengeSubmission[]
  onChange: (next: ChallengeSubmission[]) => void
}

/** 심사 워크스페이스: 심사위원은 트랙별 채점, 운영자는 결격 처리와 집계 */
export function DemoReview({ role, submissions, onChange }: DemoReviewProps) {
  const [track, setTrack] = useState<ChallengeTrack>("staff")
  const [judge, setJudge] = useState(knsuDemo.judges[0])
  const [openId, setOpenId] = useState<string | null>(null)

  if (role !== "judge" && role !== "admin") {
    return <Empty>심사 워크스페이스는 심사위원·운영자만 볼 수 있습니다. 위에서 역할을 바꿔 보세요.</Empty>
  }

  const list = submissions.filter((s) => s.track === track && s.status !== "draft")
  const ranked = rankTrack(submissions, track)
  const update = (s: ChallengeSubmission) => onChange(submissions.map((x) => (x.id === s.id ? s : x)))

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex rounded-lg border bg-white p-1" role="group" aria-label="트랙 선택">
          {knsuChallenge.tracks.map((t) => (
            <button
              key={t.key}
              type="button"
              aria-pressed={track === t.key}
              onClick={() => setTrack(t.key)}
              className={cn("rounded-md px-3 py-1.5 text-sm font-semibold", track === t.key ? "bg-primary text-white" : "text-muted-foreground")}
            >
              {t.tag} · {t.name}
            </button>
          ))}
        </div>
        {role === "judge" && (
          <Select value={judge} onValueChange={setJudge}>
            <SelectTrigger className="w-40" aria-label="체험할 심사위원">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {knsuDemo.judges.map((j) => (
                <SelectItem key={j} value={j}>
                  {j}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}
      </div>

      {role === "admin" ? (
        <div className="overflow-x-auto rounded-2xl border bg-white">
          <table className="w-full min-w-[40rem] text-left text-sm">
            <thead className="border-b bg-muted/50 text-muted-foreground">
              <tr>
                <th className="px-4 py-3 font-medium">순위</th>
                <th className="px-4 py-3 font-medium">작품</th>
                <th className="px-4 py-3 font-medium">심사</th>
                <th className="px-4 py-3 font-medium">평균</th>
                <th className="px-4 py-3 font-medium">시상(안)</th>
                <th className="px-4 py-3 text-right font-medium">결격</th>
              </tr>
            </thead>
            <tbody>
              {list.map((s) => {
                const r = ranked.find((x) => x.submission.id === s.id)
                const avg = averageScore(s)
                return (
                  <tr key={s.id} className={cn("border-b last:border-0", s.status === "disqualified" && "bg-red-50/50 text-muted-foreground")}>
                    <td className="px-4 py-3 font-bold">{r?.rank ?? "-"}</td>
                    <td className="px-4 py-3">
                      <p className="font-semibold text-foreground">
                        {s.title} <DraftBadge when={s.isSample} label="예시" />
                      </p>
                      <p className="text-xs text-muted-foreground">{s.team}</p>
                    </td>
                    <td className="px-4 py-3">{s.reviews.length}명</td>
                    <td className="px-4 py-3 font-semibold">{avg ?? "-"}</td>
                    <td className="px-4 py-3">{r?.grade ?? "-"}</td>
                    <td className="px-4 py-3 text-right">
                      <Button
                        size="sm"
                        variant={s.status === "disqualified" ? "default" : "outline"}
                        onClick={() => update({ ...s, status: s.status === "disqualified" ? "submitted" : "disqualified" })}
                      >
                        {s.status === "disqualified" ? "결격 해제" : "결격 처리"}
                      </Button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
          {list.length === 0 && <p className="p-6 text-center text-sm text-muted-foreground">이 트랙에 최종 제출된 작품이 없습니다.</p>}
        </div>
      ) : (
        <ul className="space-y-3">
          {list.filter((s) => s.status === "submitted").map((s) => {
            const mine = s.reviews.find((r) => r.judge === judge)
            const open = openId === s.id
            return (
              <li key={s.id} className="rounded-2xl border bg-white">
                <button type="button" onClick={() => setOpenId(open ? null : s.id)} aria-expanded={open} className="flex w-full items-center justify-between gap-4 p-5 text-left">
                  <span>
                    <span className="font-bold">{s.title}</span> <DraftBadge when={s.isSample} label="예시" />
                    <span className="mt-0.5 block text-sm text-muted-foreground">
                      {s.team} · {s.affiliation} · {s.tools.join(", ")}
                    </span>
                  </span>
                  <span className={cn("shrink-0 rounded px-2 py-1 text-xs font-semibold", mine ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700")}>
                    {mine ? `채점 완료 ${total(mine.scores)}점` : "미채점"}
                  </span>
                </button>
                {open && (
                  <ScoreForm
                    key={`${s.id}-${judge}`}
                    submission={s}
                    judge={judge}
                    onSave={(next) => {
                      update(next)
                      setOpenId(null)
                      toast.success("채점을 저장했습니다.")
                    }}
                  />
                )}
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}

function ScoreForm({ submission: s, judge, onSave }: { submission: ChallengeSubmission; judge: string; onSave: (s: ChallengeSubmission) => void }) {
  const prev = s.reviews.find((r) => r.judge === judge)
  const [scores, setScores] = useState<Record<string, number>>(prev?.scores ?? {})
  const [comment, setComment] = useState(prev?.comment ?? "")
  const [noConflict, setNoConflict] = useState(!!prev)
  const filled = criteria.every((c) => scores[c.key] !== undefined)

  return (
    <div className="grid gap-6 border-t p-5 lg:grid-cols-2">
      <dl className="space-y-3 text-sm">
        {(["problem", "process", "outcome"] as const).map((k) => (
          <div key={k}>
            <dt className="font-semibold">{{ problem: "해결한 문제", process: "적용 과정", outcome: "실제 성과" }[k]}</dt>
            <dd className="mt-0.5 leading-relaxed text-muted-foreground">{s[k]}</dd>
          </div>
        ))}
        {s.link && (
          <a href={s.link} target="_blank" rel="noopener noreferrer" className="inline-block font-semibold text-brand underline">
            결과물 열기
          </a>
        )}
      </dl>
      <form
        className="space-y-4"
        onSubmit={(e) => {
          e.preventDefault()
          const review = { judge, scores, comment: comment.trim() }
          onSave({ ...s, reviews: [...s.reviews.filter((r) => r.judge !== judge), review] })
        }}
      >
        {criteria.map((c) => (
          <div key={c.key} className="flex items-center justify-between gap-4">
            <Label htmlFor={`sc-${s.id}-${c.key}`} className="leading-snug">
              {c.label}
            </Label>
            <div className="flex shrink-0 items-center gap-1.5">
              <Input
                id={`sc-${s.id}-${c.key}`}
                type="number"
                min={0}
                max={c.max}
                required
                className="w-20 text-right"
                value={scores[c.key] ?? ""}
                onChange={(e) => {
                  const v = e.target.value === "" ? undefined : Math.min(c.max, Math.max(0, Number(e.target.value)))
                  const next = { ...scores }
                  if (v === undefined) delete next[c.key]
                  else next[c.key] = v
                  setScores(next)
                }}
              />
              <span className="w-10 text-sm text-muted-foreground">/{c.max}</span>
            </div>
          </div>
        ))}
        <p className="text-right font-bold">합계 {total(scores)} / 100</p>
        <div className="space-y-1.5">
          <Label htmlFor={`cm-${s.id}`}>심사평</Label>
          <Textarea id={`cm-${s.id}`} rows={2} value={comment} onChange={(e) => setComment(e.target.value)} />
        </div>
        <div className="flex items-start gap-2.5">
          <Checkbox id={`nc-${s.id}`} checked={noConflict} onCheckedChange={(v) => setNoConflict(v === true)} className="mt-0.5" />
          <Label htmlFor={`nc-${s.id}`} className="font-normal">
            이 작품의 참가자와 이해관계가 없습니다.
          </Label>
        </div>
        <Button type="submit" disabled={!filled || !noConflict}>
          채점 저장
        </Button>
      </form>
    </div>
  )
}
