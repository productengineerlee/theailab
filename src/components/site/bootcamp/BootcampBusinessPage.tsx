import Link from "next/link"
import { ArrowRight, Handshake } from "lucide-react"
import { BootcampCta, BootcampFacts, BootcampLms } from "@/components/site/BootcampBlocks"
import { BootcampBizCompare, BootcampTypeCards, bootcampConsultHref } from "@/components/site/bootcamp/BootcampBiz"
import { PageHero } from "@/components/site/PageHero"
import { Section, SectionHeader } from "@/components/site/Section"
import { Button } from "@/components/ui/button"
import { bootcamp, getBootcampBusiness, type BootcampBizKey } from "@/content/site"

/** 사업 첫 화면 (/bootcamp/hightech, /bootcamp/youth) */
export function BootcampBusinessPage({ bizKey }: { bizKey: BootcampBizKey }) {
  const biz = getBootcampBusiness(bizKey)
  return (
    <>
      <PageHero eyebrow={biz.hero.eyebrow} title={biz.hero.title} description={biz.hero.description}>
        <Button asChild size="lg" className="bg-white text-primary hover:bg-white/90">
          <Link href="#types">
            유형별 제안서 보기 <ArrowRight />
          </Link>
        </Button>
        <Button asChild size="lg" variant="outline" className="border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white">
          <Link href={bootcampConsultHref(bizKey)}>{bootcamp.consult.label}</Link>
        </Button>
      </PageHero>

      <BootcampFacts facts={biz.conditions.map((c) => ({ label: c.label, value: c.short }))} />

      <Section id="types">
        <SectionHeader eyebrow="TYPES" title={`${biz.short} 부트캠프 유형`} description="학생의 전공과 진로에 맞는 유형을 고르세요." />
        <BootcampTypeCards bizKey={bizKey} />
      </Section>

      <Section tone="muted">
        <SectionHeader eyebrow="PARTNERS" title="참여기업 공통 요건" />
        <ul className="grid gap-3 md:grid-cols-2">
          {biz.companyCommon.map((c) => (
            <li key={c} className="flex items-start gap-3 rounded-2xl border bg-white p-5">
              <Handshake className="mt-0.5 size-5 shrink-0 text-brand" />
              <span className="text-base leading-relaxed">{c}</span>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-muted-foreground">※ 유형별 참여기업 직무 범위는 각 제안서의 &lsquo;이 사업의 운영 조건&rsquo;에 있습니다.</p>
      </Section>

      <Section>
        <SectionHeader eyebrow="COMPARE" title={bootcamp.compareTitle} description={bootcamp.compareNote} />
        <BootcampBizCompare />
      </Section>

      <BootcampLms />
      <BootcampCta />
    </>
  )
}
