import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, CalendarDays, Check, ClipboardList, Download, FileText, Info, MessageSquareText, ShieldCheck, Trophy, Video } from "lucide-react"
import { Suspense } from "react"
import { ContestTabs } from "@/components/site/challenge/ContestTabs"
import { OtherContests } from "@/components/site/challenge/OtherContests"
import { PageHero } from "@/components/site/PageHero"
import { ContestTrialNotice } from "@/components/site/contest/ContestTrialNotice"
import { ContestGallery } from "@/components/site/contest/ContestGallery"
import { Section, SectionHeader } from "@/components/site/Section"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import { challengeHub, company, knsu2026 as c, knsu2026Form } from "@/content/site"
import { getContestShowcase, getContestWinners } from "@/lib/data"
import { formatSize } from "@/lib/contest"
import { subsiteHref } from "@/lib/subsites"
import { cn } from "@/lib/utils"

export const metadata: Metadata = {
  title: c.name,
  description: c.hero.description,
}

const supportIcon = { topic: MessageSquareText, live: Video }

/** 트랙별 색: 카드 배경, 트랙 이름표, 아이콘, 구분선. 이노 에듀-포텐 페이지의 learning·creative와 같은 값입니다. */
const trackColor = {
  student: { card: "border-emerald-200 bg-emerald-50", tag: "bg-emerald-700", icon: "text-emerald-700", line: "border-emerald-200" },
  staff: { card: "border-brand/20 bg-brand-soft", tag: "bg-brand", icon: "text-brand", line: "border-brand/20" },
}

export default async function Knsu2026Page() {
  const [winners, { photos, spread, casebookSize }] = await Promise.all([getContestWinners(), getContestShowcase()])
  const fileHref = (id: string) => subsiteHref(`/challenge/${c.slug}/file/${id}`)
  const applyHref = subsiteHref(`/challenge/${c.slug}/apply`)
  const tabs = [...(winners.length > 0 ? [challengeHub.winnersTab] : []), challengeHub.overviewTab, ...challengeHub.contestNav]
  return (
    <>
      <PageHero
        // 학교 로고 규정: 색과 비율을 바꾸지 않습니다. 어두운 배경에서도 원래 색이 보이게 흰 바탕에 둡니다.
        emblem={
          <span className="shrink-0 rounded-full bg-white p-0.5">
            <Image src={c.emblem} alt="" width={20} height={20} unoptimized preload className="size-5" />
          </span>
        }
        eyebrow={c.hero.eyebrow}
        title={c.hero.title}
        description={c.hero.description}
      >
        <div className="flex flex-col gap-3">
          <figure className="rounded-xl bg-white p-3 text-center">
            <Image src={c.qr.src} alt={c.qr.alt} width={120} height={120} unoptimized className="mx-auto size-28" />
            <figcaption className="mt-1.5 text-xs font-medium text-muted-foreground">{c.qr.caption}</figcaption>
          </figure>
          <Button asChild size="lg" className="bg-white text-primary hover:bg-white/90">
            <Link href={applyHref}>
              {c.hero.apply} <ArrowRight />
            </Link>
          </Button>
        </div>
      </PageHero>
      <ContestTabs label={knsu2026Form.nav.label} items={tabs} />
      <Suspense>
        <ContestTrialNotice />
      </Suspense>

      {/* 수상작 (발표한 뒤에만) */}
      {winners.length > 0 && (
        <Section tone="muted" id="winners">
          <SectionHeader eyebrow="WINNERS" title={c.winnersTitle} description={c.winnersDescription} />
          {casebookSize !== null && (
            <Button asChild size="lg" className="mb-10">
              <a href={fileHref("casebook")}>
                <Download /> {c.casebook.label} (PDF, {formatSize(casebookSize)})
              </a>
            </Button>
          )}
          <div className="space-y-12">
            {c.tracks.map((t) => {
              const list = winners.filter((w) => w.track === t.key)
              if (list.length === 0) return null
              return (
                <div key={t.key}>
                  <h3 className="mb-4 text-xl font-bold">
                    {t.tag} · {t.name}
                  </h3>
                  <ul className="grid gap-4 md:grid-cols-2">
                    {list.map((w) => (
                      <li key={w.id} className={cn("rounded-2xl border p-6", trackColor[t.key].card)}>
                        <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
                          <span className={cn("flex items-center gap-1.5 font-bold", trackColor[t.key].icon)}>
                            <Trophy className={cn("size-4", w.award === c.awards[0].rows[0].grade ? "text-amber-500" : "text-muted-foreground")} /> {w.award}
                          </span>
                          <span className="font-semibold">
                            {w.department} {w.name}
                          </span>
                        </p>
                        <p className="mt-3 text-lg leading-snug font-bold break-words">{w.title}</p>
                        <p className="mt-1 text-sm text-foreground/70">{w.topic}</p>
                        <p className="mt-3 leading-relaxed break-words whitespace-pre-wrap">{w.summary}</p>
                        {spread.some((s) => s.winner_id === w.id) && (
                          <div className={cn("mt-5 border-t pt-4", trackColor[t.key].line)}>
                            <p className="text-sm font-semibold text-foreground/70">{c.spread.title}</p>
                            <ul className="mt-2 space-y-3">
                              {spread
                                .filter((s) => s.winner_id === w.id)
                                .map((s) => (
                                  <li key={s.id}>
                                    <p className="flex flex-wrap items-center gap-2 font-semibold">
                                      <span className={cn("rounded bg-white px-1.5 py-0.5 text-xs", s.status === "done" ? "text-emerald-700" : "text-brand")}>{c.spread.status[s.status]}</span>
                                      {s.place}
                                      <span className="text-sm font-normal text-foreground/70">{s.period}</span>
                                    </p>
                                    <p className="mt-1 text-sm leading-relaxed break-words whitespace-pre-wrap">{s.body}</p>
                                  </li>
                                ))}
                            </ul>
                          </div>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>
        </Section>
      )}

      {/* 시상식 사진 (공개한 뒤에만) */}
      {photos.length > 0 && (
        <Section id="photos">
          <SectionHeader eyebrow="CEREMONY" title={c.photos.title} description={c.photos.description} />
          <ContestGallery photos={photos.map((p) => ({ src: fileHref(p.id), width: p.width, height: p.height, caption: p.caption }))} />
          <p className="mt-4 text-sm text-muted-foreground">
            ※ {c.photos.takedown} ({company.tel}, {company.email})
          </p>
        </Section>
      )}

      {/* 개요 */}
      <Section id="overview">
        <SectionHeader eyebrow="OVERVIEW" title={c.overviewTitle} description={c.purpose} />
        <dl className="grid gap-px overflow-hidden rounded-2xl border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {c.overview.map((o) => (
            <div key={o.label} className="bg-white p-6">
              <dt className="text-sm font-semibold text-brand">{o.label}</dt>
              <dd className="mt-1.5 text-base leading-relaxed font-medium">{o.value}</dd>
            </div>
          ))}
        </dl>
      </Section>

      {/* 트랙과 주제 */}
      <Section tone="muted" id="tracks">
        <SectionHeader eyebrow="TRACKS" title={c.tracksTitle} description={c.tracksDescription} />
        <div className="grid gap-4 md:grid-cols-2">
          {c.tracks.map((t) => (
            <article key={t.key} className={cn("rounded-2xl border p-6 md:p-8", trackColor[t.key].card)}>
              <span className={cn("rounded-full px-3 py-1 text-sm font-bold text-white", trackColor[t.key].tag)}>{t.tag}</span>
              <h3 className="mt-4 text-xl font-bold md:text-2xl">{t.name}</h3>
              <p className="mt-1 text-foreground/70">{t.target}</p>
              {t.topics.map((g) => (
                <div key={g.who} className={cn("mt-5 border-t pt-5", trackColor[t.key].line)}>
                  <p className="text-sm font-semibold text-foreground/70">{g.who} 주제</p>
                  <ul className="mt-2 space-y-2">
                    {g.items.map((a) => (
                      <li key={a} className="flex items-start gap-2.5">
                        <Check className={cn("mt-1 size-4 shrink-0", trackColor[t.key].icon)} />
                        <span className="leading-relaxed">{a}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </article>
          ))}
        </div>
      </Section>

      {/* 주제 컨설팅·멘토링 */}
      <Section id="support">
        <SectionHeader eyebrow="SUPPORT" title={c.supportTitle} description={c.supportDescription} />
        <div className="grid gap-4 md:grid-cols-2">
          {c.support.map((m) => {
            const Icon = supportIcon[m.key]
            return (
              <article key={m.key} className="rounded-2xl border bg-white p-6 md:p-8">
                <Icon className="size-6 text-brand" />
                <h3 className="mt-3 text-xl font-bold">{m.title}</h3>
                <p className="mt-1 font-semibold text-brand">{m.period}</p>
                <p className="mt-1 text-sm text-muted-foreground">{m.format}</p>
                <p className="mt-3 leading-relaxed">{m.body}</p>
              </article>
            )
          })}
        </div>
        <h3 className="mt-10 text-lg font-bold">{c.mentorsTitle}</h3>
        <ul className="mt-4 grid gap-3 md:grid-cols-3">
          {c.mentors.map((m) => (
            <li key={m.name} className="flex items-center gap-4 rounded-xl bg-muted/60 p-5">
              <Image src={m.photo} alt={`${m.name} 사진`} width={160} height={160} unoptimized className="size-20 shrink-0 rounded-full border bg-white object-cover" />
              <div>
                <p className="font-bold">{m.name}</p>
                <p className="mt-1 text-sm leading-relaxed whitespace-pre-line text-muted-foreground">{m.title.replace(" · ", "\n")}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      {/* 일정 */}
      <Section tone="muted" id="schedule">
        <SectionHeader eyebrow="SCHEDULE" title={c.scheduleTitle} />
        <ol className="space-y-3 md:space-y-0 md:divide-y md:rounded-2xl md:border md:bg-white">
          {c.schedule.map((s) => (
            <li key={s.key} className="grid gap-1 rounded-xl border bg-white p-5 md:grid-cols-[10rem_15rem_1fr] md:items-center md:gap-6 md:rounded-none md:border-0 md:bg-transparent md:px-8">
              <p className="font-bold">{s.label}</p>
              <p className="flex items-center gap-1.5 text-sm font-semibold text-brand md:text-base">
                <CalendarDays className="size-4 shrink-0" /> {s.date}
              </p>
              <p className="text-muted-foreground">{s.body}</p>
            </li>
          ))}
        </ol>
        <p className="mt-4 text-sm text-muted-foreground">※ {c.scheduleNote}</p>
        <h3 className="mt-12 text-lg font-bold">{c.reviewTitle}</h3>
        <ol className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {c.reviewSteps.map((r, i) => (
            <li key={r.title} className="rounded-xl border bg-white p-5">
              <p className="text-sm font-semibold text-brand">
                {i + 1}단계 · {r.date}
              </p>
              <p className="mt-1.5 font-bold">{r.title}</p>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{r.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* 제출물 · 심사 기준 */}
      <Section id="criteria">
        <SectionHeader eyebrow="SUBMISSION" title={c.submitTitle} description={c.submitDescription} />
        <ul className="grid gap-4 md:grid-cols-2">
          {c.submissions.map((s) => (
            <li key={s.name} className={cn("flex items-start gap-3 rounded-2xl border p-5 md:p-6", !s.required && "border-dashed bg-muted/30")}>
              <FileText className="mt-1 size-5 shrink-0 text-brand" />
              <div>
                <p className="flex items-center gap-2 text-lg font-bold">
                  {s.name}
                  <span className={cn("rounded px-1.5 py-0.5 text-xs font-semibold", s.required ? "bg-brand-soft text-brand" : "bg-muted text-muted-foreground")}>
                    {s.required ? c.requiredLabel : c.optionalLabel}
                  </span>
                </p>
                <p className="mt-1 leading-relaxed text-muted-foreground">{s.detail}</p>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-6 flex items-start gap-2.5 rounded-xl bg-brand-soft p-4 text-sm leading-relaxed text-ink">
          <Info className="mt-0.5 size-4 shrink-0 text-brand" /> {c.submitNote}
        </p>

        <SectionHeader eyebrow="CRITERIA" title={c.criteriaTitle} className="mt-16 mb-6 md:mt-20 md:mb-8" />
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {c.criteria.map((cr) => (
            <li key={cr.key} className="rounded-2xl border bg-white p-5 md:p-6">
              <div className="flex items-start justify-between gap-3">
                <p className="leading-snug font-bold">{cr.label}</p>
                <span className="shrink-0 text-3xl font-extrabold tracking-tight text-brand">
                  {cr.max}
                  <span className="ml-0.5 text-base font-semibold text-muted-foreground">점</span>
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{cr.desc}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* 시상 */}
      <Section tone="muted" id="awards">
        <SectionHeader eyebrow="AWARDS" title={c.awardsTitle} />
        <div className="space-y-8">
          {c.awards.map((a) => (
            <div key={a.track}>
              <h3 className="mb-3 text-lg font-bold">{a.title}</h3>
              <div className={cn("overflow-x-auto rounded-2xl border", trackColor[a.track].card)}>
                <table className="w-full min-w-[42rem] text-left">
                  <thead className={cn("border-b bg-white/60 text-sm text-foreground/70", trackColor[a.track].line)}>
                    <tr>
                      <th className="px-5 py-3 font-medium">{c.awardsHead.grade}</th>
                      <th className="px-5 py-3 font-medium">{a.countHead}</th>
                      <th className="px-5 py-3 font-medium">{c.awardsHead.prize}</th>
                      <th className="w-2/5 px-5 py-3 font-medium">{c.awardsHead.note}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {a.rows.map((r, i) => (
                      <tr key={r.grade} className={cn("border-b", trackColor[a.track].line)}>
                        <td className="px-5 py-3.5 font-semibold whitespace-nowrap">
                          <Trophy className={cn("mr-2 inline size-4 align-[-2px]", i === 0 ? "text-amber-500" : "text-muted-foreground")} />
                          {r.grade}
                        </td>
                        <td className="px-5 py-3.5 font-semibold whitespace-nowrap">{r.count}</td>
                        <td className="px-5 py-3.5 font-semibold whitespace-nowrap">{r.prize}</td>
                        {i === 0 && (
                          // 비고가 같은 칸은 계획서처럼 합칩니다.
                          <td rowSpan={a.joinNote ? a.rows.length : a.rows.length + 1} className={cn("border-l px-5 py-3.5 text-sm leading-relaxed", trackColor[a.track].line)}>
                            {a.mainNote}
                          </td>
                        )}
                      </tr>
                    ))}
                    <tr>
                      <td className="px-5 py-3.5 font-semibold whitespace-nowrap">{c.joinAward.grade}</td>
                      <td className="px-5 py-3.5 text-sm">{c.joinAward.count}</td>
                      <td className="px-5 py-3.5 font-semibold whitespace-nowrap">{c.joinAward.prize}</td>
                      {a.joinNote && <td className={cn("border-l px-5 py-3.5 text-sm leading-relaxed", trackColor[a.track].line)}>{a.joinNote}</td>}
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
        <ul className="mt-6 space-y-1.5 text-sm text-muted-foreground">
          {c.awardsNote.map((n) => (
            <li key={n}>※ {n}</li>
          ))}
        </ul>
      </Section>

      {/* 유의사항 */}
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

      {/* 만족도 조사 (문항 미리 보기) */}
      <Section tone="muted" id="survey">
        <SectionHeader eyebrow="SURVEY" title={c.surveyTitle} description={c.surveyDescription} />
        <Accordion type="single" collapsible className="rounded-2xl border bg-white px-6">
          <AccordionItem value="survey">
            <AccordionTrigger className="text-base font-semibold">
              <span className="flex items-center gap-2">
                <ClipboardList className="size-5 text-brand" /> {c.surveyToggle}
              </span>
            </AccordionTrigger>
            <AccordionContent className="space-y-6 text-base leading-relaxed">
              <p className="text-sm text-muted-foreground">※ {c.surveyNote}</p>
              <ol className="list-decimal space-y-1.5 pl-6">
                {c.survey.basic.map((b) => (
                  <li key={b.q}>
                    {b.q} ({b.options.join(" / ")})
                  </li>
                ))}
              </ol>
              <div>
                <p className="mb-2 text-sm font-semibold text-muted-foreground">{c.surveyScale}</p>
                <ol className="list-decimal space-y-1.5 pl-6">
                  {c.survey.rating.map((r) => (
                    <li key={r.q} className={cn(r.off && "text-muted-foreground")}>
                      {r.off ? <del>{r.q}</del> : r.q}
                    </li>
                  ))}
                  {c.survey.open.map((q) => (
                    <li key={q}>{q}</li>
                  ))}
                </ol>
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </Section>

      {/* FAQ */}
      <Section id="faq">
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
