"use client"

import Link from "next/link"
import { useState } from "react"
import { DraftBadge } from "@/components/site/DraftBadge"
import { ExpertAreaBadges, ExpertAvatar } from "@/components/site/expertParts"
import { EXPERT_AREA_LABEL, type Expert, type ExpertArea } from "@/lib/types"
import { cn } from "@/lib/utils"

interface ExpertBrowserProps {
  experts: Expert[]
  /** 상단에 전체 / AI 교육 / AX 필터를 보여 줄지 */
  showFilter?: boolean
}

/** 전문가 카드 목록. 카드를 누르면 전문가별 상세 페이지(/experts/[slug])로 이동합니다. */
export function ExpertBrowser({ experts, showFilter }: ExpertBrowserProps) {
  const [area, setArea] = useState<ExpertArea | "all">("all")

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
            <Link
              href={`/experts/${e.slug}`}
              className="group flex h-full w-full flex-col rounded-2xl border bg-white p-3 text-left transition hover:border-brand/40 hover:shadow-md md:p-4"
            >
              <ExpertAvatar expert={e} />
              <div className="mt-4 flex flex-wrap items-center gap-1.5">
                <ExpertAreaBadges expert={e} />
                <DraftBadge when={e.isSample} label="예시" />
              </div>
              <p className="mt-2 text-lg font-bold">{e.name}</p>
              <p className="text-sm font-medium text-muted-foreground">{e.title}</p>
              <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">{e.summary}</p>
              <span className="mt-auto pt-3 text-sm font-semibold text-brand group-hover:underline">약력 보기</span>
            </Link>
          </li>
        ))}
      </ul>
      {list.length === 0 && (
        <p className="rounded-xl border py-16 text-center text-muted-foreground">해당 분야의 전문가가 아직 없습니다.</p>
      )}
    </div>
  )
}
