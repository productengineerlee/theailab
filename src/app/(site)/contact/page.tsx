import type { Metadata } from "next"
import { Suspense } from "react"
import { Mail, Phone } from "lucide-react"
import { InquiryForm } from "@/components/site/InquiryForm"
import { PageHero } from "@/components/site/PageHero"
import { Section } from "@/components/site/Section"
import { company, contactSteps } from "@/content/site"

export const metadata: Metadata = {
  title: "상담 요청",
  description: "AI 교육과 AX 상담을 요청하세요. 담당자가 1영업일 안에 연락드립니다.",
}

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="상담 요청"
        title="무엇을 바꾸고 싶은지 알려 주세요"
        description="담당자가 1영업일 안에 연락드립니다. 상담은 무료이며 계약 의무가 없습니다."
      />
      <Section>
        <div className="grid gap-10 lg:grid-cols-[1fr_20rem]">
          <Suspense fallback={<div className="h-[52rem] animate-pulse rounded-2xl border bg-muted/40" />}>
            <InquiryForm />
          </Suspense>

          <aside className="space-y-6">
            <div className="rounded-2xl bg-muted/60 p-6">
              <p className="font-bold">진행 절차</p>
              <ol className="mt-5 space-y-5">
                {contactSteps.map((s, i) => (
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
