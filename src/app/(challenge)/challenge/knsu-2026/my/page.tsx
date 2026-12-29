import type { Metadata } from "next"
import { connection } from "next/server"
import { Suspense } from "react"
import { ContestMy } from "@/components/site/contest/ContestMy"
import { ContestPreviewNotice } from "@/components/site/contest/ContestPreviewNotice"
import { ContestPageShell } from "@/components/site/contest/ContestPageShell"
import { knsu2026, knsu2026Form } from "@/content/site"
import { contestPhases } from "@/lib/contestPreview"

const t = knsu2026Form.my

export const metadata: Metadata = {
  title: `${t.title} · ${knsu2026.shortName}`,
  description: t.description,
  robots: { index: false },
}

async function MyBody() {
  await connection()
  const { apply, submit, survey, preview } = await contestPhases()
  return (
    <>
      {preview && <ContestPreviewNotice />}
      <ContestMy open={apply === "open"} submit={submit} survey={survey} />
    </>
  )
}

export default function ContestMyPage() {
  return (
    <ContestPageShell title={t.title} description={t.description}>
      <Suspense fallback={<div className="h-72 animate-pulse rounded-2xl border bg-white" />}>
        <MyBody />
      </Suspense>
    </ContestPageShell>
  )
}
