import Link from "next/link"
import {
  ArrowRight,
  Award,
  Briefcase,
  ChevronRight,
  ClipboardList,
  FileCheck2,
  Layers,
  Leaf,
  Landmark,
  Lightbulb,
  type LucideIcon,
  Megaphone,
  Newspaper,
  Rocket,
  Scale,
  ShieldCheck,
  Sparkles,
  Store,
  Target,
  Users,
} from "lucide-react"
import { BootcampBizConditions, BootcampBizTop, BootcampTypeIntro, BootcampYouthExtras } from "@/components/site/bootcamp/BootcampBiz"
import { Section, SectionHeader } from "@/components/site/Section"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  bootcamp,
  bootcampPractical,
  bootcampPracticalDefaultKey,
  bootcampPracticalVariants,
  getBootcampBusiness,
  getPracticalVariant,
  type BootcampBizKey,
  type BootcampPracticalPlan,
  type BootcampPracticalTrack,
} from "@/content/site"
import { subsiteHref } from "@/lib/subsites"
import { cn } from "@/lib/utils"

/** 과제 예시 아이콘. 기본안: 마케팅, 사회조사, 경영기획·HR, 융합 순. key는 "biz/구성안" */
const topicIconsByPlan: Record<string, LucideIcon[]> = {
  default: [Megaphone, ClipboardList, Briefcase, Layers],
  "hightech/ajou-v3": [Lightbulb, Briefcase, ClipboardList, Landmark, Layers],
  "hightech/bu-sociology": [Scale, Leaf, ShieldCheck, Rocket],
  "hightech/hanyang-erica": [Megaphone, Lightbulb, ClipboardList, Layers],
  "youth/hanyang-erica": [Sparkles, Newspaper, Store, Layers],
}

/** 평가 항목 색: 같은 브랜드색의 농도 차이로 구분 */
const evalShades = ["bg-brand", "bg-brand/85", "bg-brand/70", "bg-brand/55", "bg-brand/40"]

function HoursCell({ hours }: { hours: number }) {
  return <span className="font-semibold whitespace-nowrap tabular-nums">{hours}h</span>
}

interface TrackCoreProps {
  core: NonNullable<BootcampPracticalTrack["core"]>
  hours: number
  audience?: string
}

/** 트랙 교육핵심: 수강 전 → 실습 → 수료 후. 모바일은 세로, md부터 가로로 이어집니다. */
function TrackCore({ core, hours, audience }: TrackCoreProps) {
  const arrow = (
    <span
      aria-hidden
      className="absolute -bottom-[1.375rem] left-1/2 z-10 flex size-7 -translate-x-1/2 items-center justify-center rounded-full border bg-white text-brand md:top-1/2 md:-right-[1.375rem] md:bottom-auto md:left-auto md:translate-x-0 md:-translate-y-1/2"
    >
      <ChevronRight className="size-4 rotate-90 md:rotate-0" />
    </span>
  )
  return (
    <div className="mb-6">
      <p className="mb-3 flex items-center gap-2 text-lg font-bold">
        <Target className="size-5 text-brand" /> 교육핵심
      </p>
      <ol className="grid gap-4 md:grid-cols-[1fr_1.5fr_1fr]">
        <li className="relative rounded-2xl border bg-white p-5 md:p-6">
          <p className="text-sm font-semibold text-muted-foreground">수강 전</p>
          <p className="mt-2 text-lg leading-snug font-semibold break-keep">{core.before}</p>
          {arrow}
        </li>
        <li className="relative rounded-2xl border border-brand/30 bg-brand-soft p-5 md:p-6">
          <p className="text-sm font-semibold text-brand">{hours}시간 실습</p>
          <p className="mt-2 text-lg leading-snug font-semibold break-keep">{core.practice}</p>
          {arrow}
        </li>
        <li className="rounded-2xl bg-primary p-5 text-primary-foreground md:p-6">
          <p className="text-sm font-semibold text-primary-foreground/75">수료 후</p>
          <p className="mt-2 text-xl leading-snug font-bold break-keep">{core.after}</p>
        </li>
      </ol>
      {audience && (
        <p className="mt-3 text-sm text-muted-foreground">
          <span className="font-semibold text-foreground">수강 대상</span> {audience}
        </p>
      )}
    </div>
  )
}

interface BootcampPracticalProposalProps {
  bizKey: BootcampBizKey
  /** 학과별 구성안 key. 없으면 기본안 */
  variant?: string
}

/** 학과별 구성안 고르기. 구성안을 배열 순서대로 놓고, 각 칩은 자기 사업 주소로 갑니다. 기본 구성안은 유형 기본 주소로 갑니다. */
function PracticalVariantSwitch({ current }: { current: string }) {
  const items = bootcampPracticalVariants.map((v) => {
    const isDefault = v.biz === "hightech" && v.key === bootcampPracticalDefaultKey
    return {
      key: `${v.biz}/${v.key}`,
      label: v.label,
      href: subsiteHref(`/bootcamp/${v.biz}/practical${isDefault ? "" : `/${v.key}`}`),
    }
  })
  return (
    <nav aria-label="학과별 구성안" className="mb-8 flex flex-wrap items-center gap-2 md:mb-10">
      <span className="mr-1 text-sm font-semibold text-muted-foreground">학과별 구성안</span>
      {items.map((it) => {
        const active = it.key === current
        return (
          <Link
            key={it.label}
            href={`${it.href}#type`}
            aria-current={active ? "page" : undefined}
            className={cn(
              "rounded-full border px-4 py-1.5 text-sm font-semibold transition-colors",
              active ? "border-primary bg-primary text-primary-foreground" : "bg-white hover:border-brand/40 hover:text-brand",
            )}
          >
            {it.label}
          </Link>
        )
      })}
    </nav>
  )
}

/** 실전인재형 제안서 본문. 커리큘럼은 같고, 사업별 운영 조건·추가 과정만 달라집니다. 학과별 구성안은 본문 내용을 바꿉니다. */
export function BootcampPracticalProposal({ bizKey, variant }: BootcampPracticalProposalProps) {
  const biz = getBootcampBusiness(bizKey)
  const type = biz.types.find((t) => t.slug === "practical")!
  const picked = variant ? getPracticalVariant(bizKey, variant) : undefined
  const bp: BootcampPracticalPlan = picked?.plan ?? bootcampPractical
  const topicIcons = (picked && topicIconsByPlan[`${picked.biz}/${picked.key}`]) || topicIconsByPlan.default
  // 학과별 구성안은 대상 문구를 자체 값으로 씁니다.
  const facts = picked
    ? bp.facts
    : bp.facts.map((f) => (f.label === "대상" && type.factTarget ? { ...f, value: type.factTarget } : f))
  const cap = bp.capstone
  const capTotal = cap.steps.reduce((n, s) => n + s.hours, 0)
  return (
    <>
      <BootcampBizTop bizKey={bizKey} slug="practical" />

      <BootcampTypeIntro
        bizKey={bizKey}
        slug="practical"
        title={bp.title}
        description={bp.description}
        facts={facts}
        overrides={picked?.typeOverrides}
      >
        {picked && <PracticalVariantSwitch current={`${picked.biz}/${picked.key}`} />}
      </BootcampTypeIntro>
      <BootcampBizConditions bizKey={bizKey} slug="practical" overrides={picked?.typeOverrides} />

      {/* 설계 원칙 */}
      <Section>
        <SectionHeader eyebrow="DESIGN" title={bp.principlesTitle} />
        <ul className={cn("grid gap-4 sm:grid-cols-2", bp.principles.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3")}>
          {bp.principles.map((p, i) => (
            <li key={p.title} className="rounded-2xl border bg-white p-6">
              <span className="text-3xl font-bold text-indigo-300 tabular-nums">{String(i + 1).padStart(2, "0")}</span>
              <p className="mt-3 text-lg font-bold">{p.title}</p>
              <p className="mt-2 text-base leading-relaxed text-muted-foreground">{p.body}</p>
            </li>
          ))}
        </ul>
      </Section>

      {/* 전체 구성 */}
      <Section tone="muted">
        <SectionHeader eyebrow="PROGRAM" title={bp.structureTitle} description={bp.structureDescription} />
        <ol className="grid gap-4 lg:grid-cols-3 lg:gap-6">
          {bp.stages.map((s, i) => (
            <li key={s.level} className="relative flex flex-col rounded-2xl border bg-white p-6 md:p-7">
              <div className="flex items-baseline justify-between">
                <span className="text-sm font-semibold text-brand">
                  {s.level} · {s.target}
                </span>
                <span className="text-3xl font-bold tabular-nums">
                  {s.hours}
                  <span className="ml-0.5 text-base font-semibold text-muted-foreground">h</span>
                </span>
              </div>
              <p className="mt-3 text-xl font-bold">{s.name}</p>
              <p className="mt-1 text-sm text-muted-foreground">{s.schedule}</p>
              <ul className="mt-5 flex flex-wrap gap-1.5 border-t pt-5">
                {s.outputs.map((o) => (
                  <li key={o} className="rounded-full bg-brand-soft px-2.5 py-1 text-xs font-semibold text-brand">
                    {o}
                  </li>
                ))}
              </ul>
              {i < bp.stages.length - 1 && (
                <span
                  aria-hidden
                  className="absolute top-1/2 -right-[1.1rem] z-10 hidden size-6 -translate-y-1/2 items-center justify-center rounded-full border bg-white text-brand lg:flex"
                >
                  <ChevronRight className="size-3.5" />
                </span>
              )}
            </li>
          ))}
        </ol>
      </Section>

      {/* 초급 */}
      <Section>
        <SectionHeader eyebrow="STEP 1" title={bp.basic.title} description={bp.basic.description} />
        <div className="overflow-x-auto rounded-2xl border">
          <table className="w-full min-w-[40rem] text-left text-base">
            <thead className="bg-muted/50 text-sm">
              <tr>
                <th scope="col" className="px-5 py-3 font-semibold">영역</th>
                <th scope="col" className="px-5 py-3 font-semibold">내용</th>
                <th scope="col" className="px-5 py-3 font-semibold">시간</th>
                <th scope="col" className="px-5 py-3 font-semibold">방식</th>
                <th scope="col" className="px-5 py-3 font-semibold">자격</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {bp.basic.rows.map((r) => (
                <tr key={r.area}>
                  <th scope="row" className="px-5 py-4 font-semibold">{r.area}</th>
                  <td className="px-5 py-4 text-muted-foreground">{r.body}</td>
                  <td className="px-5 py-4"><HoursCell hours={r.hours} /></td>
                  <td className="px-5 py-4 whitespace-nowrap">{r.mode}</td>
                  <td className="px-5 py-4">
                    {r.note && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-brand-soft px-2.5 py-1 text-xs font-semibold text-brand">
                        <Award className="size-3.5" /> {r.note}
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      {/* 중급 */}
      <Section tone="muted">
        <SectionHeader eyebrow="STEP 2" title={bp.tracksTitle} description={bp.tracksDescription} />
        <Tabs defaultValue={bp.tracks[0].key}>
          <TabsList className="mb-6 h-auto! flex-wrap">
            {bp.tracks.map((t, i) => (
              <TabsTrigger key={t.key} value={t.key} className="px-4">
                <span className="font-bold">[트랙{String.fromCharCode(65 + i)}]</span>
                {t.name}
              </TabsTrigger>
            ))}
          </TabsList>
          {bp.tracks.map((t) => (
            <TabsContent key={t.key} value={t.key}>
              {t.core && (
                <TrackCore core={t.core} hours={t.rows.reduce((n, r) => n + r.hours, 0)} audience={t.audience} />
              )}
              <div className="overflow-hidden rounded-2xl border bg-white">
                <ul className="divide-y">
                  {t.rows.map((r) => (
                    <li key={r.area}>
                      {r.group && <p className="border-b bg-muted/50 px-6 py-2.5 text-sm font-bold">{r.group}</p>}
                      <div className="grid gap-1 px-6 py-4 md:grid-cols-[16rem_minmax(0,1fr)_4rem] md:items-center md:gap-6">
                        <p className="font-semibold">{r.area}</p>
                        <p className="text-base text-muted-foreground">{r.body}</p>
                        <p className="md:text-right"><HoursCell hours={r.hours} /></p>
                      </div>
                    </li>
                  ))}
                </ul>
                <div className="flex items-start gap-3 border-t bg-brand-soft/60 px-6 py-5">
                  <FileCheck2 className="mt-0.5 size-5 shrink-0 text-brand" />
                  <p className="text-base">
                    <span className="font-semibold text-brand">산출물</span> {t.output}
                  </p>
                </div>
              </div>
            </TabsContent>
          ))}
        </Tabs>
        {bp.trackExpansion && <p className="mt-4 text-sm text-muted-foreground">※ {bp.trackExpansion}</p>}
      </Section>

      {/* 고급 */}
      <Section>
        <SectionHeader eyebrow="STEP 3" title={cap.title} description={cap.description} />
        <div className="flex items-start gap-3 rounded-2xl border p-5 md:p-6">
          <Users className="mt-0.5 size-5 shrink-0 text-brand" />
          <p className="text-base leading-relaxed">{cap.team}</p>
        </div>

        <ol className="mt-8 grid gap-3 md:grid-cols-5">
          {cap.steps.map((s, i) => (
            <li key={s.name} className="flex flex-col rounded-2xl border bg-white p-5">
              <span className="text-sm font-semibold text-brand">{i + 1}단계</span>
              <p className="mt-1 text-lg font-bold">{s.name}</p>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
              <div className="mt-4">
                <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                  <div className="h-full rounded-full bg-brand" style={{ width: `${(s.hours / capTotal) * 100}%` }} />
                </div>
                <p className="mt-1.5 text-sm font-semibold tabular-nums">{s.hours}h</p>
              </div>
            </li>
          ))}
        </ol>

        {/* 과제 예시 */}
        <div className="mt-14">
          <h3 className="text-xl font-bold">{cap.topicsTitle}</h3>
          <ul className={cn("mt-5 grid gap-4 sm:grid-cols-2", cap.topics.length === 5 ? "lg:grid-cols-5" : "lg:grid-cols-4")}>
            {cap.topics.map((t, i) => {
              const Icon = topicIcons[i] ?? Layers
              return (
                <li key={t.track} className="flex flex-col rounded-2xl border bg-white p-5 transition-colors hover:border-brand/40">
                  <span className="flex size-10 items-center justify-center rounded-xl bg-brand-soft text-brand">
                    <Icon className="size-5" />
                  </span>
                  <p className="mt-4 text-sm font-semibold text-brand">{t.track}</p>
                  <p className="mt-1.5 text-base leading-relaxed font-medium">{t.body}</p>
                </li>
              )
            })}
          </ul>
        </div>

        {/* 평가 */}
        <div className="mt-14 rounded-2xl border bg-muted/30 p-6 md:p-8">
          <h3 className="text-xl font-bold">{cap.evaluationTitle}</h3>
          <div className="mt-6 flex h-10 overflow-hidden rounded-lg" role="img" aria-label="평가 항목별 배점 비중">
            {cap.evaluation.map((e, i) => (
              <div
                key={e.item}
                className={cn("flex items-center justify-center border-r border-white/60 text-xs font-bold text-white last:border-r-0 sm:text-sm", evalShades[i])}
                style={{ width: `${e.weight}%` }}
              >
                {e.weight}%
              </div>
            ))}
          </div>
          <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-3 lg:flex lg:gap-0">
            {cap.evaluation.map((e, i) => (
              <li
                key={e.item}
                className="flex items-start gap-2.5 lg:w-(--w) lg:pr-3"
                style={{ "--w": `${e.weight}%` } as React.CSSProperties}
              >
                <span aria-hidden className={cn("mt-1.5 size-3 shrink-0 rounded-sm", evalShades[i])} />
                <div>
                  <p className="text-2xl font-bold tabular-nums">
                    {e.weight}
                    <span className="ml-0.5 text-sm font-semibold text-muted-foreground">%</span>
                  </p>
                  <p className="mt-0.5 text-sm leading-snug text-muted-foreground">{e.item}</p>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-7 flex items-center gap-2.5 border-t pt-5 text-base">
            <Award className="size-5 shrink-0 text-brand" />
            <span>
              <span className="font-semibold">인센티브</span>
              <span className="mx-2 text-muted-foreground/50">|</span>
              {cap.incentive}
            </span>
          </p>
        </div>

        <div className="mt-12 flex flex-col gap-4 rounded-2xl bg-ink p-6 text-white md:flex-row md:items-center md:justify-between md:p-8">
          <div>
            <p className="text-lg font-bold">{bp.partnerNote.title}</p>
            <p className="mt-1 text-base text-white/70">{bp.partnerNote.body}</p>
          </div>
          <Button asChild variant="outline" className="w-fit shrink-0 border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white">
            <Link href={bootcamp.partnerBand.href}>
              {bootcamp.partnerBand.cta} <ArrowRight />
            </Link>
          </Button>
        </div>
      </Section>

      {bizKey === "youth" && <BootcampYouthExtras />}
    </>
  )
}
