import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, ArrowUpRight, Mail, MapPin, Phone, Printer } from "lucide-react"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { AxJourney } from "@/components/site/AxJourney"
import { ConsultBand } from "@/components/site/ConsultBand"
import { PageHero } from "@/components/site/PageHero"
import { JobList } from "@/components/site/JobList"
import { PressCard } from "@/components/site/PressCard"
import { Section, SectionHeader } from "@/components/site/Section"
import { SentenceLines } from "@/components/site/SentenceLines"
import { about, approach, careers, company, history, press } from "@/content/site"
import { getPublishedJobs, getPublishedPress } from "@/lib/data"

export const metadata: Metadata = {
  title: "회사소개",
  description: "AI 교육으로 시작해 조직의 AI 전환(AX)을 함께하는 더에이아이랩",
}

export default async function AboutPage() {
  const [pressItems, jobs] = await Promise.all([getPublishedPress(), getPublishedJobs()])
  const latestPress = pressItems.slice(0, 3)
  const openJobs = jobs.filter((j) => j.isOpen)

  return (
    <>
      <PageHero eyebrow="회사소개" title={about.headline} description={about.description} />

      {/* 비전(다른 섹션처럼 왼쪽 위 제목) → 미션(왼쪽) + 세 단계 흐름(오른쪽) */}
      <Section>
        <SectionHeader
          eyebrow={`${about.vision.label} · ${about.vision.slogan}`}
          title={about.vision.title}
          description={about.vision.body}
        />
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="border-t pt-8">
            <p className="text-sm font-semibold text-brand">{about.mission.label}</p>
            <h3 className="mt-3 text-2xl leading-snug font-bold md:text-3xl">
              <SentenceLines>{about.mission.title}</SentenceLines>
            </h3>
            <p className="mt-4 leading-relaxed text-pretty text-muted-foreground">{about.mission.body}</p>
          </div>
          <AxJourney label={about.missionStepsLabel} steps={approach.steps} />
        </div>
      </Section>

      {/* 걸어온 길 */}
      <Section tone="muted">
        <SectionHeader eyebrow="우리가 걸어온 길" title="교육 회사에서, 교육으로 AX를 하는 회사로" />
        <ol className="grid gap-4 md:grid-cols-3">
          {about.story.map((s, i) => (
            <li key={s.period} className="relative rounded-xl bg-white p-7 shadow-sm">
              <span className="text-sm font-bold text-brand">{s.period}</span>
              <h3 className="mt-2 text-lg font-bold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
              {"href" in s && (
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-brand hover:underline"
                >
                  {s.linkLabel} <ArrowUpRight className="size-3.5" />
                </a>
              )}
              {i === about.story.length - 1 && (
                <span className="absolute top-6 right-6 rounded-full bg-brand px-2.5 py-0.5 text-xs font-semibold text-brand-foreground">
                  NOW
                </span>
              )}
            </li>
          ))}
        </ol>
        <Link
          href="/experts"
          className="mt-8 inline-flex items-center gap-1 font-semibold text-brand hover:underline"
        >
          함께하는 사람들 보기 <ArrowRight className="size-4" />
        </Link>
      </Section>

      {/* 연혁 */}
      <Section>
        <SectionHeader eyebrow="연혁" title="그동안의 발자취" />
        <Accordion type="multiple" defaultValue={[history[0].year]} className="rounded-xl bg-white px-6">
          {history.map((h) => (
            <AccordionItem key={h.year} value={h.year}>
              <AccordionTrigger className="text-lg font-bold">{h.year}</AccordionTrigger>
              <AccordionContent>
                <ul className="space-y-2">
                  {h.items.map((it) => (
                    <li key={it} className="flex gap-3 text-base">
                      <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-brand" />
                      {it}
                    </li>
                  ))}
                </ul>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Section>

      {/* 언론 보도: 최신 3건 */}
      {latestPress.length > 0 && (
        <Section tone="muted">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeader eyebrow={press.eyebrow} title={press.aboutTitle} className="mb-0 md:mb-0" />
            <MoreLink href="/news">전체 보기</MoreLink>
          </div>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {latestPress.map((p) => (
              <li key={p.id}>
                <PressCard item={p} />
              </li>
            ))}
          </ul>
        </Section>
      )}

      {/* 채용: 모집 중인 공고가 있을 때만 */}
      {openJobs.length > 0 && (
        <Section>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeader
              eyebrow={careers.eyebrow}
              title={careers.aboutTitle}
              description={careers.aboutDescription}
              className="mb-0 md:mb-0"
            />
            <MoreLink href="/careers">채용 안내 보기</MoreLink>
          </div>
          <div className="mt-10">
            <JobList jobs={openJobs} />
          </div>
        </Section>
      )}

      {/* 오시는 길 */}
      <Section tone="muted">
        <SectionHeader eyebrow="오시는 길" title="연락처" />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <li className="rounded-xl border p-6">
            <MapPin className="size-5 text-brand" />
            <p className="mt-3 text-sm text-muted-foreground">주소</p>
            <p className="mt-1 font-semibold">{company.address}</p>
          </li>
          <li className="rounded-xl border p-6">
            <Phone className="size-5 text-brand" />
            <p className="mt-3 text-sm text-muted-foreground">전화</p>
            <a href={`tel:${company.tel}`} className="mt-1 block font-semibold">
              {company.tel}
            </a>
          </li>
          <li className="rounded-xl border p-6">
            <Printer className="size-5 text-brand" />
            <p className="mt-3 text-sm text-muted-foreground">팩스</p>
            <p className="mt-1 font-semibold">{company.fax}</p>
          </li>
          <li className="rounded-xl border p-6">
            <Mail className="size-5 text-brand" />
            <p className="mt-3 text-sm text-muted-foreground">이메일</p>
            <a href={`mailto:${company.email}`} className="mt-1 block font-semibold">
              {company.email}
            </a>
          </li>
        </ul>
      </Section>

      <ConsultBand />
    </>
  )
}

function MoreLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="inline-flex items-center gap-1 font-semibold text-brand hover:underline">
      {children} <ArrowRight className="size-4" />
    </Link>
  )
}
