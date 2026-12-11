import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, Check } from "lucide-react"
import { BootcampCta, BootcampLms, BootcampUniversities } from "@/components/site/BootcampBlocks"
import { BootcampBizCompare, BootcampBusinessChooser } from "@/components/site/bootcamp/BootcampBiz"
import { PageHero } from "@/components/site/PageHero"
import { Section, SectionHeader } from "@/components/site/Section"
import { Button } from "@/components/ui/button"
import { bootcamp } from "@/content/site"

export const metadata: Metadata = {
  title: "대학 AI 부트캠프",
  description: bootcamp.hero.description,
}

export default function BootcampHomePage() {
  return (
    <>
      <PageHero eyebrow={bootcamp.hero.eyebrow} title={bootcamp.hero.title} description={bootcamp.hero.description}>
        <Button asChild size="lg" className="bg-white text-primary hover:bg-white/90">
          <Link href="#programs">
            사업별 제안서 보기 <ArrowRight />
          </Link>
        </Button>
        <Button asChild size="lg" variant="outline" className="border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white">
          <Link href={bootcamp.partnerBand.href}>기업·기관 참여</Link>
        </Button>
      </PageHero>

      <Section id="programs">
        <SectionHeader title={bootcamp.programsTitle} description={bootcamp.programsDescription} />
        <BootcampBusinessChooser />
      </Section>

      <Section tone="muted">
        <SectionHeader eyebrow="COMPARE" title={bootcamp.compareTitle} description={bootcamp.compareNote} />
        <BootcampBizCompare />
      </Section>

      <Section>
        <SectionHeader title={bootcamp.whyTitle} />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {bootcamp.why.map((w) => (
            <li key={w.title} className="rounded-2xl border bg-muted/30 p-6">
              <Check className="size-5 text-brand" />
              <p className="mt-3 text-lg font-bold">{w.title}</p>
              <p className="mt-2 text-base leading-relaxed text-muted-foreground">{w.body}</p>
            </li>
          ))}
        </ul>
      </Section>

      <BootcampLms />

      <Section>
        <BootcampUniversities />
      </Section>

      <BootcampCta />
    </>
  )
}
