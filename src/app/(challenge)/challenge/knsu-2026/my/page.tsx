import type { Metadata } from "next"
import { connection } from "next/server"
import { Suspense } from "react"
import { ContestMy } from "@/components/site/contest/ContestMy"
import { ContestPageShell } from "@/components/site/contest/ContestPageShell"
import { knsu2026, knsu2026Form } from "@/content/site"
import { applyPhase, isContestTrial, submitPhase, surveyPhase } from "@/lib/contest"

const t = knsu2026Form.my

export const metadata: Metadata = {
  title: `${t.title} · ${knsu2026.shortName}`,
  description: t.description,
  robots: { index: false },
}

async function MyBody() {
  await connection()
  return <ContestMy open={applyPhase() === "open"} submit={submitPhase()} survey={surveyPhase()} trial={isContestTrial()} />
}

export default function ContestMyPage() {
  return (
    <ContestPageShell title={t.title} description={t.description} current="my">
      <Suspense fallback={<div className="h-72 animate-pulse rounded-2xl border bg-white" />}>
        <MyBody />
      </Suspense>
    </ContestPageShell>
  )
}
