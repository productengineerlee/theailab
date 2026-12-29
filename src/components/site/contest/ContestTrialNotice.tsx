import Link from "next/link"
import { Info } from "lucide-react"
import { connection } from "next/server"
import { knsu2026, knsu2026Form } from "@/content/site"
import { isContestTrial } from "@/lib/contest"
import { subsiteHref } from "@/lib/subsites"

const t = knsu2026Form.trial

/** 신청 시작 전 시험 운영 안내. 시작 시각이 지나면 저절로 사라집니다. (Suspense 안에 둡니다) */
export async function ContestTrialNotice() {
  await connection()
  if (!isContestTrial()) return null
  return (
    <div role="note" className="border-b border-amber-200 bg-amber-50 text-amber-950">
      <div className="mx-auto flex w-full max-w-6xl items-start gap-3 px-5 py-4 md:px-8">
        <Info className="mt-0.5 size-5 shrink-0" />
        <div>
          <p className="font-bold">{t.title}</p>
          <ul className="mt-1 list-disc space-y-0.5 pl-5 text-sm leading-relaxed">
            {t.notes.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
          <Link href={subsiteHref(`/challenge/${knsu2026.slug}/review`)} className="mt-2 inline-block text-sm font-semibold underline underline-offset-4">
            {t.review}
          </Link>
        </div>
      </div>
    </div>
  )
}
