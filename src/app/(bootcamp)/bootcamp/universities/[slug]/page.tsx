import type { Metadata } from "next"
import { Suspense } from "react"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowRight, ArrowUpRight, Bot, Download } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { CurriculumBoard } from "@/components/site/CurriculumBoard"
import { PhotoGallery } from "@/components/site/PhotoGallery"
import { bootcampConsultHref } from "@/components/site/bootcamp/BootcampBiz"
import { cohortFacts } from "@/components/site/bootcamp/BootcampCohortParts"
import { bootcampUniversities as bu } from "@/content/site"
import { getBootcampCohortBySlug, getPublishedBootcampCohorts } from "@/lib/data"
import { subsiteHref } from "@/lib/subsites"
import { bootcampPickLabel } from "@/lib/types"
import { cn } from "@/lib/utils"

export async function generateStaticParams() {
  const items = await getPublishedBootcampCohorts()
  // 사례가 하나도 없을 때도 빌드가 되도록 자리표시 값을 둡니다(해당 경로는 404).
  return items.length > 0 ? items.map((c) => ({ slug: c.slug })) : [{ slug: "__none__" }]
}

export async function generateMetadata({ params }: PageProps<"/bootcamp/universities/[slug]">): Promise<Metadata> {
  const { slug } = await params
  const item = await getBootcampCohortBySlug(slug)
  if (!item) return { title: "참여대학 | AI 부트캠프" }
  return { title: `${item.university} ${item.term} | AI 부트캠프`, description: item.summary.slice(0, 120) }
}

export default function BootcampCohortPage({ params }: PageProps<"/bootcamp/universities/[slug]">) {
  return (
    <Suspense fallback={<div className="min-h-[70vh] bg-ink" />}>
      <CohortDetail params={params} />
    </Suspense>
  )
}

function BlockTitle({ children }: { children: React.ReactNode }) {
  return <h2 className="mb-6 text-2xl font-bold tracking-tight">{children}</h2>
}

async function CohortDetail({ params }: { params: PageProps<"/bootcamp/universities/[slug]">["params"] }) {
  const { slug } = await params
  const item = await getBootcampCohortBySlug(slug)
  if (!item) notFound()

  const facts = cohortFacts(item)
  const listHref = subsiteHref("/bootcamp/universities")

  return (
    <>
      <section className="bg-ink text-white">
        <div className="mx-auto w-full max-w-6xl px-5 pt-28 pb-12 md:px-8 md:pt-36 md:pb-16">
          <Link href={listHref} className="mb-6 inline-flex items-center gap-1 text-sm text-white/60 hover:text-white">
            <ArrowLeft className="size-4" /> {bu.detail.back}
          </Link>
          <div className="flex flex-wrap items-center gap-2">
            {item.picks.map((p) => (
              <Badge key={p} className="border-0 bg-white/15 text-white">
                {bootcampPickLabel(p)}
              </Badge>
            ))}
          </div>
          <h1 className="mt-4 max-w-4xl text-3xl leading-tight font-bold text-balance md:text-5xl">{item.university}</h1>
          <p className="mt-3 text-lg text-white/75">{item.term}</p>
        </div>
      </section>

      <div className="mx-auto w-full max-w-6xl space-y-16 px-5 py-14 md:space-y-20 md:px-8 md:py-20">
        {/* 개요(왼쪽)와 운영 정보(오른쪽) */}
        <section className="grid gap-8 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-10">
          <div>
            <BlockTitle>{bu.detail.overview}</BlockTitle>
            <p className="text-lg leading-relaxed whitespace-pre-line text-foreground/85">{item.summary}</p>
          </div>
          <div className="rounded-2xl border bg-white p-6 md:p-7">
            {facts.length > 0 && (
              <dl className="divide-y">
                {facts.map((f) => (
                  <div key={f.label} className="flex items-baseline justify-between gap-4 py-3.5 first:pt-0">
                    <dt className="shrink-0 text-sm text-muted-foreground">{f.label}</dt>
                    <dd className="text-right font-semibold">{f.value}</dd>
                  </div>
                ))}
              </dl>
            )}
            <p className={cn("text-sm leading-relaxed text-muted-foreground", facts.length > 0 && "mt-5")}>
              {bu.detail.consultBody}
            </p>
            <Button asChild className="mt-4 w-full">
              <Link href={bootcampConsultHref()}>
                {bu.detail.consult} <ArrowRight />
              </Link>
            </Button>
          </div>
        </section>

        {item.curriculum.length > 0 && (
          <section>
            <BlockTitle>{bu.detail.schedule}</BlockTitle>
            <CurriculumBoard rows={item.curriculum} />
          </section>
        )}

        {item.photos.length > 0 && (
          <section>
            <BlockTitle>{bu.detail.photos}</BlockTitle>
            <PhotoGallery photos={item.photos} label={`${item.university} 교육 현장`} />
          </section>
        )}

        {item.outputs.length > 0 && (
          <section>
            <BlockTitle>{bu.detail.outputs}</BlockTitle>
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

        <div className="flex justify-center">
          <Button asChild variant="outline">
            <Link href={listHref}>
              <ArrowLeft /> {bu.detail.back}
            </Link>
          </Button>
        </div>
      </div>
    </>
  )
}
