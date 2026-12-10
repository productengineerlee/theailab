import type { Metadata } from "next"
import { Suspense } from "react"
import Link from "next/link"
import { notFound } from "next/navigation"
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Bot,
  Download,
  type LucideIcon,
  Quote,
  Route,
  Target,
  TrendingUp,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { formatPeriod } from "@/components/site/CaseCard"
import { CurriculumBoard } from "@/components/site/CurriculumBoard"
import { caseDetail } from "@/content/site"
import { ConsultBand } from "@/components/site/ConsultBand"
import { PhotoGallery } from "@/components/site/PhotoGallery"
import { getCaseBySlug, getPublishedCases } from "@/lib/data"
import { CASE_TYPE_LABEL, CLIENT_TYPE_LABEL } from "@/lib/types"
import { cn } from "@/lib/utils"

export async function generateStaticParams() {
  const cases = await getPublishedCases()
  const params = cases.filter((c) => c.hasDetailPage).map((c) => ({ slug: c.slug }))
  // 상세 페이지가 하나도 없을 때도 빌드가 되도록 자리표시 값을 둡니다(해당 경로는 404).
  return params.length > 0 ? params : [{ slug: "__none__" }]
}

export async function generateMetadata({ params }: PageProps<"/references/[slug]">): Promise<Metadata> {
  const { slug } = await params
  const item = await getCaseBySlug(slug)
  if (!item) return { title: "레퍼런스" }
  return { title: `${item.title} | 레퍼런스`, description: item.summary }
}

export default function ReferenceDetailPage({ params }: PageProps<"/references/[slug]">) {
  return (
    <Suspense fallback={<div className="min-h-[70vh] bg-ink" />}>
      <ReferenceDetail params={params} />
    </Suspense>
  )
}

/** 상세 페이지 안의 소제목 */
function BlockTitle({ children }: { children: React.ReactNode }) {
  return <h2 className="mb-6 text-2xl font-bold tracking-tight">{children}</h2>
}

async function ReferenceDetail({ params }: { params: PageProps<"/references/[slug]">["params"] }) {
  const { slug } = await params
  const item = await getCaseBySlug(slug)
  if (!item) notFound()

  const period = formatPeriod(item.periodStart, item.periodEnd)
  const facts = [
    { label: "고객", value: item.clientName },
    { label: "대상", value: item.targetGroup },
    { label: "기간", value: period },
    { label: "교육 시간", value: item.hours != null ? `${item.hours}시간` : null },
    { label: "참여 인원", value: item.participants != null ? `${item.participants.toLocaleString()}명` : null },
    { label: "결과물", value: item.outputsCount != null ? `${item.outputsCount}건` : null },
    { label: "만족도", value: item.satisfaction != null ? `${item.satisfaction} / 5` : null },
  ].filter((f): f is { label: string; value: string } => Boolean(f.value))

  const blocks: { title: string; body: string; icon: LucideIcon }[] = [
    { title: "과제", body: item.challenge, icon: Target },
    { title: "진행 내용", body: item.approach, icon: Route },
    { title: "성과", body: item.impact, icon: TrendingUp },
  ].filter((b): b is { title: string; body: string; icon: LucideIcon } => Boolean(b.body))

  const photos = [item.coverImageUrl, ...item.photos].filter((p): p is string => Boolean(p))
  // 'AX 구축'은 교육 없이 바로 구축한 사례라 사진 제목과 상담 버튼이 다릅니다.
  const kind = item.caseType === "ax_build" ? "ax_build" : "default"
  const consult = caseDetail.consult[kind]

  return (
    <>
      {/* 상단: 제목과 요약 */}
      <section className="bg-ink text-white">
        <div className="mx-auto w-full max-w-6xl px-5 pt-32 pb-12 md:px-8 md:pt-40 md:pb-16">
          <Link href="/references" className="mb-6 inline-flex items-center gap-1 text-sm text-white/60 hover:text-white">
            <ArrowLeft className="size-4" /> 레퍼런스 목록
          </Link>
          <div className="flex flex-wrap items-center gap-2">
            <Badge className="border-0 bg-white/15 text-white">{CASE_TYPE_LABEL[item.caseType]}</Badge>
            <Badge className="border-0 bg-white/15 text-white">{CLIENT_TYPE_LABEL[item.clientType]}</Badge>
          </div>
          <h1 className="mt-4 max-w-4xl text-3xl leading-tight font-bold text-balance md:text-5xl">{item.title}</h1>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-pretty text-white/75">{item.summary}</p>
        </div>
      </section>

      <div className="mx-auto w-full max-w-6xl space-y-16 px-5 py-14 md:space-y-20 md:px-8 md:py-20">
        {/* 현장 사진(왼쪽)과 프로젝트 정보(오른쪽). 사진이 없으면 정보만 가로로 펼칩니다. */}
        {(photos.length > 0 || facts.length > 0) && (
          <section className={cn("grid gap-8", photos.length > 0 && "lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-10")}>
            {photos.length > 0 && (
              <div className="flex flex-col">
                <BlockTitle>{caseDetail.photosTitle[kind]}</BlockTitle>
                {/* PC에서는 오른쪽 정보 카드와 아래 끝이 같도록 큰 사진이 남은 높이를 채웁니다 */}
                <PhotoGallery photos={photos} label={`${item.clientName} ${caseDetail.photosLabel[kind]}`} fill className="flex-1" />
              </div>
            )}
            {facts.length > 0 && (
              <div className="flex flex-col">
                <BlockTitle>프로젝트 정보</BlockTitle>
                <div className="flex flex-1 flex-col rounded-2xl border bg-white p-6 md:p-7">
                  <dl
                    className={cn(
                      "flex-1 divide-y",
                      photos.length === 0 && "grid gap-x-8 divide-y-0 sm:grid-cols-2 md:grid-cols-4",
                    )}
                  >
                    {facts.map((f) => (
                      <div
                        key={f.label}
                        className={cn(
                          "flex items-baseline justify-between gap-4 py-3.5 first:pt-0 last:pb-0",
                          photos.length === 0 && "block py-3",
                        )}
                      >
                        <dt className="shrink-0 text-sm text-muted-foreground">{f.label}</dt>
                        <dd className={cn("text-right font-semibold", photos.length === 0 && "mt-1 text-left")}>
                          {f.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                  <Button asChild className="mt-6 w-full">
                    <Link href={consult.href}>
                      {consult.label} <ArrowRight />
                    </Link>
                  </Button>
                </div>
              </div>
            )}
          </section>
        )}

        {blocks.length > 0 && (
          <section>
            <BlockTitle>프로젝트 개요</BlockTitle>
            <ol className={`grid gap-4 ${blocks.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
              {blocks.map((b, i) => (
                <li key={b.title} className="rounded-2xl border bg-white p-6 md:p-7">
                  <div className="flex items-center gap-3">
                    <span className="flex size-10 items-center justify-center rounded-xl bg-brand-soft text-brand">
                      <b.icon className="size-5" />
                    </span>
                    <span className="text-xs font-semibold text-muted-foreground">0{i + 1}</span>
                  </div>
                  <h3 className="mt-5 text-lg font-bold">{b.title}</h3>
                  <p className="mt-2 leading-relaxed whitespace-pre-line text-muted-foreground">{b.body}</p>
                </li>
              ))}
            </ol>
          </section>
        )}

        {item.curriculum.length > 0 && (
          <section>
            <BlockTitle>과정 구성</BlockTitle>
            <CurriculumBoard rows={item.curriculum} />
          </section>
        )}

        {item.outputs.length > 0 && (
          <section>
            <BlockTitle>대표 결과물</BlockTitle>
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {item.outputs.map((o) => {
                const inner = (
                  <>
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand">
                      <Bot className="size-5" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="font-bold">{o.title}</p>
                      {o.description && (
                        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{o.description}</p>
                      )}
                      {o.url && (
                        <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-brand group-hover:underline">
                          {o.isFile ? (
                            <>
                              파일 받기 <Download className="size-4" />
                            </>
                          ) : (
                            <>
                              결과물 보기 <ArrowUpRight className="size-4" />
                            </>
                          )}
                        </span>
                      )}
                    </div>
                  </>
                )
                const cls = "flex h-full gap-4 rounded-2xl border bg-white p-5"
                return (
                  <li key={o.title}>
                    {o.url ? (
                      <a
                        href={o.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`group ${cls} transition hover:border-brand/40 hover:shadow-md`}
                      >
                        {inner}
                      </a>
                    ) : (
                      <div className={cls}>{inner}</div>
                    )}
                  </li>
                )
              })}
            </ul>
          </section>
        )}

        {item.testimonial && (
          <blockquote className="rounded-2xl bg-brand-soft p-8 md:p-10">
            <Quote className="size-7 text-brand" />
            <p className="mt-4 text-lg leading-relaxed font-medium whitespace-pre-line md:text-xl">{item.testimonial}</p>
            <footer className="mt-4 text-sm text-muted-foreground">{item.clientName}</footer>
          </blockquote>
        )}

        <div className="flex justify-center">
          <Button asChild variant="outline">
            <Link href="/references">
              <ArrowLeft /> 목록으로
            </Link>
          </Button>
        </div>
      </div>

      <ConsultBand title="비슷한 프로젝트를 고민하고 계신가요?" />
    </>
  )
}
