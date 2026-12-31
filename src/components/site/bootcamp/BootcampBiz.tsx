import Link from "next/link"
import { ArrowRight, BadgeCheck, Briefcase, Building2, Circle, CircleCheck, FolderKanban, MonitorPlay, Target, Users } from "lucide-react"
import { BootcampFacts } from "@/components/site/BootcampBlocks"
import { PageHero } from "@/components/site/PageHero"
import { Section, SectionHeader } from "@/components/site/Section"
import { SentenceLines } from "@/components/site/SentenceLines"
import { Button } from "@/components/ui/button"
import {
  bootcamp,
  bootcampBusinesses,
  bootcampYouth as by,
  getBootcampBusiness,
  type BootcampBizKey,
  type BootcampBizType,
  type BootcampTypeSlug,
} from "@/content/site"
import { subsiteHref } from "@/lib/subsites"
import { cn } from "@/lib/utils"

/** 부트캠프 상담 주소. 사업·유형을 넘기면 상담 양식에 미리 선택됩니다. */
export function bootcampConsultHref(bizKey?: BootcampBizKey, slug?: BootcampTypeSlug) {
  const q = new URLSearchParams()
  if (bizKey) q.set("biz", bizKey)
  if (slug) q.set("type", slug)
  const qs = q.toString()
  return qs ? `${bootcamp.consult.href}?${qs}` : bootcamp.consult.href
}

export function bootcampTypeHref(bizKey: BootcampBizKey, slug: BootcampTypeSlug) {
  return subsiteHref(`/bootcamp/${bizKey}/${slug}`)
}

/** 유형 소개 블록의 id. 탭을 누르면 이 위치에서 이어 보입니다. */
const TYPE_ANCHOR = "type"

/** 제안서 맨 위: 사업 히어로 + 사업 운영 조건 띠 + 유형 탭 */
export function BootcampBizTop({ bizKey, slug }: { bizKey: BootcampBizKey; slug: BootcampTypeSlug }) {
  const biz = getBootcampBusiness(bizKey)
  return (
    <>
      <PageHero eyebrow={biz.hero.eyebrow} title={biz.hero.title} description={biz.hero.description}>
        <Button asChild size="lg" className="bg-white text-primary hover:bg-white/90">
          <Link href={bootcampConsultHref(bizKey)}>
            {bootcamp.consult.label} <ArrowRight />
          </Link>
        </Button>
      </PageHero>
      <BootcampFacts facts={biz.conditions.map((c) => ({ label: c.label, value: c.short }))} />
      <BootcampTypeTabs bizKey={bizKey} slug={slug} />
    </>
  )
}

/** 사업 안의 유형 탭. 유형마다 주소가 따로 있고, 스크롤해도 머리글 아래에 붙어 있습니다. */
function BootcampTypeTabs({ bizKey, slug }: { bizKey: BootcampBizKey; slug: BootcampTypeSlug }) {
  const biz = getBootcampBusiness(bizKey)
  return (
    <nav
      aria-label={`${biz.short} 부트캠프 ${bootcamp.typeTabsLabel}`}
      className="sticky top-[110px] z-30 border-y border-brand/15 bg-brand-soft/95 shadow-sm backdrop-blur md:top-[118px] lg:top-[73px]"
    >
      {/* 높이 64px, md부터 96px. 바꾸면 아래 유형 소개(TYPE_ANCHOR)의 scroll-mt도 함께 맞춥니다. */}
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center gap-6 px-5 md:h-24 md:px-8">
        <p className="hidden shrink-0 items-center gap-2 text-lg font-bold text-brand lg:flex">
          <FolderKanban className="size-5" />
          {biz.short} {bootcamp.typeTabsLabel}
        </p>
        <ul className="grid h-12 min-w-0 flex-1 grid-cols-2 gap-2 md:h-[4.5rem] md:gap-3">
          {biz.types.map((t) => {
            const active = t.slug === slug
            if (t.status !== "ready") {
              return (
                <li key={t.slug} className="min-w-0">
                  <span
                    aria-disabled="true"
                    title={t.soonNote ?? bootcamp.soonLabel}
                    className="flex h-full cursor-not-allowed items-center justify-center gap-2 rounded-xl border border-dashed border-muted-foreground/30 px-3 font-semibold text-muted-foreground/70 select-none md:justify-start md:rounded-2xl md:px-5 md:text-lg"
                  >
                    {t.name}
                    <span className="rounded-full bg-muted px-1.5 py-0.5 text-[11px] font-medium">{bootcamp.soonShort}</span>
                  </span>
                </li>
              )
            }
            const Icon = active ? CircleCheck : Circle
            return (
              <li key={t.slug} className="min-w-0">
                <Link
                  href={`${bootcampTypeHref(bizKey, t.slug)}#${TYPE_ANCHOR}`}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex h-full items-center justify-center gap-2 rounded-xl border-2 px-3 transition-colors outline-none focus-visible:ring-3 focus-visible:ring-brand/40 md:justify-start md:gap-3.5 md:rounded-2xl md:px-5",
                    active
                      ? "border-brand bg-brand text-white shadow-md shadow-brand/30"
                      : "border-brand/25 bg-white hover:border-brand hover:text-brand",
                  )}
                >
                  <Icon aria-hidden className={cn("size-5 shrink-0 md:size-6", !active && "text-brand/50")} />
                  <span className="min-w-0">
                    <span className="block text-base leading-tight font-bold md:text-xl md:leading-tight">{t.name}</span>
                    <span className={cn("mt-1 hidden truncate text-sm md:block", active ? "text-white/85" : "text-muted-foreground")}>
                      {t.target}
                    </span>
                  </span>
                </Link>
              </li>
            )
          })}
        </ul>
      </div>
    </nav>
  )
}

/** 학과별 구성안처럼 한 페이지에서만 유형 문구를 바꿀 때 씁니다. */
export interface BootcampTypeOverrides {
  target?: string
  industry?: string
}

interface BootcampTypeIntroProps {
  bizKey: BootcampBizKey
  slug: BootcampTypeSlug
  title: string
  description: string
  facts: readonly { label: string; value: string }[]
  /** 소개 위에 두는 보조 영역 (예: 학과별 구성안 고르기) */
  children?: React.ReactNode
  overrides?: BootcampTypeOverrides
}

/** 유형 소개: 예전 제안서 히어로를 본문 첫 블록으로 (왼쪽 소개, 오른쪽 핵심 숫자) */
export function BootcampTypeIntro({ bizKey, slug, title, description, facts, children, overrides }: BootcampTypeIntroProps) {
  const biz = getBootcampBusiness(bizKey)
  const found = biz.types.find((t) => t.slug === slug)
  const type = found && { ...found, ...overrides }
  return (
    <Section id={TYPE_ANCHOR} className="scroll-mt-[175px] md:scroll-mt-[215px] lg:scroll-mt-[170px]">
      {children}
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:items-center lg:gap-12">
        <div>
          <p className="flex items-center gap-2 text-sm font-semibold text-brand">
            <span className="rounded-full bg-brand-soft px-2.5 py-0.5">{type?.name}</span>
            {type?.target}
          </p>
          <h2 className="mt-4 text-2xl leading-snug font-bold tracking-tight text-balance md:text-4xl md:leading-tight">
            <SentenceLines>{title}</SentenceLines>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">
            <SentenceLines>{description}</SentenceLines>
          </p>
          <Button asChild size="lg" className="mt-7">
            <Link href={bootcampConsultHref(bizKey, slug)}>
              {bootcamp.typeConsult} <ArrowRight />
            </Link>
          </Button>
        </div>
        <dl className="grid grid-cols-2 gap-3">
          {facts.map((f) => (
            <div key={f.label} className="rounded-2xl border bg-muted/30 p-5">
              <dt className="text-sm text-muted-foreground">{f.label}</dt>
              <dd className="mt-1.5 text-lg leading-snug font-bold md:text-xl">{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  )
}

/** 첫 화면: 사업 2개를 나란히, 각 사업 안에 유형 목록 */
export function BootcampBusinessChooser() {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {bootcampBusinesses.map((b) => (
        <div key={b.key} className="flex flex-col rounded-3xl border bg-muted/30 p-5 md:p-7">
          <div>
            <p className="text-sm font-semibold text-brand">{b.conditions[0].value}</p>
            <h3 className="mt-1 text-2xl font-bold">{b.name}</h3>
          </div>
          <ul className="mt-5 flex flex-1 flex-col gap-3">
            {b.types.map((t) => (
              <li key={t.slug}>
                {t.status === "ready" ? (
                  <Link
                    href={bootcampTypeHref(b.key, t.slug)}
                    className="group flex items-center gap-4 rounded-2xl border bg-white p-4 transition hover:border-brand/50 md:p-5"
                  >
                    <TypeRowBody type={t} />
                    <ArrowRight className="size-5 shrink-0 text-brand transition group-hover:translate-x-0.5" />
                  </Link>
                ) : (
                  <div className="flex items-center gap-4 rounded-2xl border border-dashed p-4 md:p-5">
                    <TypeRowBody type={t} />
                    <span className="shrink-0 text-xs font-medium text-muted-foreground">{t.soonNote ?? bootcamp.soonLabel}</span>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}

function TypeRowBody({ type: t }: { type: BootcampBizType }) {
  return (
    <div className="min-w-0 flex-1">
      <p className={cn("text-lg font-bold", t.status !== "ready" && "text-muted-foreground")}>{t.name}</p>
      <p className="mt-0.5 text-sm text-muted-foreground">
        {t.target} · {t.hours}
      </p>
    </div>
  )
}

/** 두 사업의 운영 조건 비교표 */
export function BootcampBizCompare() {
  const [a, b] = bootcampBusinesses
  return (
    <div className="overflow-x-auto rounded-2xl border bg-white">
      <table className="w-full min-w-[36rem] text-left text-base">
        <thead className="bg-muted/50 text-sm">
          <tr>
            <th scope="col" className="w-32 px-5 py-3 font-semibold">구분</th>
            <th scope="col" className="px-5 py-3 font-semibold">{a.name}</th>
            <th scope="col" className="px-5 py-3 font-semibold">{b.name}</th>
          </tr>
        </thead>
        <tbody className="divide-y">
          {a.conditions.map((c, i) => (
            <tr key={c.label}>
              <th scope="row" className="px-5 py-4 font-semibold">{c.label}</th>
              <td className="px-5 py-4">{c.value}</td>
              <td className="px-5 py-4">{b.conditions[i]?.value}</td>
            </tr>
          ))}
          <tr>
            <th scope="row" className="px-5 py-4 font-semibold">유형</th>
            <td className="px-5 py-4">{a.types.map((t) => t.name).join(" · ")}</td>
            <td className="px-5 py-4">{b.types.map((t) => t.name).join(" · ")}</td>
          </tr>
        </tbody>
      </table>
    </div>
  )
}


/** 유형 제안서 상단: 이 사업에서의 운영 조건 + 같은 유형의 다른 사업 바로가기 */
export function BootcampBizConditions({
  bizKey,
  slug,
  overrides,
}: {
  bizKey: BootcampBizKey
  slug: BootcampTypeSlug
  overrides?: BootcampTypeOverrides
}) {
  const biz = getBootcampBusiness(bizKey)
  const found = biz.types.find((t) => t.slug === slug)
  const type = found && { ...found, ...overrides }
  const extra = [
    type?.target && { icon: Users, label: "교육 대상", value: type.target },
    type?.university && { icon: Building2, label: "참여대학", value: type.university },
    type?.industry && { icon: Briefcase, label: "참여기업 직무", value: type.industry },
    type?.focus && { icon: Target, label: "운영 초점", value: type.focus },
  ].filter(Boolean) as { icon: typeof Building2; label: string; value: string }[]

  return (
    <Section tone="muted" className="py-12 md:py-16">
      <p className="text-sm font-semibold text-brand">{biz.name} · {type?.name}</p>
      <h2 className="mt-1 text-2xl font-bold md:text-3xl">이 유형의 운영 조건</h2>
      {extra.length > 0 && (
        <dl className="mt-6 divide-y rounded-2xl border bg-white">
          {extra.map((e) => (
            <div key={e.label} className="grid gap-1 px-5 py-4 md:grid-cols-[10rem_minmax(0,1fr)] md:gap-6">
              <dt className="flex items-center gap-2 text-sm font-semibold">
                <e.icon className="size-4 text-brand" /> {e.label}
              </dt>
              <dd className="text-base">{e.value}</dd>
            </div>
          ))}
        </dl>
      )}
    </Section>
  )
}

const careerIcons = [BadgeCheck, FolderKanban, Briefcase]

/** 청년도약 유형 페이지에만 더하는 공통필수 + 취업 연계 */
export function BootcampYouthExtras() {
  const levels = ["초급", "중급"] as const
  return (
    <>
      <Section tone="muted">
        <SectionHeader eyebrow="COMMON" title={by.commonTitle} description={by.commonDescription} />
        <div className="grid gap-6 lg:grid-cols-2">
          {levels.map((lv) => {
            const items = by.common.filter((c) => c.level === lv)
            return (
              <div key={lv}>
                <p className="mb-3 text-sm font-semibold text-brand">
                  {lv} · {items.reduce((n, c) => n + c.hours, 0)}시간
                </p>
                <ul className="space-y-3">
                  {items.map((c) => (
                    <li key={c.title} className="flex items-center gap-4 rounded-2xl border bg-white p-5">
                      <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-brand-soft text-sm font-bold text-brand">
                        {c.kind}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-lg font-bold">{c.title}</p>
                        <p className="mt-0.5 flex items-center gap-1.5 text-sm text-muted-foreground">
                          <MonitorPlay className="size-4" /> {c.format}
                        </p>
                      </div>
                      <span className="text-lg font-bold tabular-nums">{c.hours}h</span>
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>
      </Section>

      <Section>
        <SectionHeader eyebrow="CAREER" title={by.careerTitle} />
        <ul className="grid gap-4 md:grid-cols-3">
          {by.career.map((c, i) => {
            const Icon = careerIcons[i] ?? BadgeCheck
            return (
              <li key={c.title} className="rounded-2xl border bg-white p-6">
                <Icon className="size-6 text-brand" />
                <p className="mt-4 text-lg font-bold">{c.title}</p>
                <p className="mt-2 text-base leading-relaxed text-muted-foreground">{c.body}</p>
              </li>
            )
          })}
        </ul>
      </Section>
    </>
  )
}
