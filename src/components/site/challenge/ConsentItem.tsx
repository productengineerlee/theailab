"use client"

import { useId, useState } from "react"
import { ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"

interface ConsentItemProps {
  name: string
  /** 필수 또는 선택 */
  badge: string
  label: string
  /** 늘 보이는 핵심 내용 */
  summary: readonly string[]
  /** 펼쳐야 보이는 세부 내용. 비어 있으면 펼치기 버튼이 없습니다. */
  details: readonly string[]
  more: string
  less: string
  error?: string
  /** 제출 결과. 바뀔 때마다 오류가 있는 항목을 펼칩니다. */
  attempt: unknown
}

/** 개인정보 동의 한 항목. 펼치려다 동의되지 않게 체크박스와 펼치기 버튼을 나눕니다. */
export function ConsentItem({ name, badge, label, summary, details, more, less, error, attempt }: ConsentItemProps) {
  const id = useId()
  const [open, setOpen] = useState(false)
  const [seen, setSeen] = useState(attempt)
  if (attempt !== seen) {
    setSeen(attempt)
    if (error) setOpen(true)
  }

  return (
    <div className={cn("relative p-4", error && "bg-destructive/5")}>
      <label className={cn("flex cursor-pointer items-start gap-3", details.length > 0 && "sm:pr-28")}>
        <input type="checkbox" name={name} aria-invalid={!!error} aria-describedby={cn(`${id}-summary`, error && `${id}-error`)} className="mt-1 size-4 shrink-0 accent-brand" />
        <span className="leading-relaxed">
          <strong className="font-semibold">[{badge}]</strong> {label}
        </span>
      </label>
      <ul id={`${id}-summary`} className="mt-2 space-y-1 pl-7 text-sm leading-relaxed text-muted-foreground">
        {summary.map((x) => (
          <li key={x}>· {x}</li>
        ))}
      </ul>
      {details.length > 0 && (
        // 좁은 화면에서는 동의 문구가 좁아지지 않게 핵심 내용 아래에, 넓은 화면에서는 오른쪽 위에 둡니다.
        <button
          type="button"
          aria-expanded={open}
          aria-controls={`${id}-details`}
          aria-label={`${label} ${open ? less : more}`}
          onClick={() => setOpen(!open)}
          className="mt-1 ml-7 flex cursor-pointer items-center gap-1 rounded-md py-1.5 text-sm font-medium text-brand outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 sm:absolute sm:top-3 sm:right-4 sm:m-0"
        >
          {open ? less : more} <ChevronDown className={cn("size-4 transition-transform", open && "rotate-180")} />
        </button>
      )}
      {details.length > 0 && (
        <ul id={`${id}-details`} hidden={!open} className="mt-1 ml-7 space-y-1 rounded-lg bg-muted/60 p-3 text-sm leading-relaxed text-muted-foreground sm:mt-3">
          {details.map((x) => (
            <li key={x}>· {x}</li>
          ))}
        </ul>
      )}
      {error && (
        <p id={`${id}-error`} className="mt-2 pl-7 text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  )
}
