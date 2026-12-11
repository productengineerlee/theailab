import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { BootcampCta, BootcampFacts, BootcampLms, BootcampOperations } from "@/components/site/BootcampBlocks"
import { BootcampTrackDetail, BootcampTrackMatrix } from "@/components/site/BootcampTracks"
import { PageHero } from "@/components/site/PageHero"
import { Section, SectionHeader } from "@/components/site/Section"
import { Button } from "@/components/ui/button"
import { bootcamp, bootcampAdvanced as ba } from "@/content/site"

export const metadata: Metadata = {
  title: "첨단산업 부트캠프 · 첨단인재형 제안",
  description: ba.description,
}

export default function BootcampAdvancedPage() {
  return (
    <>
      <PageHero eyebrow={ba.eyebrow} title={ba.title} description={ba.description}>
        <Button asChild size="lg" className="bg-white text-primary hover:bg-white/90">
          <Link href={bootcamp.consult.href}>
            {bootcamp.consult.label} <ArrowRight />
          </Link>
        </Button>
      </PageHero>

      <BootcampFacts facts={ba.facts} />

      <Section>
        <SectionHeader eyebrow="PROGRAM" title={ba.structureTitle} description={ba.structureDescription} />
        <BootcampTrackMatrix tracks={ba.tracks} />
        <p className="mt-4 text-sm text-muted-foreground">※ {ba.capstoneNote}</p>
      </Section>

      <Section tone="muted">
        <SectionHeader eyebrow="CURRICULUM" title={ba.detailTitle} description={ba.detailDescription} />
        <BootcampTrackDetail tracks={ba.tracks} />
      </Section>

      <BootcampOperations />
      <BootcampLms />
      <BootcampCta />
    </>
  )
}
