import type { Metadata } from "next"
import { Suspense } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, ArrowUpRight, MapPin } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { DraftBadge } from "@/components/site/DraftBadge"
import { PageHero } from "@/components/site/PageHero"
import { Section, SectionHeader } from "@/components/site/Section"
import { bootcampCompanies as bc, bootcampPartner } from "@/content/site"
import { getPublishedBootcampCompanies } from "@/lib/data"
import type { BootcampCompany } from "@/lib/types"

export const metadata: Metadata = {
  title: "참여기업 | AI 부트캠프",
  description: bc.hero.description,
}

const wayTitle = (v: string) => bootcampPartner.ways.find((w) => w.value === v)?.title ?? v
const orgLabel = (v: string) => bootcampPartner.orgTypes.find((o) => o.value === v)?.label ?? null

export default function BootcampCompaniesPage() {
  return (
    <>
      <PageHero eyebrow={bc.hero.eyebrow} title={bc.hero.title} description={bc.hero.description}>
        <Button asChild size="lg" className="bg-white text-primary hover:bg-white/90">
          <Link href={bc.apply.href}>
            {bc.apply.label} <ArrowRight />
          </Link>
        </Button>
      </PageHero>
      <Section>
        <SectionHeader title={bc.listTitle} />
        <Suspense fallback={<div className="min-h-64" />}>
          <CompanyGrid />
        </Suspense>
      </Section>
      <section className="bg-brand-soft">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-5 py-14 md:flex-row md:items-center md:justify-between md:px-8">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">{bc.band.title}</h2>
            <p className="mt-2 max-w-2xl leading-relaxed text-muted-foreground">{bc.band.body}</p>
          </div>
          <Button asChild size="lg" className="shrink-0">
            <Link href={bc.apply.href}>
              {bc.apply.label} <ArrowRight />
            </Link>
          </Button>
        </div>
      </section>
    </>
  )
}

async function CompanyGrid() {
  const items = await getPublishedBootcampCompanies()
  if (items.length === 0) {
    return <p className="rounded-2xl border border-dashed p-10 text-center text-muted-foreground">{bc.empty}</p>
  }
  const hasSample = items.some((c) => c.isSample)
  return (
    <>
      {hasSample && (
        <p className="-mt-4 mb-6 flex items-center gap-2 text-sm text-muted-foreground md:-mt-8">
          <DraftBadge label="예시" />
          {bc.sampleNote}
        </p>
      )}
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((c) => (
          <li key={c.id}>
            <CompanyCard item={c} />
          </li>
        ))}
      </ul>
    </>
  )
}

function CompanyCard({ item: c }: { item: BootcampCompany }) {
  const meta = [orgLabel(c.orgType), c.industry].filter(Boolean).join(" · ")
  return (
    <article className="flex h-full flex-col rounded-2xl border bg-white p-6">
      <div className="flex items-start gap-4">
        {c.logoUrl ? (
          <Image
            src={c.logoUrl}
            alt={`${c.name} 로고`}
            width={96}
            height={48}
            unoptimized
            className="h-12 w-12 shrink-0 rounded-xl border object-contain p-1.5"
          />
        ) : (
          <span
            aria-hidden
            className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-lg font-bold text-brand"
          >
            {c.name.slice(0, 1)}
          </span>
        )}
        <div className="min-w-0 flex-1">
          <h3 className="flex flex-wrap items-center gap-2 text-lg font-bold">
            {c.name}
            <DraftBadge when={c.isSample} label="예시" />
          </h3>
          <p className="mt-1 flex flex-wrap items-center gap-x-2 text-sm text-muted-foreground">
            {meta && <span>{meta}</span>}
            {c.region && (
              <span className="inline-flex items-center gap-0.5">
                <MapPin className="size-3.5" /> {c.region}
              </span>
            )}
          </p>
        </div>
      </div>
      <p className="mt-4 flex-1 text-[15px] leading-relaxed text-foreground/80">{c.description}</p>
      {c.ways.length > 0 && (
        <div className="mt-5">
          <p className="sr-only">{bc.waysLabel}</p>
          <ul className="flex flex-wrap gap-1.5">
            {c.ways.map((w) => (
              <li key={w}>
                <Badge className="border-0 bg-brand-soft text-brand">{wayTitle(w)}</Badge>
              </li>
            ))}
          </ul>
        </div>
      )}
      {c.roles.length > 0 && (
        <p className="mt-3 text-sm text-muted-foreground">
          <span className="font-medium text-foreground/70">{bc.rolesLabel}</span> {c.roles.join(", ")}
        </p>
      )}
      {c.url && (
        <a
          href={c.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand hover:underline"
        >
          홈페이지 <ArrowUpRight className="size-4" />
        </a>
      )}
    </article>
  )
}
