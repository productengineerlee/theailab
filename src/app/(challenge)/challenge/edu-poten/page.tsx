import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, BookOpen, CalendarDays, Check, Download, FileText, ShieldCheck, Trophy, Users } from "lucide-react"
import { ContestTabs } from "@/components/site/challenge/ContestTabs"
import { OtherContests } from "@/components/site/challenge/OtherContests"
import { PageHero } from "@/components/site/PageHero"
import { PotenNotice } from "@/components/site/poten/PotenNotice"
import { PotenWinners } from "@/components/site/poten/PotenWinners"
import { Section, SectionHeader } from "@/components/site/Section"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import { challengeHub, company, eduPoten as c, eduPotenForm } from "@/content/site"
import { formatSize } from "@/lib/contest"
import { getPotenCasebookSize, getPotenWinners } from "@/lib/data"
import { subsiteHref } from "@/lib/subsites"
import { cn } from "@/lib/utils"

// 학교와 확정하기 전이라 검색에서 뺍니다. 확정되면 사이트맵에 넣고 robots와 준비 중 안내(notice)를 지웁니다.
export const metadata: Metadata = {
  title: c.name,
  description: c.hero.description,
  robots: { index: false },
}

/** 트랙별 색: 카드 배경, 트랙 번호, 아이콘 */
const trackColor = {
  learning: { card: "border-emerald-200 bg-emerald-50", tag: "bg-emerald-700", icon: "text-emerald-700", line: "border-emerald-200" },
  creative: { card: "border-brand/20 bg-brand-soft", tag: "bg-brand", icon: "text-brand", line: "border-brand/20" },
  vision: { card: "border-amber-200 bg-amber-50", tag: "bg-amber-700", icon: "text-amber-700", line: "border-amber-200" },
}

export default async function EduPotenPage() {
  const [winners, casebookSize] = await Promise.all([getPotenWinners(), getPotenCasebookSize()])
  const casebookHref = subsiteHref(`/challenge/${c.slug}/casebook`)
  const tabs = [...(winners.length > 0 ? [challengeHub.winnersTab] : []), challengeHub.overviewTab, ...challengeHub.contestNav]
  return (
    <>
      <PageHero
        emblem={
          <span className="shrink-0 rounded-full bg-white p-0.5">
            <Image src={c.emblem} alt="" width={20} height={20} unoptimized preload className="size-5" />
          </span>
        }
        eyebrow={c.hero.eyebrow}
        title={c.hero.title}
        description={c.hero.description}
      >
        <Button asChild size="lg" className="bg-white text-primary hover:bg-white/90">
          <Link href={subsiteHref(`/challenge/${c.slug}/apply`)}>
            {c.hero.apply} <ArrowRight />
          </Link>
        </Button>
      </PageHero>
      <ContestTabs label={eduPotenForm.nav.label} items={tabs} />
      <PotenNotice />

      {/* 수상작 (발표한 뒤에만) */}
      {winners.length > 0 && (
        <Section tone="muted" id="winners">
          <SectionHeader eyebrow="WINNERS" title={c.winnersTitle} description={c.winnersDescription} />
          {casebookSize !== null && (
            <div className="mb-10 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <a href={casebookHref} target="_blank">
                  <BookOpen /> {c.casebook.view}
                </a>
              </Button>
              <Button asChild size="lg" variant="outline">
                <a href={`${casebookHref}?download`}>
                  <Download /> {c.casebook.download} (PDF, {formatSize(casebookSize)})
                </a>
              </Button>
            </div>
          )}
          <PotenWinners winners={winners} />
        </Section>
      )}

      <Section id="overview">
        <SectionHeader eyebrow="OVERVIEW" title={c.overviewTitle} description={c.purpose} />
        <dl className="grid gap-px overflow-hidden rounded-2xl border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {c.overview.map((o) => (
            <div key={o.label} className="bg-white p-6">
              <dt className="text-sm font-semibold text-brand">{o.label}</dt>
              <dd className="mt-1.5 leading-relaxed font-medium">{o.value}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section tone="muted" id="tracks">
        <SectionHeader eyebrow="TRACKS" title={c.tracksTitle} description={c.tracksDescription} />
        {/* 넓은 화면에서는 카드의 위아래 두 부분을 줄(subgrid)로 맞춰, 제출물 구분선의 높이를 같게 합니다. */}
        <div className="grid gap-4 lg:grid-cols-3">
          {c.tracks.map((t) => (
            <article key={t.key} className={cn("rounded-2xl border p-6 lg:row-span-2 lg:grid lg:grid-rows-subgrid lg:gap-0", trackColor[t.key].card)}>
              <div>
                <span className={cn("rounded-full px-3 py-1 text-sm font-bold text-white", trackColor[t.key].tag)}>{t.tag}</span>
                <h3 className="mt-4 text-xl font-bold">{t.name}</h3>
                <p className="text-sm text-foreground/70">{t.nameEn}</p>
                <p className="mt-3 flex items-center gap-2 font-semibold">
                  <Users className={cn("size-4", trackColor[t.key].icon)} /> {t.join}
                </p>
                <p className="mt-3 leading-relaxed">{t.summary}</p>
                <p className="mt-5 text-sm font-semibold text-foreground/70">{c.topicsLabel}</p>
                <ul className="mt-2 space-y-2">
                  {t.topics.map((x) => (
                    <li key={x} className="flex items-start gap-2.5">
                      <Check className={cn("mt-1 size-4 shrink-0", trackColor[t.key].icon)} />
                      <span className="leading-relaxed">{x}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className={cn("mt-5 border-t pt-5", trackColor[t.key].line)}>
                <p className="text-sm font-semibold text-foreground/70">{c.submitLabel}</p>
                <ul className="mt-2 space-y-2">
                  {t.submissions.map((x) => (
                    <li key={x} className="flex items-start gap-2.5">
                      <FileText className={cn("mt-1 size-4 shrink-0", trackColor[t.key].icon)} />
                      <span className="leading-relaxed">{x}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section id="support">
        <SectionHeader eyebrow="SUPPORT" title={c.supportTitle} />
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {c.support.map((s) => (
            <li key={s.step} className="rounded-2xl border bg-white p-6">
              <p className="text-sm font-semibold text-brand">{s.step}</p>
              <h3 className="mt-1.5 text-lg font-bold">{s.title}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">{s.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="muted" id="schedule">
        <SectionHeader eyebrow="SCHEDULE" title={c.scheduleTitle} />
        <ol className="space-y-3 md:space-y-0 md:divide-y md:rounded-2xl md:border md:bg-white">
          {c.schedule.map((s) => (
            <li key={s.label} className="grid gap-1 rounded-xl border bg-white p-5 md:grid-cols-[10rem_15rem_1fr] md:items-center md:gap-6 md:rounded-none md:border-0 md:bg-transparent md:px-8">
              <p className="font-bold">{s.label}</p>
              <p className="flex items-center gap-1.5 text-sm font-semibold text-brand md:text-base">
                <CalendarDays className="size-4 shrink-0" /> {s.date}
              </p>
              <p className="text-muted-foreground">{s.body}</p>
            </li>
          ))}
        </ol>
        <p className="mt-4 text-sm text-muted-foreground">※ {c.scheduleNote}</p>
      </Section>

      <Section id="criteria">
        <SectionHeader eyebrow="CRITERIA" title={c.criteriaTitle} description={c.criteriaDescription} />
        <div className="grid gap-4 lg:grid-cols-3">
          {c.tracks.map((t) => (
            <div key={t.key} className={cn("rounded-2xl border p-6", trackColor[t.key].card)}>
              <span className={cn("rounded-full px-3 py-1 text-sm font-bold text-white", trackColor[t.key].tag)}>{t.tag}</span>
              <h3 className="mt-4 text-lg font-bold">{t.name}</h3>
              <dl className="mt-3">
                {c.criteria[t.key].map((x) => (
                  <div key={x.label} className={cn("border-t py-3 first:border-t-0 last:pb-0", trackColor[t.key].line)}>
                    <dt className="font-semibold">{x.label}</dt>
                    <dd className="mt-0.5 text-sm leading-relaxed text-foreground/70">{x.desc}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="muted" id="awards">
        <SectionHeader eyebrow="AWARDS" title={c.awardsTitle} />
        <div className="grid gap-4 lg:grid-cols-3">
          {c.tracks.map((t) => {
            const a = c.awards[t.key]
            return (
              <div key={t.key} className={cn("overflow-hidden rounded-2xl border", trackColor[t.key].card)}>
                <div className="px-5 pt-6 pb-3">
                  <span className={cn("rounded-full px-3 py-1 text-sm font-bold text-white", trackColor[t.key].tag)}>{t.tag}</span>
                  <h3 className="mt-4 text-lg font-bold">{t.name}</h3>
                </div>
                <table className="w-full text-left">
                  <thead className={cn("border-y bg-white/60 text-sm text-foreground/70", trackColor[t.key].line)}>
                    <tr>
                      {c.awardsHead.map((h, i) => (
                        <th key={h} className={cn("px-5 py-2.5 font-medium", i === 2 && "text-right")}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {a.rows.map((r, i) => (
                      <tr key={r.grade} className={cn("border-b", trackColor[t.key].line)}>
                        <td className="px-5 py-3 font-semibold whitespace-nowrap">
                          <Trophy className={cn("mr-2 inline size-4 align-[-2px]", i === 0 ? "text-amber-500" : "text-muted-foreground")} />
                          {r.grade}
                        </td>
                        <td className="px-5 py-3 whitespace-nowrap">{r.count}{a.unit}</td>
                        <td className="px-5 py-3 text-right font-semibold whitespace-nowrap">{r.prize}만 원</td>
                      </tr>
                    ))}
                    <tr className={cn("border-b bg-white/60 font-bold", trackColor[t.key].line)}>
                      <td className="px-5 py-3">{c.awardsTotal}</td>
                      <td className="px-5 py-3 whitespace-nowrap">{a.rows.reduce((n, r) => n + r.count, 0)}{a.unit}</td>
                      <td className="px-5 py-3 text-right whitespace-nowrap">{a.rows.reduce((n, r) => n + r.count * r.prize, 0)}만 원</td>
                    </tr>
                  </tbody>
                </table>
                <p className="flex justify-between px-5 py-3.5 text-sm">
                  <span className="text-foreground/70">{c.mileageLabel}</span>
                  <span className="font-semibold">{a.mileage}</span>
                </p>
              </div>
            )
          })}
        </div>
        <ul className="mt-6 space-y-1.5 text-sm text-muted-foreground">
          {c.awardsNote.map((n) => (
            <li key={n}>※ {n}</li>
          ))}
        </ul>
      </Section>

      <Section id="rules">
        <SectionHeader eyebrow="RULES" title={c.rulesTitle} />
        <ul className="grid gap-4 md:grid-cols-2">
          {c.rules.map((r) => (
            <li key={r.title} className="rounded-2xl border p-6">
              <ShieldCheck className="size-6 text-brand" />
              <p className="mt-3 text-lg font-bold">{r.title}</p>
              <p className="mt-2 leading-relaxed text-muted-foreground">{r.body}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="muted" id="faq">
        <SectionHeader eyebrow="FAQ" title={c.faqTitle} />
        <Accordion type="single" collapsible className="rounded-2xl border bg-white px-6">
          {c.faqs.map((f) => (
            <AccordionItem key={f.q} value={f.q}>
              <AccordionTrigger className="text-base font-semibold">{f.q}</AccordionTrigger>
              <AccordionContent className="text-base leading-relaxed text-muted-foreground">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
        <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
          {c.contactOwner} · {c.contactOperator} ({company.tel}, {company.email})
        </p>
      </Section>
      <OtherContests />
    </>
  )
}
