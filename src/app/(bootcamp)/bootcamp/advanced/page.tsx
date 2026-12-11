import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { BootcampCta, BootcampLms } from "@/components/site/BootcampBlocks"
import { BootcampTrackDetail, BootcampTrackMatrix } from "@/components/site/BootcampTracks"
import { PageHero } from "@/components/site/PageHero"
import { Section, SectionHeader } from "@/components/site/Section"
import { Button } from "@/components/ui/button"
import { bootcamp, bootcampAdvanced as ba } from "@/content/site"

export const metadata: Metadata = {
  title: "첨단산업 부트캠프 · 첨단인재형 제안",
  description: ba.description,
}

export default function BootcampAdvancedPage() {
  return (
    <>
      <PageHero eyebrow={ba.eyebrow} title={ba.title} description={ba.description}>
        <Button asChild size="lg" className="bg-white text-primary hover:bg-white/90">
          <Link href={bootcamp.consult.href}>
            {bootcamp.consult.label} <ArrowRight />
          </Link>
        </Button>
      </PageHero>

      {/* 핵심 숫자 */}
      <div className="border-b bg-white">
        <dl className="mx-auto grid w-full max-w-6xl grid-cols-2 px-5 md:grid-cols-4 md:px-8">
          {ba.facts.map((f, i) => (
            <div key={f.label} className={i % 2 === 1 ? "border-l py-6 pl-5 md:pl-8" : i > 0 ? "py-6 md:border-l md:pl-8" : "py-6"}>
              <dt className="text-sm text-muted-foreground">{f.label}</dt>
              <dd className="mt-1 text-xl font-bold md:text-2xl">{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <Section>
        <SectionHeader eyebrow="PROGRAM" title={ba.structureTitle} description={ba.structureDescription} />
        <BootcampTrackMatrix tracks={ba.tracks} />
        <p className="mt-4 text-sm text-muted-foreground">※ {ba.capstoneNote}</p>
      </Section>

      <Section tone="muted">
        <SectionHeader eyebrow="CURRICULUM" title={ba.detailTitle} description={ba.detailDescription} />
        <BootcampTrackDetail tracks={ba.tracks} />
      </Section>

      <Section>
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold md:text-3xl">{ba.evaluation.title}</h2>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">{ba.evaluation.description}</p>
            <div className="mt-6 overflow-hidden rounded-2xl border">
              <table className="w-full text-left text-base">
                <thead className="bg-muted/50 text-sm">
                  <tr>
                    {ba.evaluation.columns.map((c) => (
                      <th key={c} scope="col" className="px-5 py-3 font-semibold">
                        {c}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {ba.evaluation.rows.map((r) => (
                    <tr key={r[0]}>
                      <th scope="row" className="px-5 py-3 font-medium">
                        {r[0]}
                      </th>
                      <td className="px-5 py-3">{r[1]}</td>
                      <td className="px-5 py-3">{r[2]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-sm text-muted-foreground">※ {ba.evaluation.note}</p>
          </div>
          <div>
            <h2 className="text-2xl font-bold md:text-3xl">{ba.practice.title}</h2>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">{ba.practice.description}</p>
            <ul className="mt-6 space-y-3">
              {ba.practice.levels.map((l) => (
                <li key={l.name} className="flex gap-4 rounded-2xl border p-5">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-brand-soft text-sm font-bold text-brand">
                    {l.name}
                  </span>
                  <div>
                    <p className="text-sm text-muted-foreground">{l.target}</p>
                    <p className="mt-0.5 text-base leading-relaxed">{l.body}</p>
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-sm text-muted-foreground">※ {ba.practice.support}</p>
          </div>
        </div>

        <div className="mt-14 rounded-2xl bg-muted/60 p-6 md:p-8">
          <p className="font-bold">{ba.goals.title}</p>
          <dl className="mt-4 grid gap-4 sm:grid-cols-3">
            {ba.goals.items.map((g) => (
              <div key={g.label}>
                <dt className="text-sm text-muted-foreground">
                  {g.label}
                  {"note" in g && g.note && <span className="ml-1">({g.note})</span>}
                </dt>
                <dd className="mt-1 text-2xl font-bold text-brand">{g.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      <BootcampLms />
      <BootcampCta />
    </>
  )
}
