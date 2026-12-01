import Link from "next/link"
import { ArrowUpRight, CalendarDays, Clock, Users } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { DraftBadge } from "@/components/site/DraftBadge"
import { CASE_TYPE_LABEL, CLIENT_TYPE_LABEL, type CaseStudy } from "@/lib/types"
import { cn } from "@/lib/utils"

export function formatPeriod(start: string | null, end: string | null) {
  const fmt = (d: string) => d.slice(0, 7).replace("-", ".")
  if (start && end) return fmt(start) === fmt(end) ? fmt(start) : `${fmt(start)} ~ ${fmt(end)}`
  return start ? fmt(start) : end ? fmt(end) : null
}

const typeStyle: Record<CaseStudy["caseType"], string> = {
  education: "bg-secondary text-secondary-foreground",
  education_ax: "bg-brand-soft text-brand",
  ax_build: "bg-primary text-primary-foreground",
}

export function CaseCard({ item }: { item: CaseStudy }) {
  const period = formatPeriod(item.periodStart, item.periodEnd)
  const body = (
    <>
      <div className="flex flex-wrap items-center gap-2">
        <Badge className={cn("border-0", typeStyle[item.caseType])}>{CASE_TYPE_LABEL[item.caseType]}</Badge>
        <Badge variant="outline">{CLIENT_TYPE_LABEL[item.clientType]}</Badge>
        <DraftBadge when={item.isSample} label="예시" />
      </div>
      <p className="mt-4 text-sm font-medium text-muted-foreground">{item.clientName}</p>
      <h3 className="mt-1 text-lg leading-snug font-bold">{item.title}</h3>
      <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">{item.summary}</p>
      <div className="mt-auto flex flex-wrap gap-x-4 gap-y-1 pt-5 text-xs text-muted-foreground">
        {period && (
          <span className="flex items-center gap-1">
            <CalendarDays className="size-3.5" /> {period}
          </span>
        )}
        {item.participants != null && (
          <span className="flex items-center gap-1">
            <Users className="size-3.5" /> {item.participants.toLocaleString()}명
          </span>
        )}
        {item.hours != null && (
          <span className="flex items-center gap-1">
            <Clock className="size-3.5" /> {item.hours}시간
          </span>
        )}
      </div>
    </>
  )

  const cls = "group relative flex h-full flex-col rounded-xl border bg-white p-6 transition"
  if (!item.hasDetailPage) return <div className={cls}>{body}</div>

  return (
    <Link href={`/references/${item.slug}`} className={cn(cls, "hover:border-brand/40 hover:shadow-md")}>
      {body}
      <ArrowUpRight className="absolute top-6 right-6 size-5 text-muted-foreground transition group-hover:text-brand" />
    </Link>
  )
}
