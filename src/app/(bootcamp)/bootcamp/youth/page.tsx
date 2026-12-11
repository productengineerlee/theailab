import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, BadgeCheck, Briefcase, FolderKanban, MonitorPlay } from "lucide-react"
import { BootcampCta, BootcampFacts, BootcampLms, BootcampOperations } from "@/components/site/BootcampBlocks"
import { BootcampTrackDetail, BootcampTrackMatrix } from "@/components/site/BootcampTracks"
import { PageHero } from "@/components/site/PageHero"
import { Section, SectionHeader } from "@/components/site/Section"
import { Button } from "@/components/ui/button"
import { bootcamp, bootcampAdvanced, bootcampYouth as by } from "@/content/site"

export const metadata: Metadata = {
  title: "청년도약 부트캠프 제안",
  description: by.description,
}

const careerIcons = [BadgeCheck, FolderKanban, Briefcase]

export default function BootcampYouthPage() {
  const levels = ["초급", "중급"] as const
  return (
    <>
      <PageHero eyebrow={by.eyebrow} title={by.title} description={by.description}>
        <Button asChild size="lg" className="bg-white text-primary hover:bg-white/90">
          <Link href={bootcamp.consult.href}>
            {bootcamp.consult.label} <ArrowRight />
          </Link>
        </Button>
      </PageHero>

      <BootcampFacts facts={by.facts} />

      {/* 첨단인재형과 차이 */}
      <Section>
        <SectionHeader eyebrow="OVERVIEW" title={by.diffTitle} />
        <div className="overflow-x-auto rounded-2xl border">
          <table className="w-full min-w-[36rem] text-left text-base">
            <thead className="bg-muted/50 text-sm">
              <tr>
                <th scope="col" className="w-36 px-5 py-3 font-semibold">구분</th>
                <th scope="col" className="px-5 py-3 font-semibold text-muted-foreground">첨단인재형</th>
                <th scope="col" className="px-5 py-3 font-semibold text-brand">청년도약</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {by.diff.map((d) => (
                <tr key={d.label}>
                  <th scope="row" className="px-5 py-4 font-semibold">{d.label}</th>
                  <td className="px-5 py-4 text-muted-foreground">{d.advanced}</td>
                  <td className="bg-brand-soft/40 px-5 py-4 font-medium">{d.youth}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      {/* 공통필수 */}
      <Section tone="muted">
        <SectionHeader eyebrow="COMMON" title={by.commonTitle} description={by.commonDescription} />
        <div className="grid gap-6 lg:grid-cols-2">
          {levels.map((lv) => (
            <div key={lv}>
              <p className="mb-3 text-sm font-semibold text-brand">
                {lv} · {by.common.filter((c) => c.level === lv).reduce((n, c) => n + c.hours, 0)}시간
              </p>
              <ul className="space-y-3">
                {by.common
                  .filter((c) => c.level === lv)
                  .map((c) => (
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
          ))}
        </div>
      </Section>

      {/* 직무 과정 */}
      <Section>
        <SectionHeader eyebrow="PROGRAM" title={by.tracksTitle} description={by.tracksDescription} />
        <BootcampTrackMatrix tracks={bootcampAdvanced.tracks} />
        <p className="mt-4 text-sm text-muted-foreground">※ {bootcampAdvanced.capstoneNote}</p>
        <div className="mt-14">
          <BootcampTrackDetail tracks={bootcampAdvanced.tracks} />
        </div>
      </Section>

      {/* 취업 연계 */}
      <Section tone="muted">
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

      <BootcampOperations />
      <BootcampLms />
      <BootcampCta />
    </>
  )
}
