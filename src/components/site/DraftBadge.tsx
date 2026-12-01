import { cn } from "@/lib/utils"

const show = process.env.NEXT_PUBLIC_SHOW_DRAFT_MARKS !== "false"

interface DraftBadgeProps {
  /** 임시 문구 여부. false면 아무것도 표시하지 않습니다. */
  when?: boolean
  label?: string
  className?: string
}

/** 확정 전 임시 문구·예시 데이터임을 표시하는 작은 배지 */
export function DraftBadge({ when = true, label = "임시 문구", className }: DraftBadgeProps) {
  if (!show || !when) return null
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-dashed border-amber-400 bg-amber-50 px-2 py-0.5 align-middle text-[11px] font-medium text-amber-700",
        className,
      )}
    >
      {label}
    </span>
  )
}
