import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, Check, KeyRound, Lock, ScrollText, ShieldCheck, UserCheck } from "lucide-react"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import { ConsultBand } from "@/components/site/ConsultBand"
import { ExpertPreview } from "@/components/site/ExpertPreview"
import { PageHero } from "@/components/site/PageHero"
import { ScenarioTabs } from "@/components/site/ScenarioTabs"
import { Section, SectionHeader } from "@/components/site/Section"
import { WorkflowExplorer } from "@/components/site/WorkflowExplorer"
import {
  axIntro,
  differentiators,
  faqs,
  problems,
  products,
  safetyPrinciples,
  scenarios,
  workflow,
} from "@/content/site"
import { cn } from "@/lib/utils"

export const metadata: Metadata = {
  title: "AX 서비스",
  description: "직무 맞춤 AI 에이전트 교육에서 시작해 과제 선별, 파일럿 구축, 확산·내재화까지 6단계로 진행하는 AX 서비스",
}

const safetyIcons = [Lock, UserCheck, KeyRound, ScrollText]

export default function AxPage() {
  return (
    <>
      <PageHero eyebrow="AX 서비스" title={axIntro.title} description={axIntro.description}>
        <Button asChild size="lg" className="bg-white text-primary hover:bg-white/90">
          <Link href="/contact?type=ax">
            무료 상담 신청 <ArrowRight />
          </Link>
        </Button>
        <Button
          asChild
          size="lg"
          variant="outline"
          className="border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white"
        >
          <Link href="#workflow">진행 방식 보기</Link>
        </Button>
      </PageHero>

      {/* AX란? 비교표 */}
      <Section>
        <SectionHeader eyebrow="AX란" title="도구 도입과 AX는 무엇이 다를까요?" />
        <div className="overflow-hidden rounded-xl border">
          <table className="w-full text-left text-sm md:text-base">
            <thead>
              <tr className="bg-muted/70">
                <th className="w-24 p-4 font-semibold md:w-40" />
                <th className="p-4 font-semibold text-muted-foreground">AI 도구 도입</th>
                <th className="bg-brand-soft p-4 font-semibold text-brand">AX</th>
              </tr>
            </thead>
            <tbody>
              {axIntro.compare.map((row) => (
                <tr key={row.label} className="border-t">
                  <th className="p-4 font-semibold">{row.label}</th>
                  <td className="p-4 text-muted-foreground">{row.tool}</td>
                  <td className="bg-brand-soft/50 p-4 font-medium">{row.ax}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      {/* 왜 실패하는가 */}
      <Section tone="muted">
        <SectionHeader eyebrow="왜 실패하는가" title={problems.title} />
        <div className="grid gap-4 md:grid-cols-3">
          {problems.items.map((p, i) => (
            <div key={p.title} className="flex flex-col rounded-xl bg-white p-6 shadow-sm">
              <span className="text-sm font-bold text-muted-foreground">원인 0{i + 1}</span>
              <h3 className="mt-2 text-lg font-bold">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.body}</p>
              <div className="mt-5 rounded-lg bg-brand-soft p-4">
                <p className="text-xs font-semibold text-brand">더에이아이랩의 해결</p>
                <p className="mt-1 text-sm font-medium">{p.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* 차별점 */}
      <Section>
        <SectionHeader
          eyebrow="차별점"
          title="교육 회사가 하는 AX는 다릅니다"
          description="진단 보고서로 끝나는 컨설팅이 아니라, 구성원이 직접 바꾸고 조직에 남는 AX를 만듭니다."
        />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {differentiators.map((d, i) => (
            <div key={d.title} className="rounded-xl border p-7">
              <span className="text-4xl font-bold text-brand/25">{i + 1}</span>
              <h3 className="mt-3 text-lg font-bold">{d.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{d.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* AX 담당 전문가 */}
      <Section className="pt-0 md:pt-0">
        <ExpertPreview
          area="ax"
          eyebrow="함께하는 사람들"
          title="교육한 사람이 구축까지 함께합니다"
          description="과제를 함께 찾은 강사와 구축 엔지니어가 한 팀으로 움직입니다."
        />
      </Section>

      {/* 6단계 워크플로우 */}
      <Section id="workflow" tone="muted">
        <SectionHeader
          eyebrow="진행 방식"
          title="상담부터 성과 측정까지, 6단계로 진행합니다"
          description="단계를 눌러 하는 일과 결과물을 확인하세요. 각 단계가 끝날 때마다 성과를 확인하고 다음 단계 진행 여부를 함께 결정합니다."
          draft={workflow.draft}
        />
        <WorkflowExplorer steps={workflow.steps} />
        <div className="mt-8 flex flex-col gap-3 rounded-xl border border-dashed border-brand/40 bg-white p-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-bold">단계별로 따로 계약할 수 있습니다</p>
            <p className="mt-1 text-sm text-muted-foreground">
              교육만 먼저 진행하고, 결과를 본 뒤 파일럿 구축을 결정해도 됩니다.
            </p>
          </div>
          <Button asChild variant="outline" className="w-fit">
            <Link href="/education">교육부터 시작하기</Link>
          </Button>
        </div>
      </Section>

      {/* 부서별 시나리오 */}
      <Section>
        <SectionHeader
          eyebrow="적용 시나리오"
          title="부서별로 이렇게 달라집니다"
          description={scenarios.note}
          draft={scenarios.draft}
        />
        <ScenarioTabs groups={scenarios.groups} />
      </Section>

      {/* 서비스 상품 */}
      <Section tone="muted">
        <SectionHeader eyebrow="서비스 구성" title="필요한 단계부터 시작하세요" draft={products.draft} />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {products.items.map((p) => (
            <div
              key={p.name}
              className={cn(
                "flex flex-col rounded-xl bg-white p-6 shadow-sm",
                "highlight" in p && p.highlight && "ring-2 ring-brand",
              )}
            >
              {"highlight" in p && p.highlight && (
                <span className="mb-3 w-fit rounded-full bg-brand px-2.5 py-0.5 text-xs font-semibold text-brand-foreground">
                  추천
                </span>
              )}
              <h3 className="text-lg font-bold">{p.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{p.target}</p>
              <p className="mt-4 text-xl font-bold">{p.price}</p>
              <p className="text-xs text-muted-foreground">기간 {p.duration}</p>
              <ul className="mt-5 space-y-2 border-t pt-5">
                {p.scope.map((s) => (
                  <li key={s} className="flex gap-2 text-sm">
                    <Check className="mt-0.5 size-4 shrink-0 text-brand" />
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      {/* 보안·안전 원칙 */}
      <Section>
        <SectionHeader
          eyebrow="안전한 AX"
          title={
            <span className="flex items-center gap-3">
              <ShieldCheck className="size-8 text-brand md:size-10" /> 보안과 책임을 먼저 설계합니다
            </span>
          }
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {safetyPrinciples.map((s, i) => {
            const Icon = safetyIcons[i]
            return (
              <div key={s.title} className="rounded-xl border p-6">
                <Icon className="size-6 text-brand" />
                <h3 className="mt-4 font-bold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
              </div>
            )
          })}
        </div>
      </Section>

      {/* FAQ */}
      <Section tone="muted">
        <div className="grid gap-10 md:grid-cols-[1fr_2fr]">
          <SectionHeader eyebrow="FAQ" title="자주 묻는 질문" draft={faqs.draft} />
          <Accordion type="single" collapsible className="rounded-xl bg-white px-6">
            {faqs.items.map((f, i) => (
              <AccordionItem key={f.q} value={`faq-${i}`}>
                <AccordionTrigger className="text-base font-semibold">{f.q}</AccordionTrigger>
                <AccordionContent className="leading-relaxed text-muted-foreground">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </Section>

      <ConsultBand
        inquiryType="ax"
        title="무료 상담으로 AX를 시작하세요"
        description="담당자가 1영업일 안에 연락드립니다. 상담은 무료이며 계약 의무가 없습니다."
      />
    </>
  )
}
