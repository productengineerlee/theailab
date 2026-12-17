import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft, Mail, Phone } from "lucide-react"
import { PageHero } from "@/components/site/PageHero"
import { PartnerForm } from "@/components/site/PartnerForm"
import { Section } from "@/components/site/Section"
import { subsiteHref } from "@/lib/subsites"
import { bootcampCompanies, bootcampPartner as bp, company } from "@/content/site"

export const metadata: Metadata = {
  title: "부트캠프 기업·기관 참여 신청",
  description: bp.hero.description,
}

export default function BootcampCompanyApplyPage() {
  return (
    <>
      <PageHero eyebrow={bp.hero.eyebrow} title={bp.hero.title} description={bp.hero.description} />
      <Section>
        <div className="grid gap-10 lg:grid-cols-[1fr_20rem]">
          <PartnerForm />
          <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
            <Link
              href={subsiteHref("/bootcamp/companies")}
              className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
            >
              <ArrowLeft className="size-4" /> {bootcampCompanies.backToList}
            </Link>
            <div className="rounded-2xl bg-muted/60 p-6">
              <p className="font-bold">이렇게 참여하실 수 있습니다</p>
              <ul className="mt-5 space-y-4">
                {bp.ways.map((w) => (
                  <li key={w.value}>
                    <p className="font-semibold">{w.title}</p>
                    <p className="text-sm text-muted-foreground">{w.body}</p>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border p-6">
              <p className="font-bold">직접 연락하기</p>
              <ul className="mt-4 space-y-3 text-sm">
                <li>
                  <a href={`tel:${company.tel}`} className="flex items-center gap-2 hover:text-brand">
                    <Phone className="size-4 text-brand" /> {company.tel}
                  </a>
                </li>
                <li>
                  <a href={`mailto:${company.email}`} className="flex items-center gap-2 hover:text-brand">
                    <Mail className="size-4 text-brand" /> {company.email}
                  </a>
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </Section>
    </>
  )
}
