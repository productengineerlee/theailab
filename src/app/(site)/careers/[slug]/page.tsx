import type { Metadata } from "next"
import { Suspense } from "react"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowUpRight, Check, Mail } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { deadlineLabel, JobStatusBadge } from "@/components/site/JobList"
import { careers } from "@/content/site"
import { getJobBySlug, getPublishedJobs } from "@/lib/data"
import { EMPLOYMENT_TYPE_LABEL } from "@/lib/types"

export async function generateStaticParams() {
  const jobs = await getPublishedJobs()
  const params = jobs.map((j) => ({ slug: j.slug }))
  // 공고가 하나도 없을 때도 빌드가 되도록 자리표시 값을 둡니다(해당 경로는 404).
  return params.length > 0 ? params : [{ slug: "__none__" }]
}

export async function generateMetadata({ params }: PageProps<"/careers/[slug]">): Promise<Metadata> {
  const { slug } = await params
  const job = await getJobBySlug(slug)
  if (!job) return { title: "채용" }
  return { title: `${job.title} | 채용`, description: job.summary }
}

export default function JobDetailPage({ params }: PageProps<"/careers/[slug]">) {
  return (
    <Suspense fallback={<div className="min-h-[60vh] bg-ink" />}>
      <JobDetail params={params} />
    </Suspense>
  )
}

function DetailList({ title, items }: { title: string; items: string[] }) {
  if (items.length === 0) return null
  return (
    <section>
      <h2 className="text-xl font-bold">{title}</h2>
      <ul className="mt-4 space-y-2.5">
        {items.map((it) => (
          <li key={it} className="flex gap-2.5 leading-relaxed">
            <Check className="mt-1 size-4 shrink-0 text-brand" />
            {it}
          </li>
        ))}
      </ul>
    </section>
  )
}

async function JobDetail({ params }: { params: PageProps<"/careers/[slug]">["params"] }) {
  const { slug } = await params
  const job = await getJobBySlug(slug)
  if (!job) notFound()

  const facts = [
    { label: "고용 형태", value: EMPLOYMENT_TYPE_LABEL[job.employmentType] },
    { label: "근무", value: job.location },
    { label: "마감", value: deadlineLabel(job) },
  ].filter((f): f is { label: string; value: string } => Boolean(f.value))

  const mailto = `mailto:${careers.email}?subject=${encodeURIComponent(`[지원] ${job.title}`)}`

  return (
    <>
      <section className="bg-ink text-white">
        <div className="mx-auto w-full max-w-6xl px-5 pt-32 pb-12 md:px-8 md:pt-40 md:pb-16">
          <Link href="/careers" className="mb-6 inline-flex items-center gap-1 text-sm text-white/60 hover:text-white">
            <ArrowLeft className="size-4" /> 채용 목록
          </Link>
          <div className="flex flex-wrap items-center gap-2">
            <JobStatusBadge job={job} />
            <Badge className="border-0 bg-white/15 text-white">{EMPLOYMENT_TYPE_LABEL[job.employmentType]}</Badge>
          </div>
          <h1 className="mt-4 max-w-4xl text-3xl leading-tight font-bold text-balance md:text-5xl">{job.title}</h1>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-pretty text-white/75">{job.summary}</p>
        </div>
      </section>

      <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-14 md:px-8 md:py-20 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-14">
        <div className="space-y-12">
          <DetailList title="주요 업무" items={job.duties} />
          <DetailList title="자격 요건" items={job.requirements} />
          <DetailList title="우대 사항" items={job.preferred} />

          <section>
            <h2 className="text-xl font-bold">전형 절차</h2>
            <ol className="mt-4 flex flex-wrap items-center gap-2 text-sm">
              {careers.process.map((p, i) => (
                <li key={p} className="flex items-center gap-2">
                  <span className="rounded-full border bg-white px-3.5 py-1.5 font-medium">
                    <span className="mr-1.5 text-brand">{i + 1}</span>
                    {p}
                  </span>
                  {i < careers.process.length - 1 && <span aria-hidden className="text-muted-foreground">→</span>}
                </li>
              ))}
            </ol>
          </section>
        </div>

        <aside className="lg:pt-1">
          <div className="rounded-2xl border bg-white p-6">
            <dl className="divide-y">
              {facts.map((f) => (
                <div key={f.label} className="flex items-baseline justify-between gap-4 py-3 first:pt-0">
                  <dt className="shrink-0 text-sm text-muted-foreground">{f.label}</dt>
                  <dd className="text-right font-semibold">{f.value}</dd>
                </div>
              ))}
            </dl>
            {job.isOpen ? (
              <>
                <Button asChild size="lg" className="mt-5 w-full">
                  {job.applyUrl ? (
                    <a href={job.applyUrl} target="_blank" rel="noopener noreferrer">
                      지원하기 <ArrowUpRight />
                    </a>
                  ) : (
                    <a href={mailto}>
                      <Mail /> 메일로 지원하기
                    </a>
                  )}
                </Button>
                <p className="mt-3 text-xs leading-relaxed text-muted-foreground">{careers.documents}</p>
              </>
            ) : (
              <p className="mt-5 rounded-lg bg-muted py-3 text-center text-sm font-medium text-muted-foreground">
                마감된 공고입니다
              </p>
            )}
          </div>
        </aside>
      </div>
    </>
  )
}
