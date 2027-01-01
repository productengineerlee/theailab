import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, Check, Handshake } from "lucide-react"
import { BootcampCta, BootcampLms, BootcampUniversities } from "@/components/site/BootcampBlocks"
import { BootcampBizCompare, BootcampBusinessChooser } from "@/components/site/bootcamp/BootcampBiz"
import { BootcampSchoolList } from "@/components/site/bootcamp/BootcampSchool"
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
          <Link href="#schools">
            학교별 제안 보기 <ArrowRight />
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

      <Section tone="muted" id="schools">
        <SectionHeader title={bootcamp.schools.title} description={bootcamp.schools.description} />
        <BootcampSchoolList />
      </Section>

      <Section id="compare">
        <SectionHeader eyebrow="COMPARE" title={bootcamp.compareTitle} description={bootcamp.compareNote} />
        <BootcampBizCompare />

        <div className="mt-10 rounded-2xl border bg-white p-6 md:p-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
            <div>
              <p className="text-sm font-semibold text-brand">PARTNERS</p>
              <h3 className="mt-1 text-xl font-bold">{bootcamp.companyCommon.title}</h3>
              <p className="mt-2 max-w-2xl text-base leading-relaxed text-muted-foreground">
                {bootcamp.companyCommon.description}
              </p>
            </div>
            <Button asChild variant="outline" className="w-fit shrink-0">
              <Link href={bootcamp.partnerBand.href}>
                {bootcamp.companyCommon.cta} <ArrowRight />
              </Link>
            </Button>
          </div>
          <ul className="mt-6 grid gap-3 md:grid-cols-2">
            {bootcamp.companyCommon.items.map((c) => (
              <li key={c} className="flex items-start gap-3 rounded-xl bg-muted/50 p-4">
                <Handshake className="mt-0.5 size-5 shrink-0 text-brand" />
                <span className="text-base leading-relaxed">{c}</span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section tone="muted">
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
