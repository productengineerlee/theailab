import Link from "next/link"
import { CalendarClock, ChevronRight, MapPin } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { formatDate } from "@/components/site/PressCard"
import { EMPLOYMENT_TYPE_LABEL, type JobPosting } from "@/lib/types"
import { cn } from "@/lib/utils"

/** 마감일이 없으면 상시 채용 */
export function deadlineLabel(job: JobPosting) {
  if (!job.isOpen) return "마감"
  return job.deadline ? `${formatDate(job.deadline)} 마감` : "상시 채용"
}

export function JobStatusBadge({ job }: { job: JobPosting }) {
  return job.isOpen ? (
    <Badge className="border-0 bg-brand-soft text-brand">모집 중</Badge>
  ) : (
    <Badge variant="outline" className="text-muted-foreground">
      마감
    </Badge>
  )
}

/** 채용 공고 목록. 한 줄에 공고 하나, 누르면 상세 페이지로 이동합니다. */
export function JobList({ jobs }: { jobs: JobPosting[] }) {
  return (
    <ul className="divide-y overflow-hidden rounded-2xl border bg-white">
      {jobs.map((j) => (
        <li key={j.id}>
          <Link
            href={`/careers/${j.slug}`}
            className={cn("group flex items-center gap-4 p-5 transition hover:bg-muted/40 md:p-6", !j.isOpen && "opacity-60")}
          >
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-1.5">
                <JobStatusBadge job={j} />
                <Badge variant="outline">{EMPLOYMENT_TYPE_LABEL[j.employmentType]}</Badge>
              </div>
              <h3 className="mt-2 text-lg font-bold group-hover:text-brand md:text-xl">{j.title}</h3>
              <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-muted-foreground">{j.summary}</p>
              <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
                {j.location && (
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="size-3.5" /> {j.location}
                  </span>
                )}
                <span className="inline-flex items-center gap-1">
                  <CalendarClock className="size-3.5" /> {deadlineLabel(j)}
                </span>
              </p>
            </div>
            <ChevronRight className="size-5 shrink-0 text-muted-foreground transition group-hover:translate-x-0.5 group-hover:text-brand" />
          </Link>
        </li>
      ))}
    </ul>
  )
}
