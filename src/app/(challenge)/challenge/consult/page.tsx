import type { Metadata } from "next"
import { Suspense } from "react"
import { Mail, Phone } from "lucide-react"
import { ChallengeInquiryForm } from "@/components/site/challenge/ChallengeInquiryForm"
import { PageHero } from "@/components/site/PageHero"
import { Section } from "@/components/site/Section"
import { challengeConsult as cc, company } from "@/content/site"

export const metadata: Metadata = {
  title: "대회 운영 상담",
  description: cc.hero.description,
}

export default function ChallengeConsultPage() {
  return (
    <>
      <PageHero eyebrow={cc.hero.eyebrow} title={cc.hero.title} description={cc.hero.description} />
      <Section>
        <div className="grid gap-10 lg:grid-cols-[1fr_20rem]">
          <Suspense fallback={<div className="h-[48rem] animate-pulse rounded-2xl border bg-muted/40" />}>
            <ChallengeInquiryForm />
          </Suspense>

          <aside className="space-y-6">
            <div className="rounded-2xl bg-muted/60 p-6">
              <p className="font-bold">{cc.stepsTitle}</p>
              <ol className="mt-5 space-y-5">
                {cc.steps.map((s, i) => (
                  <li key={s.title} className="flex gap-3">
                    <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                      {i + 1}
                    </span>
                    <div>
                      <p className="font-semibold">{s.title}</p>
                      <p className="text-sm text-muted-foreground">{s.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <div className="rounded-2xl border p-6">
              <p className="font-bold">{cc.direct}</p>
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
