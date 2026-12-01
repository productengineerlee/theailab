"use client"

import Link from "next/link"
import { useMemo, useState } from "react"
import { ArrowRight, Rocket } from "lucide-react"
import { Button } from "@/components/ui/button"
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
      ) : caseType === "ax_build" ? (
        <div className="mt-4 flex flex-col items-center rounded-2xl border-2 border-dashed border-brand/30 bg-brand-soft/50 px-6 py-14 text-center">
          <Rocket className="size-10 text-brand" />
          <p className="mt-4 text-xl font-bold">첫 AX 구축 사례를 함께 만들 파트너를 찾습니다</p>
          <p className="mt-2 max-w-lg text-muted-foreground">
            교육으로 발굴한 과제를 실제 업무 시스템으로 구축하는 파일럿을 함께할 조직을 모집하고 있습니다.
          </p>
          <Button asChild className="mt-6">
            <Link href="/contact?type=ax&pilot=1">
              파일럿 파트너 신청 <ArrowRight />
            </Link>
          </Button>
        </div>
      ) : (
        <p className="mt-4 rounded-xl border py-16 text-center text-muted-foreground">조건에 맞는 레퍼런스가 없습니다.</p>
      )}
    </div>
  )
}
