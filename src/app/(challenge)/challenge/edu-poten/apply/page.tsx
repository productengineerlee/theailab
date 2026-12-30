import type { Metadata } from "next"
import Link from "next/link"
import { connection } from "next/server"
import { Suspense } from "react"
import { CalendarClock } from "lucide-react"
import { PotenApplyForm } from "@/components/site/poten/PotenApplyForm"
import { PotenPageShell } from "@/components/site/poten/PotenPageShell"
import { Button } from "@/components/ui/button"
import { eduPoten, eduPotenForm } from "@/content/site"
import { isPotenTrial, potenApplyPhase } from "@/lib/poten"
import { subsiteHref } from "@/lib/subsites"

const t = eduPotenForm.apply

export const metadata: Metadata = {
  title: `${t.title} · ${eduPoten.name}`,
  description: t.description,
  robots: { index: false },
}

/** 신청 기간인지는 접속한 시각으로 판단합니다. */
async function ApplyBody() {
  await connection()
  const phase = potenApplyPhase()
  if (phase === "open") return <PotenApplyForm trial={isPotenTrial()} />
  return (
    <div className="flex flex-col items-center rounded-2xl border bg-white px-6 py-14 text-center">
      <CalendarClock className="size-12 text-brand" />
      <h2 className="mt-5 text-xl font-bold md:text-2xl">{t[phase].title}</h2>
      <p className="mt-3 max-w-md leading-relaxed text-muted-foreground">{t[phase].body}</p>
      <Button asChild variant="outline" className="mt-8">
        <Link href={subsiteHref(`/challenge/${eduPoten.slug}`)}>{t.back}</Link>
      </Button>
    </div>
  )
}

export default function PotenApplyPage() {
  return (
    <PotenPageShell title={t.title} description={t.description} current="apply">
      <Suspense fallback={<div className="h-96 animate-pulse rounded-2xl border bg-white" />}>
        <ApplyBody />
      </Suspense>
    </PotenPageShell>
  )
}
