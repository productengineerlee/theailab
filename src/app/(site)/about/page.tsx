import type { Metadata } from "next"
import { ArrowUpRight, Mail, MapPin, Phone, Printer } from "lucide-react"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { ConsultBand } from "@/components/site/ConsultBand"
import { DraftBadge } from "@/components/site/DraftBadge"
import { PageHero } from "@/components/site/PageHero"
import { Section, SectionHeader } from "@/components/site/Section"
import { about, company, history } from "@/content/site"

export const metadata: Metadata = {
  title: "회사소개",
  description: "AI 교육으로 시작해 조직의 AI 전환(AX)을 함께하는 더에이아이랩",
}

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="회사소개" title={about.headline} draft={about.draft} />

      {/* 미션 · 비전 */}
      <Section>
        <div className="grid gap-4 md:grid-cols-2">
          {[about.mission, about.vision].map((m) => (
            <div key={m.label} className="rounded-2xl border p-8 md:p-10">
              <p className="flex items-center gap-2 text-sm font-semibold text-brand">
                {m.label}
                <DraftBadge when={about.draft} />
              </p>
              <h2 className="mt-3 text-2xl leading-snug font-bold md:text-3xl">{m.title}</h2>
              <p className="mt-4 leading-relaxed text-muted-foreground">{m.body}</p>
            </div>
          ))}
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
              {i === about.story.length - 1 && (
                <span className="absolute top-6 right-6 rounded-full bg-brand px-2.5 py-0.5 text-xs font-semibold text-brand-foreground">
                  NOW
                </span>
              )}
            </li>
          ))}
        </ol>
      </Section>

      {/* 사업 구조 */}
      <Section>
        <SectionHeader eyebrow="사업 구조" title="세 가지 축이 하나로 이어집니다" />
        <div className="grid items-stretch gap-4 md:grid-cols-[1fr_auto_1fr_auto_1fr]">
          {about.pillars.map((p, i) => (
            <div key={p.title} className="contents">
              <div className="rounded-xl border-2 border-brand/20 p-7 text-center">
                <p className="text-xl font-bold">{p.title}</p>
                <p className="mt-2 text-sm text-muted-foreground">{p.body}</p>
                {"href" in p && (
                  <a
                    href={p.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-brand hover:underline"
                  >
                    {p.linkLabel} <ArrowUpRight className="size-3.5" />
                  </a>
                )}
              </div>
              {i < about.pillars.length - 1 && (
                <span aria-hidden className="hidden self-center text-2xl font-light text-brand md:block">
                  +
                </span>
              )}
            </div>
          ))}
        </div>
      </Section>

      {/* 연혁 */}
      <Section tone="muted">
        <SectionHeader eyebrow="연혁" title="그동안의 발자취" draft />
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

      {/* 오시는 길 */}
      <Section>
        <SectionHeader eyebrow="오시는 길" title="연락처" />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <li className="rounded-xl border p-6">
            <MapPin className="size-5 text-brand" />
            <p className="mt-3 text-sm text-muted-foreground">주소</p>
            <p className="mt-1 font-semibold">{company.address}</p>
            <DraftBadge className="mt-2" label="주소 확인 필요" />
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
