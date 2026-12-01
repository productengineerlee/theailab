"use client"

import Image from "next/image"
import { useState } from "react"
import { Award, Briefcase, Presentation } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { DraftBadge } from "@/components/site/DraftBadge"
import { EXPERT_AREA_LABEL, type Expert, type ExpertArea } from "@/lib/types"
import { cn } from "@/lib/utils"

/** 사진이 없으면 이름 첫 글자로 대신 보여 줍니다. */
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

interface ExpertBrowserProps {
  experts: Expert[]
  /** 상단에 전체 / AI 교육 / AX 필터를 보여 줄지 */
  showFilter?: boolean
}

/** 전문가 카드 목록. 카드를 누르면 약력·경력 상세 창이 열립니다. */
export function ExpertBrowser({ experts, showFilter }: ExpertBrowserProps) {
  const [area, setArea] = useState<ExpertArea | "all">("all")
  const [selected, setSelected] = useState<Expert | null>(null)

  const list = area === "all" ? experts : experts.filter((e) => e.areas.includes(area))
  const filters: { value: ExpertArea | "all"; label: string }[] = [
    { value: "all", label: "전체" },
    { value: "education", label: EXPERT_AREA_LABEL.education },
    { value: "ax", label: EXPERT_AREA_LABEL.ax },
  ]

  return (
    <div>
      {showFilter && (
        <div className="mb-8 flex flex-wrap gap-2">
          {filters.map((f) => (
            <button
              key={f.value}
              type="button"
              aria-pressed={area === f.value}
              onClick={() => setArea(f.value)}
              className={cn(
                "rounded-full border px-4 py-1.5 text-sm transition",
                area === f.value ? "border-primary bg-primary text-primary-foreground" : "bg-white hover:border-primary/40",
              )}
            >
              {f.label}
            </button>
          ))}
        </div>
      )}

      <ul className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {list.map((e) => (
          <li key={e.id}>
            <button
              type="button"
              onClick={() => setSelected(e)}
              className="group flex h-full w-full flex-col rounded-2xl border bg-white p-3 text-left transition hover:border-brand/40 hover:shadow-md md:p-4"
            >
              <ExpertAvatar expert={e} />
              <div className="mt-4 flex flex-wrap items-center gap-1.5">
                {e.areas.map((a) => (
                  <Badge key={a} className="border-0 bg-brand-soft text-brand">
                    {EXPERT_AREA_LABEL[a]}
                  </Badge>
                ))}
                <DraftBadge when={e.isSample} label="예시" />
              </div>
              <p className="mt-2 text-lg font-bold">{e.name}</p>
              <p className="text-sm font-medium text-muted-foreground">{e.title}</p>
              <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">{e.summary}</p>
              <span className="mt-auto pt-3 text-sm font-semibold text-brand group-hover:underline">약력 보기</span>
            </button>
          </li>
        ))}
      </ul>
      {list.length === 0 && (
        <p className="rounded-xl border py-16 text-center text-muted-foreground">해당 분야의 전문가가 아직 없습니다.</p>
      )}

      <Dialog open={selected != null} onOpenChange={(o) => !o && setSelected(null)}>
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
          {selected && (
            <div className="grid gap-6 sm:grid-cols-[11rem_1fr]">
              <ExpertAvatar expert={selected} className="max-sm:max-w-40" />
              <div>
                <DialogHeader className="text-left">
                  <div className="flex flex-wrap gap-1.5">
                    {selected.areas.map((a) => (
                      <Badge key={a} className="border-0 bg-brand-soft text-brand">
                        {EXPERT_AREA_LABEL[a]}
                      </Badge>
                    ))}
                  </div>
                  <DialogTitle className="mt-1 text-2xl">{selected.name}</DialogTitle>
                  <p className="text-sm font-medium text-muted-foreground">{selected.title}</p>
                  <DialogDescription className="pt-2 text-base leading-relaxed text-foreground">
                    {selected.summary}
                  </DialogDescription>
                </DialogHeader>
                {selected.tags.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {selected.tags.map((t) => (
                      <Badge key={t} variant="outline">
                        #{t}
                      </Badge>
                    ))}
                  </div>
                )}
                <div className="mt-6 space-y-5 border-t pt-5">
                  <DetailList icon={Award} title="약력" items={selected.profile} />
                  <DetailList icon={Briefcase} title="주요 경력" items={selected.career} />
                  <DetailList icon={Presentation} title="대표 강의·프로젝트" items={selected.highlights} />
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
