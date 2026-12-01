import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, ArrowUpRight, Building2, Check, GraduationCap, Landmark, UserRound } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { CaseCard } from "@/components/site/CaseCard"
import { ConsultBand } from "@/components/site/ConsultBand"
import { DraftBadge } from "@/components/site/DraftBadge"
import { PageHero } from "@/components/site/PageHero"
import { Section, SectionHeader } from "@/components/site/Section"
import {
  codingx,
  company,
  educationFormats,
  educationIntro,
  educationOutputs,
  instructors,
  programs,
  sampleCurriculum,
} from "@/content/site"
import { getPublishedCases } from "@/lib/data"

export const metadata: Metadata = {
  title: "AI 교육",
  description: "기업·대학·공공기관을 위한 직무 맞춤 AI 에이전트 실습 교육. 수강생이 자기 업무 1건을 직접 에이전트로 만들어 봅니다.",
}

const groupIcon = { company: Building2, university: GraduationCap, public: Landmark } as const

export default async function EducationPage() {
  const cases = (await getPublishedCases()).filter((c) => c.caseType !== "ax_build").slice(0, 3)

  return (
    <>
      <PageHero eyebrow="AI 교육" title={educationIntro.title} description={educationIntro.description}>
        <Button asChild size="lg" className="bg-white text-primary hover:bg-white/90">
          <Link href="/contact?type=education">
            교육 상담 <ArrowRight />
          </Link>
        </Button>
      </PageHero>

      {/* 교육 철학 */}
      <Section>
        <div className="grid gap-4 md:grid-cols-3">
          {educationIntro.principles.map((p, i) => (
            <div key={p.title} className="rounded-xl border p-7">
              <span className="text-sm font-bold text-brand">0{i + 1}</span>
              <h2 className="mt-2 text-xl font-bold">{p.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* 고객 유형별 프로그램 */}
      <Section tone="muted">
        <SectionHeader eyebrow="프로그램" title="대상에 맞춘 교육 프로그램" draft={programs.draft} />
        <div className="space-y-12">
          {programs.groups.map((g) => {
            const Icon = groupIcon[g.key as keyof typeof groupIcon]
            return (
              <div key={g.key} id={g.key} className="scroll-mt-24">
                <h3 className="mb-4 flex items-center gap-2 text-xl font-bold">
                  <Icon className="size-6 text-brand" /> {g.label}
                </h3>
                <div className="grid gap-4 md:grid-cols-2">
                  {g.items.map((p) => (
                    <div key={p.name} className="flex flex-col rounded-xl bg-white p-6 shadow-sm">
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge variant="outline">{p.target}</Badge>
                        <Badge className="border-0 bg-brand-soft text-brand">{p.format}</Badge>
                      </div>
                      <h4 className="mt-4 text-lg font-bold">{p.name}</h4>
                      <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                        {p.points.map((pt) => (
                          <li key={pt} className="flex gap-2 text-sm">
                            <Check className="mt-0.5 size-4 shrink-0 text-brand" />
                            {pt}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </Section>

      {/* 대표 커리큘럼 */}
      <Section>
        <SectionHeader
          eyebrow="커리큘럼"
          title={sampleCurriculum.title}
          description={sampleCurriculum.note}
          draft={sampleCurriculum.draft}
        />
        <div className="grid gap-6 lg:grid-cols-2">
          {sampleCurriculum.days.map((d) => (
            <div key={d.day} className="overflow-hidden rounded-xl border">
              <p className="bg-primary px-6 py-3 font-bold text-primary-foreground">{d.day}</p>
              <ul className="divide-y">
                {d.modules.map((m) => (
                  <li key={m.name} className="flex gap-4 px-6 py-4">
                    <div className="flex-1">
                      <p className="font-semibold">{m.name}</p>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{m.body}</p>
                    </div>
                    <Badge variant="secondary" className="h-fit shrink-0">
                      {m.type}
                    </Badge>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      {/* 교육 형태 + 결과물 */}
      <Section tone="muted">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeader eyebrow="교육 형태" title="현장에 맞춰 운영합니다" className="mb-8 md:mb-8" />
            <div className="space-y-3">
              {educationFormats.map((f) => (
                <div key={f.title} className="rounded-xl bg-white p-5 shadow-sm">
                  <p className="font-bold">{f.title}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{f.body}</p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <SectionHeader eyebrow="교육 후 결과물" title="교육이 AX의 첫 단계가 됩니다" className="mb-8 md:mb-8" />
            <div className="space-y-3">
              {educationOutputs.map((o) => (
                <div key={o.title} className="rounded-xl border-l-4 border-brand bg-white p-5 shadow-sm">
                  <p className="font-bold">{o.title}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{o.body}</p>
                </div>
              ))}
            </div>
            <Button asChild variant="link" className="mt-4 px-0">
              <Link href="/ax#workflow">
                교육 이후 AX 진행 방식 보기 <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
      </Section>

      {/* 강사진 */}
      <Section>
        <SectionHeader eyebrow="강사진" title="현업 경험을 갖춘 강사진" draft={instructors.draft} />
        <div className="grid gap-4 md:grid-cols-3">
          {instructors.items.map((t) => (
            <div key={t.name} className="rounded-xl border p-6">
              <span className="flex size-14 items-center justify-center rounded-full bg-muted">
                <UserRound className="size-7 text-muted-foreground" />
              </span>
              <p className="mt-4 text-lg font-bold">{t.name}</p>
              <p className="text-sm font-medium text-brand">{t.role}</p>
              <ul className="mt-4 space-y-1.5 text-sm text-muted-foreground">
                {t.career.map((c) => (
                  <li key={c}>· {c}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      {/* codingx.ai */}
      <Section className="pt-0 md:pt-0">
        <div className="flex flex-col gap-6 rounded-2xl bg-ink p-8 text-white md:flex-row md:items-center md:justify-between md:p-12">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3">
              <Image
                src="/images/codingx-logo.webp"
                alt="codingx.ai"
                width={100}
                height={21}
                className="h-5 w-auto brightness-0 invert"
              />
              <DraftBadge when={codingx.draft} />
            </div>
            <h2 className="mt-4 text-2xl font-bold md:text-3xl">{codingx.title}</h2>
            <p className="mt-3 text-white/70">{codingx.description}</p>
          </div>
          <Button asChild size="lg" className="w-fit bg-white text-primary hover:bg-white/90">
            <a href={company.codingxUrl} target="_blank" rel="noopener noreferrer">
              codingx.ai 바로가기 <ArrowUpRight />
            </a>
          </Button>
        </div>
      </Section>

      {/* 교육 레퍼런스 */}
      {cases.length > 0 && (
        <Section tone="muted">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <SectionHeader eyebrow="레퍼런스" title="최근 교육 실적" className="mb-0 md:mb-0" />
            <Button asChild variant="outline" className="w-fit">
              <Link href="/references">
                전체 보기 <ArrowRight />
              </Link>
            </Button>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {cases.map((c) => (
              <CaseCard key={c.id} item={c} />
            ))}
          </div>
        </Section>
      )}

      <ConsultBand
        title="우리 조직에 맞는 교육을 설계해 드립니다"
        description="대상, 인원, 일정과 다루고 싶은 업무를 알려 주세요."
      />
    </>
  )
}
