import Link from "next/link"
import { ArrowDown, ArrowRight, Building2, Check, GraduationCap, Landmark } from "lucide-react"
import { Button } from "@/components/ui/button"
import { CaseCard } from "@/components/site/CaseCard"
import { ConsultBand } from "@/components/site/ConsultBand"
import { Section, SectionHeader } from "@/components/site/Section"
import { ShowcaseCard } from "@/components/site/ShowcaseCard"
import { ProblemCards } from "@/components/site/ProblemCards"
import { WorkflowStrip } from "@/components/site/WorkflowStrip"
import { AiFoundation } from "@/components/site/AiFoundation"
import { HeroJourney } from "@/components/site/HeroJourney"
import { BuildCapability } from "@/components/site/BuildCapability"
import { AxCasesBlock } from "@/components/site/AxCasesBlock"
import { aiFoundation, approach, axCases, buildCapability, hero, homeFlow, problems, segments, workflow } from "@/content/site"
import { getPublishedCases, getPublishedShowcases } from "@/lib/data"

const segmentIcon = {
  company: Building2,
  university: GraduationCap,
  public: Landmark,
} as const

export default async function HomePage() {
  const [cases, showcases] = await Promise.all([getPublishedCases(), getPublishedShowcases()])
  // 'AX 구축' 사례는 '03 일이 바뀐다'에, 나머지(교육·교육형 AX)는 아래 레퍼런스에 보여 줍니다.
  const axBuildCases = cases.filter((c) => c.caseType === "ax_build")
  const otherCases = cases.filter((c) => c.caseType !== "ax_build")

  return (
    <>
      {/* 1. 히어로 */}
      <section className="relative overflow-hidden bg-ink text-white">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_70%_at_80%_10%,oklch(0.55_0.21_272/0.55),transparent_70%),radial-gradient(40%_60%_at_0%_100%,oklch(0.45_0.15_250/0.35),transparent_70%)]"
        />
        {/* 옅은 격자무늬: 위·오른쪽에서 진하고 아래로 사라집니다 */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgb(255_255_255/0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255/0.05)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(70%_80%_at_75%_20%,black,transparent_75%)]"
        />
        <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-5 pt-32 pb-16 md:px-8 md:pt-36 md:pb-20 lg:grid-cols-[minmax(0,1fr)_23rem] xl:grid-cols-[minmax(0,1fr)_25rem] xl:gap-16">
          <div>
            <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-sm font-semibold text-indigo-200">
              <span aria-hidden className="size-1.5 rounded-full bg-indigo-300" />
              {hero.eyebrow}
            </p>
            <h1 className="text-[1.75rem] leading-[1.25] font-bold tracking-tight text-balance sm:text-4xl md:text-5xl md:leading-[1.15] xl:text-[3.25rem]">
              {hero.title[0]}
              <br />
              <span className="bg-gradient-to-r from-indigo-200 to-indigo-400 bg-clip-text text-transparent">
                {hero.title[1]}
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/75 md:text-lg">{hero.description}</p>
            {/* 상담 버튼은 상단 메뉴바에 늘 있으므로, 처음 온 사람은 본문을 읽도록 안내만 합니다 */}
            <a
              href="#approach"
              className="group mt-9 inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-sm font-semibold text-white/90 transition hover:border-white/40 hover:bg-white/5 hover:text-white md:text-base"
            >
              {hero.scrollLabel}
              <ArrowDown className="size-4 text-indigo-200 transition group-hover:translate-y-0.5" aria-hidden />
            </a>
          </div>
          {/* 좁은 화면에서는 배너가 너무 길어지고 바로 아래 '우리의 방식'과 겹치므로 PC에서만 보입니다 */}
          <HeroJourney
            label={hero.journey.label}
            steps={approach.steps}
            stages={hero.journey.stages}
            className="hidden lg:block"
          />
        </div>
      </section>

      {/* 4. 문제 제기 */}
      <Section>
        <SectionHeader eyebrow="왜 AX인가" title={problems.title} />
        <ProblemCards />
      </Section>

      {/* 5. 우리의 방식 */}
      <Section id="approach" tone="muted">
        <SectionHeader eyebrow="우리의 방식" title={approach.title} description={approach.description} />
        <div className="grid gap-4 md:grid-cols-3">
          {approach.steps.map((s, i) => (
            <div key={s.title} className="relative rounded-xl bg-white p-7 shadow-sm">
              <span className="flex size-10 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                {i + 1}
              </span>
              <h3 className="mt-5 text-xl font-bold">{s.title}</h3>
              <p className="mt-2 text-base leading-relaxed text-muted-foreground">{s.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* 01 배운다: 교육 역량 — 분석형(AICE) + 생성형 → AX */}
      <Section>
        <SectionHeader
          eyebrow={homeFlow.learnEyebrow}
          title={aiFoundation.title}
          description={aiFoundation.description}
        />
        <AiFoundation />
      </Section>

      {/* 02 만들어 본다: 구축 역량 + 수강생이 만든 교육 결과물 */}
      <Section tone="muted">
        <SectionHeader
          eyebrow={homeFlow.buildEyebrow}
          title={buildCapability.title}
          description={buildCapability.description}
        />
        <BuildCapability />
        {showcases.length > 0 && (
          <div className="mt-16 md:mt-20">
            <h3 className="text-xl font-bold md:text-2xl">{buildCapability.showcaseTitle}</h3>
            <p className="mt-2 text-muted-foreground">{buildCapability.showcaseDescription}</p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {showcases.slice(0, 4).map((s) => (
                <ShowcaseCard key={s.id} item={s} />
              ))}
            </div>
          </div>
        )}
      </Section>

      {/* 03 일이 바뀐다: AX 사례 (없으면 예상 시나리오 + 파일럿 파트너 안내) */}
      <Section>
        <SectionHeader
          eyebrow={homeFlow.changeEyebrow}
          title={axCases.title}
          description={axBuildCases.length > 0 ? axCases.description : axCases.scenarioDescription}
        />
        <AxCasesBlock cases={axBuildCases} />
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
                <p className="mt-2 text-base text-muted-foreground">{s.description}</p>
                <ul className="mt-5 space-y-2 border-t pt-5">
                  {s.examples.map((e) => (
                    <li key={e} className="flex gap-2 text-base">
                      <Check className="mt-1 size-4 shrink-0 text-brand" />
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

      {/* 9. 최근 레퍼런스 */}
      {otherCases.length > 0 && (
        <Section tone="muted">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <SectionHeader eyebrow="레퍼런스" title="최근 함께한 프로젝트" className="mb-0 md:mb-0" />
            <Button asChild variant="outline" className="w-fit">
              <Link href="/references">
                전체 보기 <ArrowRight />
              </Link>
            </Button>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {otherCases.slice(0, 3).map((c) => (
              <CaseCard key={c.id} item={c} />
            ))}
          </div>
        </Section>
      )}

      <ConsultBand />
    </>
  )
}
