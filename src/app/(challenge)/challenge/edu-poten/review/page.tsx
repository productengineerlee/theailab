import type { Metadata } from "next"
import { PotenJudge } from "@/components/site/poten/PotenJudge"
import { PotenPageShell } from "@/components/site/poten/PotenPageShell"
import { eduPoten, eduPotenForm } from "@/content/site"

const t = eduPotenForm.review

export const metadata: Metadata = {
  title: `${t.title} · ${eduPoten.name}`,
  robots: { index: false, follow: false },
}

export default function PotenReviewPage() {
  return (
    <PotenPageShell title={t.title} description={t.description}>
      <PotenJudge />
    </PotenPageShell>
  )
}
