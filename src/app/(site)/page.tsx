import Link from "next/link"
import { ArrowDown, ArrowRight, Building2, Check, GraduationCap, Landmark } from "lucide-react"
import { Button } from "@/components/ui/button"
import { CaseCard } from "@/components/site/CaseCard"
import { ConsultBand } from "@/components/site/ConsultBand"
import { Section, SectionHeader } from "@/components/site/Section"
import { ShowcaseCard } from "@/components/site/ShowcaseCard"
import { StatsRow } from "@/components/site/StatsRow"
import { WorkflowStrip } from "@/components/site/WorkflowStrip"
import { AiFoundation } from "@/components/site/AiFoundation"
import { aiFoundation, approach, hero, pilotPartner, problems, segments, workflow } from "@/content/site"
import { getPublishedCases, getPublishedShowcases, getStats } from "@/lib/data"

const segmentIcon = {
  company: Building2,
  university: GraduationCap,
  public: Landmark,
} as const

export default async function HomePage() {
  const [stats, cases, showcases] = await Promise.all([
    getStats(),
    getPublishedCases(),
    getPublishedShowcases(),
  ])

  return (
    <>
      {/* 1. 히어로 */}
      <section className="relative overflow-hidden bg-ink text-white">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_70%_at_80%_10%,oklch(0.55_0.21_272/0.55),transparent_70%),radial-gradient(40%_60%_at_0%_100%,oklch(0.45_0.15_250/0.35),transparent_70%)]"
        />
        <div className="relative mx-auto w-full max-w-6xl px-5 pt-36 pb-16 md:px-8 md:pt-44 md:pb-20">
          <p className="mb-5 flex items-center gap-2 text-sm font-semibold tracking-wide text-indigo-200">
            {hero.eyebrow}
          </p>
          <h1 className="max-w-4xl text-[1.75rem] leading-[1.25] font-bold tracking-tight sm:text-4xl md:text-6xl md:leading-[1.15]">
            {hero.title[0]}
            <br />
            <span className="text-indigo-200">{hero.title[1]}</span>
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/75 md:text-lg">{hero.description}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button asChild size="lg" className="bg-white text-primary hover:bg-white/90">
              <Link href="/contact?type=ax">
                AX 상담 받기 <ArrowRight />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white"
            >
              <Link href="/education">교육 프로그램 보기</Link>
            </Button>
          </div>

          {/* 2. 실적 숫자 */}
          <div className="mt-16 md:mt-20">
            <StatsRow stats={stats} invert />
          </div>
        </div>
      </section>

      {/* 4. 문제 제기 */}
      <Section>
        <SectionHeader eyebrow="왜 AX인가" title={problems.title} />
        <div className="grid gap-4 md:grid-cols-3">
          {problems.items.map((p, i) => (
            <div key={p.title} className="flex flex-col overflow-hidden rounded-xl border bg-white">
              {/* 문제 */}
              <div className="flex-1 p-6">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-muted-foreground">0{i + 1}</span>
                  <span className="rounded-full bg-muted px-2 py-0.5 text-[11px] font-semibold text-muted-foreground">
                    {problems.problemLabel}
                  </span>
                </div>
                <h3 className="mt-3 text-lg font-bold">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.body}</p>
              </div>
              {/* 해결 */}
              <div className="relative border-t border-brand/15 bg-brand-soft px-6 pt-7 pb-6">
                <span
                  aria-hidden
                  className="absolute -top-3.5 left-6 flex size-7 items-center justify-center rounded-full bg-brand text-brand-foreground ring-4 ring-white"
                >
                  <ArrowDown className="size-4" />
                </span>
                <p className="text-sm leading-relaxed font-semibold">{p.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* 5. 우리의 방식 */}
      <Section tone="muted">
        <SectionHeader eyebrow="우리의 방식" title={approach.title} description={approach.description} />
        <div className="grid gap-4 md:grid-cols-3">
          {approach.steps.map((s, i) => (
            <div key={s.title} className="relative rounded-xl bg-white p-7 shadow-sm">
              <span className="flex size-10 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                {i + 1}
              </span>
              <h3 className="mt-5 text-xl font-bold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* 5-1. AI 역량 기반: 분석형(AICE) + 생성형 → AX */}
      <Section>
        <SectionHeader
          eyebrow="교육 역량"
          title={aiFoundation.title}
          description={aiFoundation.description}
        />
        <AiFoundation />
      </Section>

      {/* 6. 워크플로우 요약 */}
      <Section tone="ink">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeader
            eyebrow="AX 진행 방식"
            title="상담부터 성과 측정까지, 6단계"
            description="모든 단계는 따로 진행할 수 있습니다. 교육 결과를 보고 다음 단계를 결정하세요."
            invert
            className="mb-0 md:mb-0"
          />
          <Button
            asChild
            variant="outline"
            className="w-fit border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white"
          >
            <Link href="/ax#workflow">
              자세히 보기 <ArrowRight />
            </Link>
          </Button>
        </div>
        <div className="mt-10">
          <WorkflowStrip steps={workflow.steps} />
        </div>
      </Section>

      {/* 7. 고객 유형별 진입 */}
      <Section>
        <SectionHeader eyebrow="누구와 함께하나요" title="기업, 대학, 공공기관의 실제 업무에서 시작합니다" />
        <div className="grid gap-4 md:grid-cols-3">
          {segments.map((s) => {
            const Icon = segmentIcon[s.key]
            return (
              <Link
                key={s.key}
                href={`/education#${s.key}`}
                className="group flex flex-col rounded-xl border bg-white p-7 transition hover:border-brand/40 hover:shadow-md"
              >
                <Icon className="size-8 text-brand" />
                <h3 className="mt-5 text-xl font-bold">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.description}</p>
                <ul className="mt-5 space-y-2 border-t pt-5">
                  {s.examples.map((e) => (
                    <li key={e} className="flex gap-2 text-sm">
                      <Check className="mt-0.5 size-4 shrink-0 text-brand" />
                      {e}
                    </li>
                  ))}
                </ul>
                <span className="mt-6 flex items-center gap-1 text-sm font-semibold text-brand">
                  프로그램 보기 <ArrowRight className="size-4 transition group-hover:translate-x-0.5" />
                </span>
              </Link>
            )
          })}
        </div>
      </Section>

      {/* 8. 결과물 미리보기 */}
      {showcases.length > 0 && (
        <Section tone="muted">
          <SectionHeader
            eyebrow="교육 결과물"
            title="교육이 끝나면, 각자 만든 에이전트가 남습니다"
            description="수강생이 자기 업무에 맞춰 직접 설계하고 시범 구축한 에이전트 예시입니다."
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {showcases.slice(0, 4).map((s) => (
              <ShowcaseCard key={s.id} item={s} />
            ))}
          </div>
        </Section>
      )}

      {/* 9. 최근 레퍼런스 */}
      {cases.length > 0 && (
        <Section>
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <SectionHeader eyebrow="레퍼런스" title="최근 함께한 프로젝트" className="mb-0 md:mb-0" />
            <Button asChild variant="outline" className="w-fit">
              <Link href="/references">
                전체 보기 <ArrowRight />
              </Link>
            </Button>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {cases.slice(0, 3).map((c) => (
              <CaseCard key={c.id} item={c} />
            ))}
          </div>
        </Section>
      )}

      {/* 10. AX 파일럿 파트너 모집 */}
      <Section className="pt-0 md:pt-0">
        <div className="grid gap-8 rounded-2xl border-2 border-brand/20 bg-brand-soft p-8 md:grid-cols-[1.3fr_1fr] md:items-center md:p-12">
          <div>
            <p className="mb-3 flex items-center gap-2 text-sm font-semibold text-brand">
              PILOT PARTNER
            </p>
            <h2 className="text-2xl font-bold md:text-3xl">{pilotPartner.title}</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">{pilotPartner.description}</p>
          </div>
          <div>
            <ul className="space-y-3">
              {pilotPartner.benefits.map((b) => (
                <li key={b} className="flex gap-2 font-medium">
                  <Check className="mt-0.5 size-5 shrink-0 text-brand" />
                  {b}
                </li>
              ))}
            </ul>
            <Button asChild size="lg" className="mt-6">
              <Link href="/contact?type=ax&pilot=1">
                파일럿 파트너 신청 <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
      </Section>

      <ConsultBand />
    </>
  )
}
