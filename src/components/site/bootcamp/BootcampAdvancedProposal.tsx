import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { BootcampCta, BootcampFacts, BootcampLms, BootcampOperations } from "@/components/site/BootcampBlocks"
import { BootcampTrackDetail, BootcampTrackMatrix } from "@/components/site/BootcampTracks"
import { BootcampBizConditions, BootcampYouthExtras, bootcampConsultHref } from "@/components/site/bootcamp/BootcampBiz"
import { PageHero } from "@/components/site/PageHero"
import { Section, SectionHeader } from "@/components/site/Section"
import { Button } from "@/components/ui/button"
import { bootcamp, bootcampAdvanced as ba, getBootcampBusiness, type BootcampBizKey } from "@/content/site"


interface BootcampAdvancedProposalProps {
  bizKey: BootcampBizKey
}

/** 첨단인재형 제안서 본문. 커리큘럼은 같고, 사업별 운영 조건·추가 과정만 달라집니다. */
export function BootcampAdvancedProposal({ bizKey }: BootcampAdvancedProposalProps) {
  const biz = getBootcampBusiness(bizKey)
  const type = biz.types.find((t) => t.slug === "advanced")!
  return (
    <>
      <PageHero eyebrow={`${biz.name} · ${type.name}`} title={ba.title} description={ba.description}>
        <Button asChild size="lg" className="bg-white text-primary hover:bg-white/90">
          <Link href={bootcampConsultHref(bizKey, "advanced")}>
            {bootcamp.consult.label} <ArrowRight />
          </Link>
        </Button>
      </PageHero>

      <BootcampFacts facts={ba.facts} />
      <BootcampBizConditions bizKey={bizKey} slug="advanced" />

      <Section>
        <SectionHeader eyebrow="PROGRAM" title={ba.structureTitle} description={ba.structureDescription} />
        <BootcampTrackMatrix tracks={ba.tracks} />
        <p className="mt-4 text-sm text-muted-foreground">※ {ba.capstoneNote}</p>
      </Section>

      <Section tone="muted">
        <SectionHeader eyebrow="CURRICULUM" title={ba.detailTitle} description={ba.detailDescription} />
        <BootcampTrackDetail tracks={ba.tracks} />
      </Section>

      {bizKey === "youth" && <BootcampYouthExtras />}
      <BootcampOperations />
      <BootcampLms />
      <BootcampCta />
    </>
  )
}
