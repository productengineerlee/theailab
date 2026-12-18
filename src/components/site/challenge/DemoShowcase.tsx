"use client"

import { Trophy } from "lucide-react"
import { DraftBadge } from "@/components/site/DraftBadge"
import { knsuChallenge, knsuDemo } from "@/content/site"
import type { ChallengeSubmission } from "@/lib/types"
import { cn } from "@/lib/utils"
import { Empty } from "./DemoMentors"
import { rankTrack } from "./demoModel"

interface DemoShowcaseProps {
  visible: boolean
  submissions: ChallengeSubmission[]
}

const gradeClass: Record<string, string> = {
  대상: "bg-amber-400 text-amber-950",
  최우수상: "bg-amber-200 text-amber-900",
  우수상: "bg-brand-soft text-brand",
  장려상: "bg-muted text-foreground",
}

/** 발표·쇼케이스: 수상작 발표 단계(또는 미리보기)에서만 트랙별 수상작을 공개합니다. */
export function DemoShowcase({ visible, submissions }: DemoShowcaseProps) {
  if (!visible) return <Empty>{knsuDemo.reviewingNotice}</Empty>

  return (
    <div className="space-y-10">
      {knsuChallenge.tracks.map((t) => {
        const winners = rankTrack(submissions, t.key).filter((r) => r.grade)
        return (
          <section key={t.key}>
            <h3 className="w-fit rounded-full bg-brand-soft px-4 py-1.5 text-sm font-bold text-brand">
              {t.tag} · {t.name} 수상작
            </h3>
            {winners.length === 0 ? (
              <Empty>수상작이 없습니다.</Empty>
            ) : (
              <ul className="mt-4 grid gap-4 md:grid-cols-2">
                {winners.map(({ submission: s, avg, grade }) => (
                  <li key={s.id} className="flex flex-col rounded-2xl border bg-white p-6">
                    <div className="flex items-center justify-between">
                      <span className={cn("flex items-center gap-1 rounded-full px-3 py-1 text-sm font-bold", gradeClass[grade!])}>
                        <Trophy className="size-3.5" /> {grade}
                      </span>
                      <span className="text-sm font-semibold text-muted-foreground">{avg}점</span>
                    </div>
                    <p className="mt-4 text-lg leading-snug font-bold">
                      {s.title} <DraftBadge when={s.isSample} label="예시" />
                    </p>
                    <p className="mt-1.5 text-sm text-muted-foreground">
                      {s.affiliation} ({s.team}) · {s.tools.join(", ")}
                    </p>
                    <p className="mt-3 flex-1 leading-relaxed">{s.outcome}</p>
                    {s.reviews[0]?.comment && (
                      <p className="mt-4 rounded-xl bg-muted/60 p-4 text-sm leading-relaxed">
                        <span className="font-semibold">심사평: </span>
                        {s.reviews[0].comment}
                      </p>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </section>
        )
      })}
    </div>
  )
}
