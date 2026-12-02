import type { Metadata } from "next"
import { CareersInfo } from "@/components/site/CareersInfo"
import { JobList } from "@/components/site/JobList"
import { PageHero } from "@/components/site/PageHero"
import { Section, SectionHeader } from "@/components/site/Section"
import { careers } from "@/content/site"
import { getPublishedJobs } from "@/lib/data"

export const metadata: Metadata = {
  title: "채용",
  description: careers.description,
}

export default async function CareersPage() {
  const jobs = await getPublishedJobs()

  return (
    <>
      <PageHero eyebrow={careers.eyebrow} title={careers.title} description={careers.description} />

      <Section>
        <SectionHeader eyebrow="채용 공고" title="모집 중인 포지션" />
        {jobs.length > 0 ? (
          <JobList jobs={jobs} />
        ) : (
          <p className="rounded-xl border px-6 py-16 text-center text-muted-foreground">{careers.empty}</p>
        )}
      </Section>

      <Section tone="muted">
        <SectionHeader eyebrow="지원 안내" title="이렇게 함께합니다" />
        <CareersInfo />
      </Section>
    </>
  )
}
