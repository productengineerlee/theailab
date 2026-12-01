import type { Metadata } from "next"
import { ConsultBand } from "@/components/site/ConsultBand"
import { PageHero } from "@/components/site/PageHero"
import { ReferenceBrowser } from "@/components/site/ReferenceBrowser"
import { Section } from "@/components/site/Section"
import { StatsRow } from "@/components/site/StatsRow"
import { getPublishedCases, getStats } from "@/lib/data"

export const metadata: Metadata = {
  title: "레퍼런스",
  description: "더에이아이랩이 기업·대학·공공기관과 함께한 AI 교육과 AX 프로젝트",
}

export default async function ReferencesPage() {
  const [cases, stats] = await Promise.all([getPublishedCases(), getStats()])

  return (
    <>
      <PageHero
        eyebrow="레퍼런스"
        title="함께한 조직과 만든 변화"
        description="교육으로 시작해 구성원이 직접 만든 결과물, 그리고 실제 업무 구축까지의 기록입니다."
      />
      <Section className="pb-8 md:pb-10">
        <StatsRow stats={stats} />
      </Section>
      <Section className="pt-0 md:pt-0">
        <ReferenceBrowser cases={cases} />
      </Section>
      <ConsultBand />
    </>
  )
}
