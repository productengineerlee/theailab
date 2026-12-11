import Link from "next/link"
import { ArrowRight, BarChart3, ClipboardCheck, Gauge, History, Users } from "lucide-react"
import { Section, SectionHeader } from "@/components/site/Section"
import { SentenceLines } from "@/components/site/SentenceLines"
import { Button } from "@/components/ui/button"
import { bootcamp } from "@/content/site"

const lmsIcons = [BarChart3, History, Gauge, ClipboardCheck, Users]

/** 대학별 전용 연수원(LMS) 안내 */
export function BootcampLms() {
  const { lms } = bootcamp
  return (
    <Section tone="ink">
      <SectionHeader eyebrow={lms.eyebrow} title={lms.title} description={lms.description} invert />
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {lms.items.map((item, i) => {
          const Icon = lmsIcons[i] ?? BarChart3
          return (
            <li key={item.title} className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <Icon className="size-6 text-indigo-300" />
              <p className="mt-4 text-lg font-bold">{item.title}</p>
              <p className="mt-1 text-base leading-relaxed text-white/70">{item.body}</p>
            </li>
          )
        })}
      </ul>
    </Section>
  )
}

/** 부트캠프 하단: 제안 상담 + 기업·기관 참여 입구 */
export function BootcampCta() {
  const { partnerBand: p } = bootcamp
  return (
    <section className="bg-ink text-white">
      <div className="relative mx-auto grid w-full max-w-6xl gap-6 overflow-hidden px-5 py-16 md:grid-cols-[1.4fr_1fr] md:px-8 md:py-20">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_90%_at_100%_100%,oklch(0.55_0.21_272/0.4),transparent_70%)]"
        />
        <div className="relative">
          <h2 className="text-2xl leading-snug font-bold text-balance md:text-4xl md:leading-tight">
            <SentenceLines>{bootcamp.ctaTitle}</SentenceLines>
          </h2>
          <p className="mt-4 max-w-xl leading-relaxed text-white/70">{bootcamp.ctaBody}</p>
          <Button asChild size="lg" className="mt-8 w-fit bg-white text-primary hover:bg-white/90">
            <Link href={bootcamp.consult.href}>
              {bootcamp.consult.label} <ArrowRight />
            </Link>
          </Button>
        </div>
        <div className="relative flex flex-col justify-between rounded-2xl border border-white/15 bg-white/5 p-6 md:p-8">
          <div>
            <p className="text-sm font-semibold text-indigo-200">기업·기관이신가요?</p>
            <p className="mt-2 text-lg leading-snug font-bold">{p.title}</p>
            <p className="mt-2 text-base leading-relaxed text-white/70">{p.body}</p>
          </div>
          <Button asChild variant="outline" className="mt-6 w-fit border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white">
            <Link href={p.href}>
              {p.cta} <ArrowRight />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}

/** 함께한 대학 */
export function BootcampUniversities() {
  const { universities: u } = bootcamp
  return (
    <div>
      <p className="text-center text-lg font-bold md:text-xl">{u.title}</p>
      <ul className="mt-6 flex flex-wrap justify-center gap-2.5">
        {u.names.map((n) => (
          <li key={n} className="rounded-full border bg-white px-4 py-2 text-base font-medium">
            {n}
          </li>
        ))}
      </ul>
    </div>
  )
}

/** 제안서 상단 핵심 숫자 줄 (PC 4칸, 모바일 2칸) */
export function BootcampFacts({ facts }: { facts: { label: string; value: string }[] }) {
  return (
    <div className="border-b bg-white">
      <dl className="mx-auto grid w-full max-w-6xl grid-cols-2 px-5 md:grid-cols-4 md:px-8">
        {facts.map((f, i) => (
          <div
            key={f.label}
            className={i % 2 === 1 ? "border-l py-6 pl-5 md:pl-8" : i > 0 ? "py-6 md:border-l md:pl-8" : "py-6"}
          >
            <dt className="text-sm text-muted-foreground">{f.label}</dt>
            <dd className="mt-1 text-xl font-bold md:text-2xl">{f.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
