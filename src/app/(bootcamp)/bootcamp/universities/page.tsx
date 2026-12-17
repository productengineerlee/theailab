import type { Metadata } from "next"
import { Suspense } from "react"
import { School } from "lucide-react"
import { PageHero } from "@/components/site/PageHero"
import { Section, SectionHeader } from "@/components/site/Section"
import { CohortCard } from "@/components/site/bootcamp/BootcampCohortParts"
import { bootcamp, bootcampUniversities as bu } from "@/content/site"
import { getPublishedBootcampCohorts } from "@/lib/data"

export const metadata: Metadata = {
  title: "참여대학 | AI 부트캠프",
  description: bu.hero.description,
}

export default function BootcampUniversitiesPage() {
  return (
    <>
      <PageHero eyebrow={bu.hero.eyebrow} title={bu.hero.title} description={bu.hero.description} />
      <Section>
        <SectionHeader title={bu.namesTitle} />
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {bootcamp.universities.names.map((n) => (
            <li key={n} className="flex items-center gap-3 rounded-xl border bg-white px-4 py-4 font-semibold">
              <School className="size-5 shrink-0 text-brand" aria-hidden />
              <span className="min-w-0 break-keep">{n}</span>
            </li>
          ))}
        </ul>
      </Section>
      <Section tone="muted">
        <SectionHeader title={bu.casesTitle} description={bu.casesDescription} />
        <Suspense fallback={<div className="min-h-64" />}>
          <CohortGrid />
        </Suspense>
      </Section>
    </>
  )
}

async function CohortGrid() {
  const items = await getPublishedBootcampCohorts()
  if (items.length === 0) {
    return <p className="rounded-2xl border border-dashed bg-white p-10 text-center text-muted-foreground">{bu.casesEmpty}</p>
  }
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((c) => (
        <li key={c.id}>
          <CohortCard item={c} />
        </li>
      ))}
    </ul>
  )
}
