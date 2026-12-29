import type { Metadata } from "next"
import Link from "next/link"
import { connection } from "next/server"
import { Suspense } from "react"
import { CalendarClock } from "lucide-react"
import { ContestApplyForm } from "@/components/site/contest/ContestApplyForm"
import { ContestPageShell } from "@/components/site/contest/ContestPageShell"
import { Button } from "@/components/ui/button"
import { knsu2026, knsu2026Form } from "@/content/site"
import { applyPhase, isContestTrial } from "@/lib/contest"
import { subsiteHref } from "@/lib/subsites"

const t = knsu2026Form.apply

export const metadata: Metadata = {
  title: `${t.title} · ${knsu2026.shortName}`,
  description: t.description,
}

/** 신청 기간인지는 접속한 시각으로 판단합니다. 시작 전에는 시험 운영으로 열립니다. */
async function ApplyBody() {
  await connection()
  if (applyPhase() === "open") return <ContestApplyForm trial={isContestTrial()} />
  return (
    <div className="flex flex-col items-center rounded-2xl border bg-white px-6 py-14 text-center">
      <CalendarClock className="size-12 text-brand" />
      <h2 className="mt-5 text-xl font-bold md:text-2xl">{t.after.title}</h2>
      <p className="mt-3 max-w-md leading-relaxed text-muted-foreground">{t.after.body}</p>
      <Button asChild variant="outline" className="mt-8">
        <Link href={subsiteHref(`/challenge/${knsu2026.slug}`)}>{t.back}</Link>
      </Button>
    </div>
  )
}

export default function ContestApplyPage() {
  return (
    <ContestPageShell title={t.title} description={t.description} current="apply">
      <Suspense fallback={<div className="h-96 animate-pulse rounded-2xl border bg-white" />}>
        <ApplyBody />
      </Suspense>
    </ContestPageShell>
  )
}
