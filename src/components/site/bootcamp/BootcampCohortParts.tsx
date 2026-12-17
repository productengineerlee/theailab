import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, CalendarDays, GraduationCap, Users } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { formatPeriod } from "@/components/site/CaseCard"
import { bootcampUniversities as bu } from "@/content/site"
import { subsiteHref } from "@/lib/subsites"
import { bootcampPickLabel, type BootcampCohort } from "@/lib/types"

export const cohortHref = (slug: string) => subsiteHref(`/bootcamp/universities/${slug}`)

/** 기간·사업·대상·인원 등 보여 줄 값만 모읍니다. */
export function cohortFacts(c: BootcampCohort) {
  return [
    { label: bu.facts.period, value: formatPeriod(c.periodStart, c.periodEnd) },
    { label: bu.facts.program, value: c.picks.map(bootcampPickLabel).join(", ") || null },
    { label: bu.facts.target, value: c.targetGroup },
    { label: bu.facts.participants, value: c.participants != null ? `${c.participants.toLocaleString()}명` : null },
    { label: bu.facts.hours, value: c.hours != null ? `${c.hours}시간` : null },
    { label: bu.facts.certificates, value: c.certificates.join(", ") || null },
  ].filter((f): f is { label: string; value: string } => Boolean(f.value))
}

/** 운영 사례 카드: 대표 사진, 대학·회차, 기간, 사업·유형, 대상·인원 */
export function CohortCard({ item: c }: { item: BootcampCohort }) {
  const period = formatPeriod(c.periodStart, c.periodEnd)
  const who = [c.targetGroup, c.participants != null ? `${c.participants.toLocaleString()}명` : null]
    .filter(Boolean)
    .join(" · ")
  return (
    <Link
      href={cohortHref(c.slug)}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border bg-white transition hover:border-brand/40 hover:shadow-md"
    >
      <div className="relative aspect-[16/10] bg-muted">
        {c.photos[0] ? (
          <Image
            src={c.photos[0]}
            alt={`${c.university} 교육 현장`}
            fill
            unoptimized
            className="object-cover transition duration-300 group-hover:scale-[1.02]"
          />
        ) : (
          <span className="flex size-full items-center justify-center text-muted-foreground/50">
            <GraduationCap className="size-10" />
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap gap-1.5">
          {c.picks.map((p) => (
            <Badge key={p} className="border-0 bg-brand-soft text-brand">
              {bootcampPickLabel(p)}
            </Badge>
          ))}
        </div>
        <h3 className="mt-3 text-lg font-bold">{c.university}</h3>
        <p className="text-sm text-muted-foreground">{c.term}</p>
        <ul className="mt-4 space-y-1.5 text-sm text-foreground/80">
          {period && (
            <li className="flex items-center gap-2">
              <CalendarDays className="size-4 shrink-0 text-muted-foreground" /> {period}
            </li>
          )}
          {who && (
            <li className="flex items-center gap-2">
              <Users className="size-4 shrink-0 text-muted-foreground" /> {who}
            </li>
          )}
        </ul>
        <span className="mt-auto inline-flex items-center gap-1 pt-5 text-sm font-semibold text-brand">
          자세히 보기 <ArrowUpRight className="size-4" />
        </span>
      </div>
    </Link>
  )
}
