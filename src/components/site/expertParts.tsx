import Image from "next/image"
import { Award, Briefcase, Presentation } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { EXPERT_AREA_LABEL, type Expert } from "@/lib/types"
import { cn } from "@/lib/utils"

/** 사진이 없으면 이름 뒤 두 글자로 대신 보여 줍니다. */
export function ExpertAvatar({ expert, className }: { expert: Expert; className?: string }) {
  if (expert.photoUrl) {
    return (
      <Image
        src={expert.photoUrl}
        alt={`${expert.name} 사진`}
        width={480}
        height={600}
        unoptimized
        className={cn("aspect-[4/5] w-full rounded-xl bg-muted object-cover", className)}
      />
    )
  }
  return (
    <div
      aria-hidden
      className={cn(
        "flex aspect-[4/5] w-full items-center justify-center rounded-xl bg-gradient-to-br from-brand-soft to-muted text-4xl font-bold text-brand/60",
        className,
      )}
    >
      {expert.name.slice(-2).trim()}
    </div>
  )
}

/** 분야 배지 (AI 교육 / AX) */
export function ExpertAreaBadges({ expert }: { expert: Expert }) {
  return (
    <>
      {expert.areas.map((a) => (
        <Badge key={a} className="border-0 bg-brand-soft text-brand">
          {EXPERT_AREA_LABEL[a]}
        </Badge>
      ))}
    </>
  )
}

function DetailList({ icon: Icon, title, items }: { icon: typeof Award; title: string; items: string[] }) {
  if (items.length === 0) return null
  return (
    <div>
      <p className="mb-2 flex items-center gap-1.5 text-sm font-semibold">
        <Icon className="size-4 text-brand" /> {title}
      </p>
      <ul className="space-y-1.5 text-sm text-muted-foreground">
        {items.map((it) => (
          <li key={it} className="flex gap-2">
            <span className="mt-2 size-1 shrink-0 rounded-full bg-muted-foreground/60" />
            {it}
          </li>
        ))}
      </ul>
    </div>
  )
}

/** 태그 + 약력·주요 경력·대표 강의 (전문가 상세 페이지) */
export function ExpertDetails({ expert }: { expert: Expert }) {
  const hasLists = expert.profile.length + expert.career.length + expert.highlights.length > 0
  return (
    <>
      {expert.tags.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-1.5">
          {expert.tags.map((t) => (
            <Badge key={t} variant="outline">
              #{t}
            </Badge>
          ))}
        </div>
      )}
      {hasLists && (
        <div className="mt-6 space-y-5 border-t pt-5">
          <DetailList icon={Award} title="약력" items={expert.profile} />
          <DetailList icon={Briefcase} title="주요 경력" items={expert.career} />
          <DetailList icon={Presentation} title="대표 강의·프로젝트" items={expert.highlights} />
        </div>
      )}
    </>
  )
}
