"use client"

import { useState } from "react"
import { RotateCcw } from "lucide-react"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { knsuDemo } from "@/content/site"
import { seedChallengeSubmissions } from "@/content/seed"
import type { ChallengeSubmission } from "@/lib/types"
import { cn } from "@/lib/utils"
import { DemoMentors } from "./DemoMentors"
import { DemoReview } from "./DemoReview"
import { DemoShowcase } from "./DemoShowcase"
import { DemoSubmit } from "./DemoSubmit"
import { ME, MY_SUBMISSION_ID, seedRequests, type DemoRole, type DemoStage, type DemoTab, type MentorRequest } from "./demoModel"

/** 경진대회 체험 데모: 역할·단계를 바꿔 가며 멘토 매칭 → 제출 → 심사 → 발표 흐름을 눌러 봅니다. 저장하지 않습니다. */
export function KnsuDemo() {
  const [role, setRole] = useState<DemoRole>("participant")
  const [stage, setStage] = useState<DemoStage>("open")
  const [tab, setTab] = useState<DemoTab>("mentors")
  const [preview, setPreview] = useState(false)
  const [requests, setRequests] = useState<MentorRequest[]>(seedRequests)
  const [submissions, setSubmissions] = useState<ChallengeSubmission[]>(seedChallengeSubmissions)
  // 초기화할 때 하위 화면의 입력값도 함께 비우려고 key를 바꿉니다.
  const [resetKey, setResetKey] = useState(0)

  const roleInfo = knsuDemo.roles.find((r) => r.key === role)!
  const stageInfo = knsuDemo.stages.find((s) => s.key === stage)!
  const myRequests = requests.filter((r) => r.requester === ME).length
  const mySubmitted = submissions.some((s) => s.id === MY_SUBMISSION_ID && s.status === "submitted")

  const reset = () => {
    setRequests(seedRequests)
    setSubmissions(seedChallengeSubmissions)
    setStage("open")
    setPreview(false)
    setResetKey((k) => k + 1)
  }

  return (
    <div>
      <div className="border-b bg-white">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-5 py-5 md:px-8">
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 text-sm font-semibold text-muted-foreground">체험 역할</span>
            {knsuDemo.roles.map((r) => (
              <Pill key={r.key} active={role === r.key} onClick={() => setRole(r.key as DemoRole)}>
                {r.label}
              </Pill>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 text-sm font-semibold text-muted-foreground">진행 단계</span>
            {knsuDemo.stages.map((s) => (
              <Pill key={s.key} active={stage === s.key} tone="amber" onClick={() => setStage(s.key as DemoStage)}>
                {s.label}
              </Pill>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-ink text-white">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-5 py-3.5 text-sm md:flex-row md:items-center md:justify-between md:px-8">
          <p className="leading-relaxed">
            <span className="font-bold">현재 단계: {stageInfo.label}</span> · <span className="font-bold">역할: {roleInfo.label}</span> — {roleInfo.hint}
          </p>
          <div className="flex shrink-0 items-center gap-3">
            <span className="rounded-md bg-white/10 px-2.5 py-1">
              내 멘토 신청 {myRequests}건 · 최종 제출 {mySubmitted ? "완료" : "전"}
            </span>
            <button type="button" onClick={reset} className="flex items-center gap-1 underline underline-offset-4">
              <RotateCcw className="size-3.5" /> 예시 데이터 초기화
            </button>
          </div>
        </div>
      </div>

      <div className="mx-auto w-full max-w-6xl px-5 py-8 md:px-8 md:py-10">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <nav className="flex gap-1 overflow-x-auto rounded-xl border bg-white p-1" aria-label="데모 화면">
            {knsuDemo.tabs.map((t) => (
              <button
                key={t.key}
                type="button"
                onClick={() => setTab(t.key as DemoTab)}
                aria-current={tab === t.key ? "page" : undefined}
                className={cn(
                  "shrink-0 rounded-lg px-4 py-2 text-[15px] font-semibold transition-colors",
                  tab === t.key ? "bg-primary text-white" : "text-muted-foreground hover:text-foreground",
                )}
              >
                {t.label}
              </button>
            ))}
          </nav>
          {tab === "showcase" && stage !== "award" && (role === "admin" || role === "judge") && (
            <div className="flex items-center gap-2 rounded-lg border bg-white px-3 py-2">
              <Checkbox id="preview" checked={preview} onCheckedChange={(v) => setPreview(v === true)} />
              <Label htmlFor="preview" className="font-medium">
                발표 전 결과 미리보기 (심사위원·운영자)
              </Label>
            </div>
          )}
        </div>

        <div className="mt-6" key={resetKey}>
          {tab === "mentors" && <DemoMentors role={role} stage={stage} requests={requests} onChange={setRequests} />}
          {tab === "submit" && <DemoSubmit role={role} stage={stage} submissions={submissions} onChange={setSubmissions} />}
          {tab === "review" && <DemoReview role={role} submissions={submissions} onChange={setSubmissions} />}
          {tab === "showcase" && (
            <DemoShowcase visible={stage === "award" || (preview && (role === "admin" || role === "judge"))} submissions={submissions} />
          )}
        </div>
      </div>
    </div>
  )
}

function Pill({ active, tone = "brand", onClick, children }: { active: boolean; tone?: "brand" | "amber"; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "rounded-full border px-3.5 py-1.5 text-sm font-semibold transition-colors",
        active ? (tone === "amber" ? "border-amber-400 bg-amber-400 text-amber-950" : "border-primary bg-primary text-white") : "bg-white text-muted-foreground hover:bg-muted",
      )}
    >
      {children}
    </button>
  )
}
