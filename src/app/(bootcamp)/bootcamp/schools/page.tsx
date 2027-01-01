import type { Metadata } from "next"
import { PageHero } from "@/components/site/PageHero"
import { Section } from "@/components/site/Section"
import { BootcampSchoolList } from "@/components/site/bootcamp/BootcampSchool"
import { bootcamp } from "@/content/site"

export const metadata: Metadata = {
  title: "학교별 제안 | AI 부트캠프",
  description: bootcamp.schools.description,
}

export default function BootcampSchoolsPage() {
  const { eyebrow, title, description } = bootcamp.schools
  return (
    <>
      <PageHero eyebrow={eyebrow} title={title} description={description} />
      <Section>
        <BootcampSchoolList />
      </Section>
    </>
  )
}
