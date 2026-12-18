"use client"

import { useState } from "react"
import { Users } from "lucide-react"
import { DraftBadge } from "@/components/site/DraftBadge"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { knsuChallenge, knsuDemo } from "@/content/site"
import { seedChallengeMentors } from "@/content/seed"
import { cn } from "@/lib/utils"
import { ME, trackTag, type DemoRole, type DemoStage, type MentorRequest, type RequestKind } from "./demoModel"

interface DemoMentorsProps {
  role: DemoRole
  stage: DemoStage
  requests: MentorRequest[]
  onChange: (next: MentorRequest[]) => void
}

const mentors = seedChallengeMentors
const areas = Array.from(new Set(mentors.flatMap((m) => m.areas)))
const kindLabel = (k: RequestKind) => knsuDemo.requestKinds.find((x) => x.key === k)?.label ?? k
const statusLabel: Record<MentorRequest["status"], string> = { pending: "대기", accepted: "수락됨", done: "피드백 완료" }
const statusClass: Record<MentorRequest["status"], string> = {
  pending: "bg-amber-50 text-amber-700",
  accepted: "bg-brand-soft text-brand",
  done: "bg-emerald-50 text-emerald-700",
}

/** 멘토 매칭: 참가자는 신청, 멘토는 받은 신청에 피드백 */
export function DemoMentors({ role, stage, requests, onChange }: DemoMentorsProps) {
  const [area, setArea] = useState<string | null>(null)
  // 닫히는 동안에도 제목이 남도록, 신청 대상 멘토와 열림 상태를 따로 둡니다.
  const [target, setTarget] = useState<string | null>(null)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [mentorSelf, setMentorSelf] = useState(mentors[0].id)

  const used = (id: string) => requests.filter((r) => r.mentorId === id).length
  const canApply = role === "participant" && (stage === "open" || stage === "mentoring")
  const defaultKind: RequestKind = stage === "mentoring" ? "mid" : "consulting"
  const shown = area ? mentors.filter((m) => m.areas.includes(area)) : mentors
  const mine = requests.filter((r) => r.requester === ME)

  if (role === "mentor") {
    const inbox = requests.filter((r) => r.mentorId === mentorSelf)
    return (
      <div className="space-y-5">
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-sm font-semibold">체험할 멘토</span>
          <Select value={mentorSelf} onValueChange={setMentorSelf}>
            <SelectTrigger className="w-56" aria-label="체험할 멘토">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {mentors.map((m) => (
                <SelectItem key={m.id} value={m.id}>
                  {m.name} ({used(m.id)}/{m.slots})
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        {inbox.length === 0 ? (
          <Empty>받은 신청이 없습니다. 참가자 역할로 바꿔 이 멘토에게 신청해 보세요.</Empty>
        ) : (
          <ul className="space-y-3">
            {inbox.map((r) => (
              <MentorInboxItem key={r.id} request={r} onSave={(next) => onChange(requests.map((x) => (x.id === r.id ? next : x)))} />
            ))}
          </ul>
        )}
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2" role="group" aria-label="전문 분야 필터">
        {[null, ...areas].map((a) => (
          <button
            key={a ?? "all"}
            type="button"
            onClick={() => setArea(a)}
            aria-pressed={area === a}
            className={cn(
              "rounded-full border px-3 py-1.5 text-sm font-medium transition-colors",
              area === a ? "border-primary bg-primary text-white" : "bg-white hover:bg-muted",
            )}
          >
            {a ?? "전체"}
          </button>
        ))}
      </div>

      <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {shown.map((m) => {
          const n = used(m.id)
          const full = n >= m.slots
          const already = mine.some((r) => r.mentorId === m.id && r.kind === defaultKind)
          return (
            <li key={m.id} className="flex flex-col rounded-2xl border bg-white p-5">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-lg font-bold">
                    {m.name} <DraftBadge when={m.isSample} label="예시" />
                  </p>
                  <p className="text-sm text-muted-foreground">{m.title}</p>
                </div>
                <span className={cn("flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold", full ? "bg-red-50 text-red-600" : "bg-muted")}>
                  <Users className="size-3.5" /> {n}/{m.slots}
                </span>
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {m.areas.map((a) => (
                  <span key={a} className="rounded bg-brand-soft px-2 py-0.5 text-xs font-medium text-brand">
                    {a}
                  </span>
                ))}
                {m.tracks.map((t) => (
                  <span key={t} className="rounded bg-muted px-2 py-0.5 text-xs font-medium">
                    {trackTag(t)}
                  </span>
                ))}
              </div>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{m.bio}</p>
              {role === "participant" && (
                <Button className="mt-4" size="sm" disabled={!canApply || full || already} onClick={() => {
                    setTarget(m.id)
                    setDialogOpen(true)
                  }}>
                  {already ? "신청 완료" : full ? "신청 마감" : !canApply ? "신청 기간 아님" : `${kindLabel(defaultKind)} 신청`}
                </Button>
              )}
            </li>
          )
        })}
      </ul>

      {role === "participant" && (
        <div>
          <h3 className="text-lg font-bold">내 신청</h3>
          {mine.length === 0 ? (
            <Empty>아직 신청한 멘토링이 없습니다.</Empty>
          ) : (
            <ul className="mt-3 space-y-3">
              {mine.map((r) => (
                <li key={r.id} className="rounded-xl border bg-white p-4">
                  <div className="flex flex-wrap items-center gap-2 text-sm">
                    <span className="font-bold">{mentors.find((m) => m.id === r.mentorId)?.name}</span>
                    <span className="text-muted-foreground">· {kindLabel(r.kind)}</span>
                    <span className={cn("rounded px-2 py-0.5 text-xs font-semibold", statusClass[r.status])}>{statusLabel[r.status]}</span>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">질문: {r.question}</p>
                  {r.feedback && <p className="mt-2 rounded-lg bg-emerald-50 p-3 text-sm">멘토 피드백: {r.feedback}</p>}
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      <RequestDialog
        mentorId={target}
        open={dialogOpen}
        kind={defaultKind}
        onClose={() => setDialogOpen(false)}
        onSubmit={(r) => {
          onChange([...requests, r])
          setDialogOpen(false)
        }}
      />
    </div>
  )
}

function RequestDialog({
  mentorId,
  open,
  kind,
  onClose,
  onSubmit,
}: {
  mentorId: string | null
  open: boolean
  kind: RequestKind
  onClose: () => void
  onSubmit: (r: MentorRequest) => void
}) {
  const mentor = mentors.find((m) => m.id === mentorId)
  const f = knsuDemo.requestFields
  return (
    <Dialog open={open && !!mentor} onOpenChange={(o) => !o && onClose()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            {mentor?.name} · {kindLabel(kind)} 신청
          </DialogTitle>
          <DialogDescription>{knsuChallenge.mentoringNote}</DialogDescription>
        </DialogHeader>
        <form
          className="space-y-4"
          onSubmit={(e) => {
            e.preventDefault()
            const d = new FormData(e.currentTarget)
            onSubmit({
              id: `r${Date.now()}`,
              mentorId: mentorId!,
              kind,
              requester: ME,
              problem: String(d.get("problem")),
              tried: String(d.get("tried")),
              question: String(d.get("question")),
              status: "pending",
              feedback: "",
            })
          }}
        >
          {(["problem", "tried", "question"] as const).map((k) => (
            <div key={k} className="space-y-1.5">
              <Label htmlFor={`req-${k}`}>{f[k]}</Label>
              <Textarea id={`req-${k}`} name={k} required rows={2} />
            </div>
          ))}
          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose}>
              취소
            </Button>
            <Button type="submit">신청하기</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

function MentorInboxItem({ request: r, onSave }: { request: MentorRequest; onSave: (r: MentorRequest) => void }) {
  const [text, setText] = useState(r.feedback)
  return (
    <li className="rounded-xl border bg-white p-5">
      <div className="flex flex-wrap items-center gap-2 text-sm">
        <span className="font-bold">{r.requester}</span>
        <span className="text-muted-foreground">· {kindLabel(r.kind)}</span>
        <span className={cn("rounded px-2 py-0.5 text-xs font-semibold", statusClass[r.status])}>{statusLabel[r.status]}</span>
      </div>
      <dl className="mt-3 grid gap-2 text-sm md:grid-cols-3">
        {(["problem", "tried", "question"] as const).map((k) => (
          <div key={k} className="rounded-lg bg-muted/50 p-3">
            <dt className="font-semibold">{knsuDemo.requestFields[k]}</dt>
            <dd className="mt-1 text-muted-foreground">{r[k]}</dd>
          </div>
        ))}
      </dl>
      {r.status === "pending" ? (
        <Button size="sm" className="mt-4" onClick={() => onSave({ ...r, status: "accepted" })}>
          신청 수락
        </Button>
      ) : (
        <div className="mt-4 space-y-2">
          <Label htmlFor={`fb-${r.id}`}>피드백</Label>
          <Textarea id={`fb-${r.id}`} rows={2} value={text} onChange={(e) => setText(e.target.value)} placeholder="참가자에게 남길 조언을 적어 주세요." />
          <Button size="sm" disabled={!text.trim()} onClick={() => onSave({ ...r, status: "done", feedback: text.trim() })}>
            피드백 보내기
          </Button>
        </div>
      )}
    </li>
  )
}

export function Empty({ children }: { children: React.ReactNode }) {
  return <p className="mt-3 rounded-xl border border-dashed bg-white p-6 text-center text-sm text-muted-foreground">{children}</p>
}
