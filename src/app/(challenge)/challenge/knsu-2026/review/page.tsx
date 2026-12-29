import type { Metadata } from "next"
import { connection } from "next/server"
import { Suspense } from "react"
import { ContestJudge } from "@/components/site/contest/ContestJudge"
import { ContestPageShell } from "@/components/site/contest/ContestPageShell"
import { knsu2026, knsu2026Form } from "@/content/site"
import { isContestTrial } from "@/lib/contest"
import { TRIAL_JUDGE_CODES } from "@/lib/contestTrialJudge"

const t = knsu2026Form.review

export const metadata: Metadata = {
  title: `${t.title} · ${knsu2026.shortName}`,
  robots: { index: false, follow: false },
}

async function ReviewBody() {
  await connection()
  return <ContestJudge trialCodes={isContestTrial() ? TRIAL_JUDGE_CODES : undefined} />
}

export default function ContestReviewPage() {
  return (
    <ContestPageShell title={t.title} description={t.description}>
      <Suspense fallback={<div className="h-72 animate-pulse rounded-2xl border bg-white" />}>
        <ReviewBody />
      </Suspense>
    </ContestPageShell>
  )
}
