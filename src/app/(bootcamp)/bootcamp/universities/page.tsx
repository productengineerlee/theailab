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
          {bootcamp.universities.names.map((n) => {
            const logo = bootcamp.universities.logos[n]
            return (
              <li
                key={n}
                className="flex min-h-24 flex-wrap items-center justify-center gap-x-3 gap-y-2 rounded-xl border bg-white px-4 py-5"
              >
                {logo ? (
                  <>
                    {/* 로고에 학교 이름이 들어 있어 이름은 대체 텍스트로만 둡니다. */}
                    {/* eslint-disable-next-line @next/next/no-img-element -- 크기가 제각각인 로고(svg 포함)를 높이만 맞춰 보여 줍니다 */}
                    <img src={logo.src} alt={n} className="h-9 w-auto max-w-full object-contain md:h-10" />
                    {logo.campus && (
                      <span className="shrink-0 rounded-full bg-primary/5 px-2.5 py-1 text-xs font-semibold text-primary">
                        {logo.campus}
                      </span>
                    )}
                  </>
                ) : (
                  <span className="flex items-center gap-2 font-semibold">
                    <School className="size-5 shrink-0 text-brand" aria-hidden />
                    <span className="break-keep">{n}</span>
                  </span>
                )}
              </li>
            )
          })}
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
