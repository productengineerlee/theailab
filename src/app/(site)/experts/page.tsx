import type { Metadata } from "next"
import { ConsultBand } from "@/components/site/ConsultBand"
import { ExpertBrowser } from "@/components/site/ExpertBrowser"
import { PageHero } from "@/components/site/PageHero"
import { Section } from "@/components/site/Section"
import { getPublishedExperts } from "@/lib/data"

export const metadata: Metadata = {
  title: "전문가",
  description: "AI 교육과 AX를 함께 맡는 더에이아이랩의 강사·컨설턴트를 소개합니다.",
}

export default async function ExpertsPage() {
  const experts = await getPublishedExperts()

  return (
    <>
      <PageHero
        eyebrow="전문가"
        title="가르치는 사람이, 바꾸는 일까지 함께합니다"
        description="AICE·머신러닝부터 AI 에이전트, 업무 시스템 구축까지. 교육과 AX를 함께 맡는 더에이아이랩의 강사·컨설턴트입니다."
      />
      <Section>
        {experts.length > 0 ? (
          <ExpertBrowser experts={experts} showFilter />
        ) : (
          <p className="rounded-xl border py-16 text-center text-muted-foreground">전문가 소개를 준비하고 있습니다.</p>
        )}
      </Section>
      <ConsultBand title="우리 조직에 맞는 강사진을 추천해 드립니다" />
    </>
  )
}
