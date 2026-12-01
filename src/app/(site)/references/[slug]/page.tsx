import type { Metadata } from "next"
import { Suspense } from "react"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, Bot, Quote } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { formatPeriod } from "@/components/site/CaseCard"
import { ConsultBand } from "@/components/site/ConsultBand"
import { DraftBadge } from "@/components/site/DraftBadge"
import { Section } from "@/components/site/Section"
import { getCaseBySlug, getPublishedCases } from "@/lib/data"
import { CASE_TYPE_LABEL, CLIENT_TYPE_LABEL } from "@/lib/types"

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

  const blocks = [
    { title: "과제", body: item.challenge },
    { title: "진행 내용", body: item.approach },
    { title: "성과", body: item.impact },
  ].filter((b): b is { title: string; body: string } => Boolean(b.body))

  return (
    <>
      <section className="bg-ink text-white">
        <div className="mx-auto w-full max-w-4xl px-5 pt-32 pb-14 md:px-8 md:pt-40">
          <Link href="/references" className="mb-6 inline-flex items-center gap-1 text-sm text-white/60 hover:text-white">
            <ArrowLeft className="size-4" /> 레퍼런스 목록
          </Link>
          <div className="flex flex-wrap items-center gap-2">
            <Badge className="border-0 bg-white/15 text-white">{CASE_TYPE_LABEL[item.caseType]}</Badge>
            <Badge className="border-0 bg-white/15 text-white">{CLIENT_TYPE_LABEL[item.clientType]}</Badge>
            <DraftBadge when={item.isSample} label="예시" />
          </div>
          <h1 className="mt-4 text-3xl leading-tight font-bold md:text-4xl">{item.title}</h1>
          <p className="mt-4 text-lg leading-relaxed text-white/75">{item.summary}</p>
        </div>
      </section>

      <Section className="pt-10 md:pt-14">
        <div className="mx-auto max-w-4xl">
          {item.coverImageUrl && (
            <Image
              src={item.coverImageUrl}
              alt=""
              width={1200}
              height={675}
              className="mb-10 aspect-video w-full rounded-xl object-cover"
              unoptimized
            />
          )}

          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-xl bg-border md:grid-cols-4">
            {facts.map((f) => (
              <div key={f.label} className="bg-white p-5">
                <dt className="text-xs text-muted-foreground">{f.label}</dt>
                <dd className="mt-1 font-semibold">{f.value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-12 space-y-10">
            {blocks.map((b) => (
              <div key={b.title}>
                <h2 className="text-xl font-bold">{b.title}</h2>
                <p className="mt-3 leading-relaxed whitespace-pre-line text-muted-foreground">{b.body}</p>
              </div>
            ))}

            {item.outputs.length > 0 && (
              <div>
                <h2 className="text-xl font-bold">대표 결과물</h2>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {item.outputs.map((o) => (
                    <li key={o} className="flex items-center gap-3 rounded-lg border p-4">
                      <Bot className="size-5 shrink-0 text-brand" />
                      <span className="font-medium">{o}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {item.testimonial && (
              <blockquote className="rounded-xl bg-brand-soft p-7">
                <Quote className="size-6 text-brand" />
                <p className="mt-3 text-lg leading-relaxed font-medium whitespace-pre-line">{item.testimonial}</p>
              </blockquote>
            )}
          </div>

          <div className="mt-14 flex justify-center">
            <Button asChild variant="outline">
              <Link href="/references">
                <ArrowLeft /> 목록으로
              </Link>
            </Button>
          </div>
        </div>
      </Section>

      <ConsultBand title="비슷한 프로젝트를 고민하고 계신가요?" />
    </>
  )
}
