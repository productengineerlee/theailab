import type { Metadata } from "next"
import { ContestJudge } from "@/components/site/contest/ContestJudge"
import { ContestPageShell } from "@/components/site/contest/ContestPageShell"
import { knsu2026, knsu2026Form } from "@/content/site"

const t = knsu2026Form.review

export const metadata: Metadata = {
  title: `${t.title} · ${knsu2026.shortName}`,
  robots: { index: false, follow: false },
}

export default function ContestReviewPage() {
  return (
    <ContestPageShell title={t.title} description={t.description}>
      <ContestJudge />
    </ContestPageShell>
  )
}
