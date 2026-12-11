import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, Check, Clock } from "lucide-react"
import { BootcampCta, BootcampLms, BootcampUniversities } from "@/components/site/BootcampBlocks"
import { PageHero } from "@/components/site/PageHero"
import { Section, SectionHeader } from "@/components/site/Section"
import { Button } from "@/components/ui/button"
import { bootcamp } from "@/content/site"
import { cn } from "@/lib/utils"

export const metadata: Metadata = {
  title: "대학 AI 부트캠프",
  description: bootcamp.hero.description,
}

export default function BootcampHomePage() {
  const ready = bootcamp.programs.find((p) => p.status === "ready")
  return (
    <>
      <PageHero eyebrow={bootcamp.hero.eyebrow} title={bootcamp.hero.title} description={bootcamp.hero.description}>
        {ready && (
          <Button asChild size="lg" className="bg-white text-primary hover:bg-white/90">
            <Link href={`/bootcamp/${ready.slug}`}>
              {ready.name} 제안서 보기 <ArrowRight />
            </Link>
          </Button>
        )}
        <Button asChild size="lg" variant="outline" className="border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white">
          <Link href={bootcamp.partnerBand.href}>기업·기관 참여</Link>
        </Button>
      </PageHero>

      <Section>
        <SectionHeader title={bootcamp.programsTitle} description={bootcamp.programsDescription} />
        <ul className="grid gap-4 md:grid-cols-2">
          {bootcamp.programs.map((p) => {
            const isReady = p.status === "ready"
            const body = (
              <>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-brand-soft px-2.5 py-0.5 text-xs font-semibold text-brand">{p.business}</span>
                  {!isReady && (
                    <span className="rounded-full bg-muted px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
                      {"soonNote" in p && p.soonNote ? p.soonNote : bootcamp.soonLabel}
                    </span>
                  )}
                </div>
                <p className="mt-4 text-2xl font-bold">{p.name}</p>
                <p className="mt-1 text-base font-medium text-muted-foreground">{p.target}</p>
                <p className="mt-4 flex-1 text-base leading-relaxed">{p.summary}</p>
                <div className="mt-6 flex items-center justify-between border-t pt-4">
                  <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
                    <Clock className="size-4" /> {p.hours}
                  </span>
                  {isReady && (
                    <span className="flex items-center gap-1 text-sm font-semibold text-brand">
                      제안서 보기 <ArrowRight className="size-4 transition group-hover:translate-x-0.5" />
                    </span>
                  )}
                </div>
              </>
            )
            const cardClass = "flex h-full flex-col rounded-2xl border bg-white p-6 md:p-8"
            return (
              <li key={p.slug}>
                {isReady ? (
                  <Link
                    href={`/bootcamp/${p.slug}`}
                    className={cn(cardClass, "group transition hover:border-brand/50 hover:shadow-lg hover:shadow-black/5")}
                  >
                    {body}
                  </Link>
                ) : (
                  <div className={cn(cardClass, "bg-muted/30")}>{body}</div>
                )}
              </li>
            )
          })}
        </ul>
      </Section>

      <Section tone="muted">
        <SectionHeader title={bootcamp.whyTitle} />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {bootcamp.why.map((w) => (
            <li key={w.title} className="rounded-2xl border bg-white p-6">
              <Check className="size-5 text-brand" />
              <p className="mt-3 text-lg font-bold">{w.title}</p>
              <p className="mt-2 text-base leading-relaxed text-muted-foreground">{w.body}</p>
            </li>
          ))}
        </ul>
      </Section>

      <BootcampLms />

      <Section>
        <BootcampUniversities />
      </Section>

      <BootcampCta />
    </>
  )
}
