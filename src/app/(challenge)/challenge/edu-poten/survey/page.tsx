import type { Metadata } from "next"
import { Suspense } from "react"
import { PotenEventSurvey } from "@/components/site/poten/PotenEventSurvey"
import { PotenPageShell } from "@/components/site/poten/PotenPageShell"
import { eduPoten, eduPotenForm } from "@/content/site"
import { potenEventSurveyPhase } from "@/lib/poten"

const t = eduPotenForm.survey

export const metadata: Metadata = {
  title: `${t.eventTitle} · ${eduPoten.name}`,
  robots: { index: false, follow: false },
}

type Props = PageProps<"/challenge/edu-poten/survey">

async function SurveyBody({ searchParams }: Pick<Props, "searchParams">) {
  const { code } = await searchParams
  return <PotenEventSurvey phase={potenEventSurveyPhase()} code={typeof code === "string" ? code.slice(0, 20) : ""} />
}

/** 에듀-포텐 데이 참석자용 조사. 행사장에서 주소(참여 코드 포함)를 안내하며, 메뉴에는 넣지 않습니다. */
export default function PotenEventSurveyPage({ searchParams }: Props) {
  return (
    <PotenPageShell title={t.eventTitle} description={t.eventDescription}>
      <Suspense fallback={<div className="h-72 animate-pulse rounded-2xl border bg-white" />}>
        <SurveyBody searchParams={searchParams} />
      </Suspense>
    </PotenPageShell>
  )
}
