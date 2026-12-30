import type { Metadata } from "next"
import { connection } from "next/server"
import { Suspense } from "react"
import { PotenMy } from "@/components/site/poten/PotenMy"
import { PotenPageShell } from "@/components/site/poten/PotenPageShell"
import { eduPoten, eduPotenForm } from "@/content/site"
import { isPotenTrial, potenApplyPhase, potenSubmitPhase, potenSurveyPhase } from "@/lib/poten"

const t = eduPotenForm.my

export const metadata: Metadata = {
  title: `${t.title} · ${eduPoten.name}`,
  description: t.description,
  robots: { index: false },
}

async function MyBody() {
  await connection()
  return <PotenMy open={potenApplyPhase() === "open"} submit={potenSubmitPhase()} survey={potenSurveyPhase()} trial={isPotenTrial()} />
}

export default function PotenMyPage() {
  return (
    <PotenPageShell title={t.title} description={t.description} current="my">
      <Suspense fallback={<div className="h-72 animate-pulse rounded-2xl border bg-white" />}>
        <MyBody />
      </Suspense>
    </PotenPageShell>
  )
}
