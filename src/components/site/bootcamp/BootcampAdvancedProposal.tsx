import { BootcampCta, BootcampLms, BootcampOperations } from "@/components/site/BootcampBlocks"
import { BootcampTrackDetail, BootcampTrackMatrix } from "@/components/site/BootcampTracks"
import { BootcampBizConditions, BootcampBizTop, BootcampTypeIntro, BootcampYouthExtras } from "@/components/site/bootcamp/BootcampBiz"
import { Section, SectionHeader } from "@/components/site/Section"
import { bootcampAdvanced as ba, type BootcampBizKey } from "@/content/site"


interface BootcampAdvancedProposalProps {
  bizKey: BootcampBizKey
}

/** 첨단인재형 제안서 본문. 커리큘럼은 같고, 사업별 운영 조건·추가 과정만 달라집니다. */
export function BootcampAdvancedProposal({ bizKey }: BootcampAdvancedProposalProps) {
  return (
    <>
      <BootcampBizTop bizKey={bizKey} slug="advanced" />

      <BootcampTypeIntro bizKey={bizKey} slug="advanced" title={ba.title} description={ba.description} facts={ba.facts} />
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
