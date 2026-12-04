"use client"

import { useMemo, useState } from "react"
import { CaseCard } from "@/components/site/CaseCard"
import {
  CASE_TYPE_LABEL,
  CLIENT_TYPE_LABEL,
  type CaseStudy,
  type CaseType,
  type ClientType,
} from "@/lib/types"
import { cn } from "@/lib/utils"

type Filter<T extends string> = T | "all"

function Chips<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string
  value: Filter<T>
  options: { value: Filter<T>; label: string }[]
  onChange: (v: Filter<T>) => void
}) {
  return (
    <div role="group" aria-label={`${label} 필터`} className="flex items-center gap-3">
      <span className="w-9 shrink-0 text-sm font-semibold">{label}</span>
      <div className="flex flex-wrap gap-1.5">
        {options.map((o) => (
          <button
            key={o.value}
            type="button"
            aria-pressed={value === o.value}
            onClick={() => onChange(o.value)}
            className={cn(
              "rounded-full px-3.5 py-1.5 text-sm font-medium transition",
              value === o.value
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground hover:bg-brand-soft hover:text-brand",
            )}
          >
            {o.label}
          </button>
        ))}
      </div>
    </div>
  )
}

export function ReferenceBrowser({ cases }: { cases: CaseStudy[] }) {
  const [caseType, setCaseType] = useState<Filter<CaseType>>("all")
  const [clientType, setClientType] = useState<Filter<ClientType>>("all")
  const [year, setYear] = useState<string>("all")

  const years = useMemo(() => {
    const set = new Set(cases.map((c) => (c.periodStart ?? c.periodEnd ?? "").slice(0, 4)).filter(Boolean))
    return [...set].sort().reverse()
  }, [cases])

  const filtered = cases.filter(
    (c) =>
      (caseType === "all" || c.caseType === caseType) &&
      (clientType === "all" || c.clientType === clientType) &&
      (year === "all" || (c.periodStart ?? c.periodEnd ?? "").startsWith(year)),
  )

  return (
    <div>
      {/* 필터: 박스 대신 위아래 선만 두고, 건수는 오른쪽에 */}
      <div className="flex flex-col gap-4 border-y py-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-col gap-3 lg:flex-row lg:flex-wrap lg:items-center lg:gap-x-10">
          <Chips
            label="유형"
            value={caseType}
            onChange={setCaseType}
            options={[
              { value: "all", label: "전체" },
              ...(Object.keys(CASE_TYPE_LABEL) as CaseType[]).map((k) => ({ value: k, label: CASE_TYPE_LABEL[k] })),
            ]}
          />
          <Chips
            label="고객"
            value={clientType}
            onChange={setClientType}
            options={[
              { value: "all", label: "전체" },
              ...(["company", "university", "public"] as ClientType[]).map((k) => ({
                value: k,
                label: CLIENT_TYPE_LABEL[k],
              })),
            ]}
          />
          {years.length > 1 && (
            <Chips
              label="연도"
              value={year}
              onChange={setYear}
              options={[{ value: "all", label: "전체" }, ...years.map((y) => ({ value: y, label: y }))]}
            />
          )}
        </div>
        <p className="shrink-0 text-sm text-muted-foreground" aria-live="polite">
          총 <strong className="text-base text-foreground">{filtered.length}</strong>건
        </p>
      </div>

      {filtered.length > 0 ? (
        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((c) => (
            <CaseCard key={c.id} item={c} />
          ))}
        </div>
      ) : (
        <p className="mt-8 rounded-xl border py-16 text-center text-muted-foreground">조건에 맞는 레퍼런스가 없습니다.</p>
      )}
    </div>
  )
}
