import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Building2,
  Check,
  ChevronRight,
  ClipboardList,
  GraduationCap,
  Landmark,
  Rocket,
  TrendingUp,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { CaseCard } from "@/components/site/CaseCard"
import { ConsultBand } from "@/components/site/ConsultBand"
import { PageHero } from "@/components/site/PageHero"
import { Section, SectionHeader } from "@/components/site/Section"
import { CourseRoadmap } from "@/components/site/CourseRoadmap"
import { ExpertPreview } from "@/components/site/ExpertPreview"
import { OrgMarquee } from "@/components/site/OrgMarquee"
import {
  aice,
  codingx,
  courseRoadmap,
  company,
  educationFormatNote,
  educationIntro,
  educationOutcome,
  educationOutputs,
  programs,
  sampleCurriculum,
} from "@/content/site"
import { getPublishedCases } from "@/lib/data"

export const metadata: Metadata = {
  title: "AI 교육",
  description: "기업·대학·공공기관을 위한 직무 맞춤 AI 에이전트 실습 교육. 수강생이 자기 업무 1건을 직접 에이전트로 만들어 봅니다.",
}

const groupIcon = { company: Building2, university: GraduationCap, public: Landmark } as const
/** educationOutputs 순서: 업무 설계 캔버스, 시범 구축한 에이전트, 절감 효과 추정 */
const outputIcons = [ClipboardList, Bot, TrendingUp] as const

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

      {/* 교육 방식 */}
      <Section>
        <SectionHeader eyebrow="교육 방식" title={educationIntro.principlesTitle} />
        <div className="grid gap-4 md:grid-cols-3">
          {educationIntro.principles.map((p, i) => (
            <div key={p.title} className="rounded-xl border p-7">
              <span className="text-sm font-bold text-brand">0{i + 1}</span>
              <h3 className="mt-2 text-xl font-bold">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* 교육 과정 로드맵: AICE → ML → 바이브코딩 → AI 에이전트 → AX */}
      <Section tone="muted" id="roadmap">
        <SectionHeader
          eyebrow="교육 과정 로드맵"
          title={courseRoadmap.title}
          description={courseRoadmap.description}
        />
        <CourseRoadmap />
      </Section>

      {/* 고객 유형별 프로그램 */}
      <Section id="programs">
        <SectionHeader eyebrow="프로그램" title="대상에 맞춘 교육 프로그램" />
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
                    <div key={p.name} className="flex flex-col rounded-xl border bg-white p-6">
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
      <Section tone="muted">
        <SectionHeader
          eyebrow="커리큘럼"
          title={sampleCurriculum.title}
          description={sampleCurriculum.note}
        />
        <div className="grid gap-6 lg:grid-cols-2">
          {sampleCurriculum.days.map((d) => (
            <div key={d.day} className="overflow-hidden rounded-xl border bg-white">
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

        {/* 교육 형태: 커리큘럼 아래 한 줄 안내 */}
        <p className="mt-6 flex gap-1 text-sm text-muted-foreground">
          <span aria-hidden>※</span>
          {educationFormatNote}
        </p>
      </Section>

      {/* AICE 분석형 AI 교육 + codingx.ai */}
      <Section id="aice">
        <SectionHeader eyebrow={aice.eyebrow} title={aice.title} description={aice.description} />
        <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
          <div className="space-y-4">
            <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-xl bg-border">
              {aice.stats.map((st) => (
                <div key={st.label} className="bg-white p-5">
                  <dt className="text-sm text-muted-foreground">{st.label}</dt>
                  <dd className="mt-1 text-3xl font-bold tracking-tight">
                    {st.value}
                    <span className="ml-0.5 text-lg font-semibold text-brand">{st.suffix}</span>
                  </dd>
                </div>
              ))}
            </dl>
            <div className="grid gap-4 sm:grid-cols-2">
              {aice.levels.map((l) => (
                <div key={l.name} className="rounded-xl border p-6">
                  <p className="text-lg font-bold">{l.name}</p>
                  <p className="mt-1 text-sm font-medium text-brand">{l.target}</p>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{l.body}</p>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-2 rounded-xl border p-4">
              <span className="mr-1 text-sm font-semibold">함께 운영하는 데이터 자격</span>
              {aice.otherCerts.map((c) => (
                <Badge key={c} variant="secondary">
                  {c}
                </Badge>
              ))}
            </div>
            <dl className="grid gap-px overflow-hidden rounded-xl bg-border sm:grid-cols-2">
              {aice.highlights.map((h) => (
                <div key={h.label} className="bg-white p-5">
                  <dt className="text-xs text-muted-foreground">{h.label}</dt>
                  <dd className="mt-1 font-semibold">{h.value}</dd>
                </div>
              ))}
            </dl>
            <div className="rounded-xl bg-brand-soft p-6">
              <p className="font-bold">AICE 교육이 AX로 이어지는 방식</p>
              <ol className="mt-4 space-y-3">
                {aice.bridge.map((b, i) => (
                  <li key={b} className="flex gap-3 text-sm">
                    <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-brand text-xs font-bold text-brand-foreground">
                      {i + 1}
                    </span>
                    {b}
                  </li>
                ))}
              </ol>
              <Button asChild variant="link" className="mt-3 px-0">
                <Link href="/ax">
                  AX 서비스 보기 <ArrowRight />
                </Link>
              </Button>
            </div>
          </div>

          {/* codingx.ai: 메뉴 대신 AICE 실습 플랫폼으로 본문에서 소개 */}
          <div className="flex flex-col rounded-2xl bg-ink p-7 text-white md:p-8">
            <div className="flex items-center gap-3">
              <Image
                src="/images/codingx-logo.webp"
                alt="codingx.ai"
                width={100}
                height={21}
                className="h-5 w-auto brightness-0 invert"
              />
            </div>
            <p className="mt-5 text-sm font-semibold text-indigo-200">{codingx.tagline}</p>
            <p className="mt-2 leading-relaxed text-white/75">{codingx.description}</p>
            <ul className="mt-6 space-y-2.5">
              {codingx.features.map((f) => (
                <li key={f} className="flex gap-2 text-sm">
                  <Check className="mt-0.5 size-4 shrink-0 text-indigo-200" />
                  {f}
                </li>
              ))}
            </ul>
            <div className="mt-auto flex flex-wrap gap-3 pt-8">
              <Button asChild className="bg-white text-primary hover:bg-white/90">
                <a href={company.codingxUrl} target="_blank" rel="noopener noreferrer">
                  codingx.ai 둘러보기 <ArrowUpRight />
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                className="border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white"
              >
                <a href={codingx.practice.url} target="_blank" rel="noopener noreferrer">
                  {codingx.practice.label} <ArrowUpRight />
                </a>
              </Button>
            </div>
          </div>
        </div>

        <div className="mt-14">
          <OrgMarquee />
        </div>
      </Section>

      {/* 교육 후 결과물 → AX 과제 선별 */}
      <Section tone="muted">
        <SectionHeader
          eyebrow="교육 후 결과물"
          title={educationOutcome.title}
          description={educationOutcome.description}
        />
        <ol className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
          {educationOutputs.map((o, i) => {
            const Icon = outputIcons[i]
            return (
              <li key={o.title} className="relative flex flex-col rounded-2xl border bg-white p-6">
                <div className="flex items-center justify-between">
                  <span className="flex size-10 items-center justify-center rounded-lg bg-brand-soft text-brand">
                    <Icon className="size-5" />
                  </span>
                  <span className="text-sm font-bold text-muted-foreground">0{i + 1}</span>
                </div>
                <h3 className="mt-5 font-bold">{o.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{o.body}</p>
                <ChevronRight
                  aria-hidden
                  className="absolute top-1/2 -right-3 z-10 hidden size-5 -translate-y-1/2 rounded-full bg-white text-brand lg:block"
                />
              </li>
            )
          })}
          <li className="flex flex-col rounded-2xl bg-brand p-6 text-brand-foreground">
            <span className="flex size-10 items-center justify-center rounded-lg bg-white/15">
              <Rocket className="size-5" />
            </span>
            <p className="mt-5 text-xs font-semibold text-white/70">{educationOutcome.next.label}</p>
            <h3 className="font-bold">{educationOutcome.next.title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-white/80">{educationOutcome.next.body}</p>
            <Link
              href={educationOutcome.next.href}
              className="mt-auto flex items-center gap-1 pt-4 text-sm font-semibold hover:underline"
            >
              {educationOutcome.next.cta} <ArrowRight className="size-4" />
            </Link>
          </li>
        </ol>
      </Section>

      {/* 강사진 (전문가 미리보기) */}
      <Section>
        <ExpertPreview
          area="education"
          eyebrow="강사진"
          title="현업 경험을 갖춘 강사진"
          description="AICE·머신러닝부터 AI 에이전트까지, 과정마다 해당 분야 전문가가 맡습니다."
        />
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
        inquiryType="education"
        title="우리 조직에 맞는 교육을 설계해 드립니다"
        description="대상, 인원, 일정과 다루고 싶은 업무를 알려 주세요."
      />
    </>
  )
}
