import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, CalendarDays, Check, FileText, GraduationCap, Info, MonitorPlay, ShieldCheck, Trophy } from "lucide-react"
import { PageHero } from "@/components/site/PageHero"
import { Section, SectionHeader } from "@/components/site/Section"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import { knsuChallenge as c } from "@/content/site"
import { subsiteHref } from "@/lib/subsites"
import { cn } from "@/lib/utils"

export const metadata: Metadata = {
  title: c.name,
  description: c.hero.description,
}

const won = (n: number) => `${n / 10000}만 원`
const required = c.submissions.filter((s) => s.required)
const optional = c.submissions.filter((s) => !s.required)
/** 심사 항목 순서대로 같은 색 계열의 진하기를 달리합니다 */
const criteriaTone = ["bg-brand", "bg-brand/80", "bg-brand/60", "bg-brand/40"]
const perTrack = c.awards.reduce((sum, a) => sum + a.prize * a.count, 0)

export default function KnsuChallengePage() {
  const demoHref = subsiteHref(`/challenge/${c.slug}/demo`)
  return (
    <>
      <PageHero eyebrow={c.hero.eyebrow} title={c.hero.title} description={c.hero.description}>
        <Button asChild size="lg" className="bg-white text-primary hover:bg-white/90">
          <Link href={demoHref}>
            {c.hero.primary} <ArrowRight />
          </Link>
        </Button>
        <Button asChild size="lg" variant="outline" className="border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white">
          <Link href="#schedule">{c.hero.secondary}</Link>
        </Button>
      </PageHero>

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

      {/* 트랙 */}
      <Section tone="muted" id="tracks">
        <SectionHeader eyebrow="TRACKS" title={c.tracksTitle} description={c.tracksDescription} />
        <div className="grid gap-4 md:grid-cols-2">
          {c.tracks.map((t) => (
            <article key={t.key} className="rounded-2xl border bg-white p-6 md:p-8">
              <span className={cn("rounded-full px-3 py-1 text-sm font-bold", t.key === "staff" ? "bg-brand-soft text-brand" : "bg-emerald-50 text-emerald-700")}>
                {t.tag}
              </span>
              <h3 className="mt-4 text-xl font-bold md:text-2xl">{t.name}</h3>
              <p className="mt-1 text-muted-foreground">{t.target}</p>
              <ul className="mt-5 space-y-2.5">
                {t.areas.map((a) => (
                  <li key={a} className="flex items-start gap-2.5">
                    <Check className="mt-1 size-4 shrink-0 text-brand" />
                    <span className="leading-relaxed">{a}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 rounded-xl bg-muted/60 px-4 py-3 text-sm">
                <span className="font-semibold">중점 평가 </span>
                {t.focus}
              </p>
            </article>
          ))}
        </div>
      </Section>

      {/* 지원 프로그램 */}
      <Section id="support">
        <SectionHeader eyebrow="SUPPORT" title={c.supportTitle} description={c.supportDescription} />
        <div className="rounded-2xl border bg-white p-6 md:p-8">
          <div className="flex flex-wrap items-center gap-3">
            <MonitorPlay className="size-6 text-brand" />
            <h3 className="text-xl font-bold">{c.lecture.title}</h3>
            <span className="text-sm text-muted-foreground">{c.lecture.format}</span>
          </div>
          <ol className="mt-6 grid gap-4 md:grid-cols-2">
            {c.lecture.sessions.map((s, i) => (
              <li key={s.title} className="rounded-xl bg-muted/50 p-5">
                <p className="text-sm font-semibold text-brand">
                  {i + 1}회 · {s.date}
                </p>
                <p className="mt-2 text-lg font-bold">{s.title}</p>
                <ul className="mt-3 space-y-1.5 text-[15px] text-muted-foreground">
                  {s.topics.map((tp) => (
                    <li key={tp}>· {tp}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
        <div className="mt-4 grid gap-4">
          {c.mentoring.map((m) => (
            <div key={m.title} className="rounded-2xl border bg-white p-6 md:p-8">
              <GraduationCap className="size-6 text-brand" />
              <h3 className="mt-3 text-xl font-bold">{m.title}</h3>
              <p className="mt-1 text-sm font-semibold text-brand">{m.period}</p>
              <p className="mt-3 leading-relaxed text-muted-foreground">{m.body}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-sm text-muted-foreground">{c.mentoringNote}</p>
      </Section>

      {/* 일정 */}
      <Section tone="muted" id="schedule">
        <SectionHeader eyebrow="SCHEDULE" title={c.scheduleTitle} />
        <ol className="relative space-y-3 md:space-y-0 md:divide-y md:rounded-2xl md:border md:bg-white">
          {c.schedule.map((s) => (
            <li key={s.key} className="grid gap-1 rounded-xl border bg-white p-5 md:grid-cols-[12rem_14rem_1fr] md:items-center md:gap-6 md:rounded-none md:border-0 md:px-8">
              <p className="font-bold">{s.label}</p>
              <p className="flex items-center gap-1.5 text-sm font-semibold text-brand md:text-base">
                <CalendarDays className="size-4" /> {s.date}
              </p>
              <p className="text-muted-foreground">{s.body}</p>
            </li>
          ))}
        </ol>
        <h3 className="mt-12 text-lg font-bold">심사 진행</h3>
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
        <div className="space-y-16 md:space-y-20">
          {/* 제출물: 필수 3개는 번호 카드, 선택 2개는 점선 카드 */}
          <div>
            <SectionHeader eyebrow="SUBMISSION" title={c.submitTitle} className="mb-6 md:mb-8" />
            <p className="mb-3 flex items-center gap-2 text-sm font-bold">
              <span className="size-2 rounded-full bg-brand" /> {c.submitRequiredLabel}
            </p>
            <ol className="grid gap-4 md:grid-cols-3">
              {required.map((s, i) => (
                <li key={s.name} className="flex gap-4 rounded-2xl border bg-white p-5 shadow-sm md:flex-col md:gap-3 md:p-6">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand text-base font-bold text-white">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <p className="text-lg font-bold">{s.name}</p>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{s.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-8 mb-3 flex items-center gap-2 text-sm font-bold">
              <span className="size-2 rounded-full border-2 border-brand" /> {c.submitOptionalLabel}
              <span className="font-normal text-muted-foreground">· {c.submitOptionalHint}</span>
            </p>
            <ul className="grid gap-4 md:grid-cols-2">
              {optional.map((s) => (
                <li key={s.name} className="flex items-start gap-3 rounded-2xl border border-dashed bg-muted/30 p-5">
                  <FileText className="mt-0.5 size-5 shrink-0 text-brand" />
                  <div>
                    <p className="font-bold">{s.name}</p>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{s.detail}</p>
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-6 flex items-start gap-2.5 rounded-xl bg-brand-soft p-4 text-sm leading-relaxed text-ink">
              <Info className="mt-0.5 size-4 shrink-0 text-brand" /> {c.submitNote}
            </p>
          </div>

          {/* 심사 기준: 100점 배점 막대 + 항목 카드 4개 */}
          <div>
            <SectionHeader eyebrow="CRITERIA" title={c.criteriaTitle} className="mb-6 md:mb-8" />
            <p className="mb-2 text-sm font-semibold text-muted-foreground">{c.criteriaBarLabel}</p>
            <div className="flex h-11 overflow-hidden rounded-xl text-sm font-bold text-white" role="img" aria-label={c.criteria.map((cr) => `${cr.label} ${cr.max}점`).join(", ")}>
              {c.criteria.map((cr, i) => (
                // 배점만큼 폭을 나눠 갖습니다 (합계 100점)
                <div key={cr.key} className={cn("flex items-center justify-center border-r-2 border-white last:border-r-0", criteriaTone[i])} style={{ flexGrow: cr.max, flexBasis: 0 }}>
                  {cr.max}
                </div>
              ))}
            </div>
            <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {c.criteria.map((cr, i) => (
                <li key={cr.key} className="flex flex-col rounded-2xl border bg-white p-5 md:p-6">
                  <div className="flex items-center justify-between">
                    <span className={cn("size-3 rounded-full", criteriaTone[i])} />
                    <span className="text-3xl font-extrabold tracking-tight text-ink">
                      {cr.max}
                      <span className="ml-0.5 text-base font-semibold text-muted-foreground">점</span>
                    </span>
                  </div>
                  <p className="mt-4 font-bold leading-snug">{cr.label}</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{cr.desc}</p>
                </li>
              ))}
            </ol>
            <p className="mt-6 flex items-start gap-2.5 rounded-xl bg-muted/60 p-4 text-sm leading-relaxed">
              <ShieldCheck className="mt-0.5 size-4 shrink-0 text-brand" /> {c.criteriaNote}
            </p>
          </div>
        </div>
      </Section>

      {/* 시상 */}
      <Section tone="muted" id="awards">
        <SectionHeader eyebrow="AWARDS" title={c.awardsTitle} />
        <div className="grid gap-4 md:grid-cols-2">
          {c.tracks.map((t) => (
            <div key={t.key} className="rounded-2xl border bg-white p-6">
              <p className="flex items-center justify-between font-bold">
                <span>
                  {t.tag} · {t.name}
                </span>
                <span className="text-brand">{won(perTrack)}</span>
              </p>
              <table className="mt-4 w-full text-left">
                <thead className="text-sm text-muted-foreground">
                  <tr className="border-b">
                    <th className="py-2 font-medium">상</th>
                    <th className="py-2 font-medium">팀 수</th>
                    <th className="py-2 text-right font-medium">상금</th>
                  </tr>
                </thead>
                <tbody>
                  {c.awards.map((a) => (
                    <tr key={a.grade} className="border-b last:border-0">
                      <td className="flex items-center gap-2 py-3 font-semibold">
                        <Trophy className={cn("size-4", a.grade === "대상" ? "text-amber-500" : "text-muted-foreground")} />
                        {a.grade}
                      </td>
                      <td className="py-3">{a.count}팀</td>
                      <td className="py-3 text-right font-semibold">{won(a.prize)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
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

      {/* FAQ */}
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
        <p className="mt-6 text-sm text-muted-foreground">
          문의: {c.contact.owner} · {c.contact.email} · {c.contact.operator}
        </p>
      </Section>

      {/* 체험 데모 */}
      <section className="bg-ink text-white">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-5 py-16 md:flex-row md:items-center md:justify-between md:px-8 md:py-20">
          <div>
            <h2 className="text-2xl font-bold md:text-3xl">{c.demoBand.title}</h2>
            <p className="mt-3 max-w-2xl leading-relaxed text-white/70">{c.demoBand.description}</p>
          </div>
          <Button asChild size="lg" className="w-fit shrink-0 bg-white text-primary hover:bg-white/90">
            <Link href={demoHref}>
              {c.demoBand.cta} <ArrowRight />
            </Link>
          </Button>
        </div>
      </section>
    </>
  )
}
