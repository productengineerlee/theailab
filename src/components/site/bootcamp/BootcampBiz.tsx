import Link from "next/link"
import { ArrowRight, BadgeCheck, Briefcase, Building2, Clock, FolderKanban, GraduationCap, MonitorPlay, Repeat2, Target, Users } from "lucide-react"
import { Section, SectionHeader } from "@/components/site/Section"
import {
  bootcamp,
  bootcampBusinesses,
  bootcampYouth as by,
  getBootcampBusiness,
  type BootcampBizKey,
  type BootcampBizType,
  type BootcampTypeSlug,
} from "@/content/site"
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
  return `/bootcamp/${bizKey}/${slug}`
}

/** 사업 안의 유형 카드 목록 (준비 중인 유형은 흐리게) */
export function BootcampTypeCards({ bizKey, compact = false }: { bizKey: BootcampBizKey; compact?: boolean }) {
  const biz = getBootcampBusiness(bizKey)
  return (
    <ul className={cn("grid gap-4", biz.types.length === 3 ? "lg:grid-cols-3" : "md:grid-cols-2")}>
      {biz.types.map((t) => (
        <li key={t.slug}>
          <BootcampTypeCard bizKey={bizKey} type={t} compact={compact} />
        </li>
      ))}
    </ul>
  )
}

function BootcampTypeCard({ bizKey, type: t, compact }: { bizKey: BootcampBizKey; type: BootcampBizType; compact: boolean }) {
  const isReady = t.status === "ready"
  const body = (
    <>
      {!isReady && (
        <span className="mb-3 w-fit rounded-full bg-muted px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
          {t.soonNote ?? bootcamp.soonLabel}
        </span>
      )}
      <p className={cn("font-bold", compact ? "text-xl" : "text-2xl")}>{t.name}</p>
      <p className="mt-1 text-base font-medium text-muted-foreground">{t.target}</p>
      {!compact && <p className="mt-4 flex-1 text-base leading-relaxed">{t.summary}</p>}
      <div className={cn("flex items-center justify-between border-t pt-4", compact ? "mt-4" : "mt-6")}>
        <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
          <Clock className="size-4" /> {t.hours}
        </span>
        {isReady && (
          <span className="flex items-center gap-1 text-sm font-semibold text-brand">
            제안서 <ArrowRight className="size-4 transition group-hover:translate-x-0.5" />
          </span>
        )}
      </div>
    </>
  )
  const cardClass = cn("flex h-full flex-col rounded-2xl border bg-white", compact ? "p-5" : "p-6 md:p-8")
  return isReady ? (
    <Link
      href={bootcampTypeHref(bizKey, t.slug)}
      className={cn(cardClass, "group transition hover:border-brand/50 hover:shadow-lg hover:shadow-black/5")}
    >
      {body}
    </Link>
  ) : (
    <div className={cn(cardClass, "bg-muted/30")}>{body}</div>
  )
}

/** 첫 화면: 사업 2개를 나란히, 각 사업 안에 유형 목록 */
export function BootcampBusinessChooser() {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {bootcampBusinesses.map((b) => (
        <div key={b.key} className="flex flex-col rounded-3xl border bg-muted/30 p-5 md:p-7">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-brand">{b.conditions[0].value}</p>
              <h3 className="mt-1 text-2xl font-bold">{b.name}</h3>
            </div>
            <Link
              href={`/bootcamp/${b.key}`}
              className="flex shrink-0 items-center gap-1 rounded-full border bg-white px-3 py-1.5 text-sm font-semibold hover:border-brand/50"
            >
              사업 안내 <ArrowRight className="size-4" />
            </Link>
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

const conditionIcons = [GraduationCap, BadgeCheck, Clock, MonitorPlay]

/** 유형 제안서 상단: 이 사업에서의 운영 조건 + 같은 유형의 다른 사업 바로가기 */
export function BootcampBizConditions({ bizKey, slug }: { bizKey: BootcampBizKey; slug: BootcampTypeSlug }) {
  const biz = getBootcampBusiness(bizKey)
  const type = biz.types.find((t) => t.slug === slug)
  const other = bootcampBusinesses.find((b) => b.key !== bizKey && b.types.some((t) => t.slug === slug && t.status === "ready"))
  const extra = [
    type?.target && { icon: Users, label: "교육 대상", value: type.target },
    type?.university && { icon: Building2, label: "참여대학", value: type.university },
    type?.industry && { icon: Briefcase, label: "참여기업 직무", value: type.industry },
    type?.focus && { icon: Target, label: "운영 초점", value: type.focus },
  ].filter(Boolean) as { icon: typeof Building2; label: string; value: string }[]

  return (
    <Section className="py-12 md:py-16">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-brand">{biz.name}</p>
          <h2 className="mt-1 text-2xl font-bold md:text-3xl">이 사업의 운영 조건</h2>
        </div>
        {other && (
          <Link
            href={bootcampTypeHref(other.key, slug)}
            className="flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-sm font-semibold hover:border-brand/50"
          >
            <Repeat2 className="size-4 text-brand" /> {other.short} {type?.name} 보기
          </Link>
        )}
      </div>
      <dl className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {biz.conditions.map((c, i) => {
          const Icon = conditionIcons[i] ?? BadgeCheck
          return (
            <div key={c.label} className="rounded-2xl border bg-white p-5">
              <dt className="flex items-center gap-2 text-sm text-muted-foreground">
                <Icon className="size-4 text-brand" /> {c.label}
              </dt>
              <dd className="mt-2 text-base font-semibold leading-snug">{c.value}</dd>
            </div>
          )
        })}
      </dl>
      {extra.length > 0 && (
        <dl className="mt-3 divide-y rounded-2xl border bg-muted/30">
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
