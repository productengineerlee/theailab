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
    <div className="flex flex-wrap items-center gap-2">
      <span className="mr-1 w-14 text-sm font-semibold text-muted-foreground">{label}</span>
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          aria-pressed={value === o.value}
          onClick={() => onChange(o.value)}
          className={cn(
            "rounded-full border px-3.5 py-1.5 text-sm transition",
            value === o.value ? "border-primary bg-primary text-primary-foreground" : "bg-white hover:border-primary/40",
          )}
        >
          {o.label}
        </button>
      ))}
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
      <div className="space-y-3 rounded-xl border bg-muted/40 p-5">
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

      <p className="mt-6 text-sm text-muted-foreground">
        총 <strong className="text-foreground">{filtered.length}</strong>건
      </p>

      {filtered.length > 0 ? (
        <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((c) => (
            <CaseCard key={c.id} item={c} />
          ))}
        </div>
      ) : (
        <p className="mt-4 rounded-xl border py-16 text-center text-muted-foreground">조건에 맞는 레퍼런스가 없습니다.</p>
      )}
    </div>
  )
}
