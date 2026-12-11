import { Suspense } from "react"
import Link from "next/link"
import { Download } from "lucide-react"
import { AdminLoading, AdminPageHeader } from "@/components/admin/AdminPageHeader"
import { PartnerStatusBadge } from "@/components/admin/PartnerStatusBadge"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { bootcampPartner } from "@/content/site"
import { requireAdmin } from "@/lib/admin"
import { toPartnerApplication } from "@/lib/mappers"
import { wayLabel } from "@/lib/partner"
import { PARTNER_STATUS_LABEL, type PartnerStatus, type PartnerWay } from "@/lib/types"
import { cn } from "@/lib/utils"

type SP = PageProps<"/admin/partners">["searchParams"]

const WAYS = bootcampPartner.ways.map((w) => w.value as PartnerWay)

function FilterTabs({
  label,
  tabs,
  current,
  href,
}: {
  label: string
  tabs: { value: string | null; label: string }[]
  current: string | null
  href: (v: string | null) => string
}) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="w-16 text-sm text-muted-foreground">{label}</span>
      {tabs.map((t) => (
        <Link
          key={t.label}
          href={href(t.value)}
          className={cn(
            "rounded-full border px-3 py-1 text-sm",
            current === t.value ? "border-primary bg-primary text-primary-foreground" : "bg-white",
          )}
        >
          {t.label}
        </Link>
      ))}
    </div>
  )
}

async function PartnerList({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams
  const status = typeof sp.status === "string" && sp.status in PARTNER_STATUS_LABEL ? (sp.status as PartnerStatus) : null
  const way = typeof sp.way === "string" && WAYS.includes(sp.way as PartnerWay) ? (sp.way as PartnerWay) : null
  const { supabase } = await requireAdmin()

  let query = supabase.from("partner_applications").select("*").order("created_at", { ascending: false }).limit(500)
  if (status) query = query.eq("status", status)
  if (way) query = query.contains("participation", [way])
  const { data, error } = await query
  const items = (data ?? []).map(toPartnerApplication)

  const qs = (next: { status?: string | null; way?: string | null }) => {
    const p = new URLSearchParams()
    const s = next.status !== undefined ? next.status : status
    const w = next.way !== undefined ? next.way : way
    if (s) p.set("status", s)
    if (w) p.set("way", w)
    const str = p.toString()
    return str ? `/admin/partners?${str}` : "/admin/partners"
  }

  const internCount = items.filter((i) => i.participation.includes("intern")).length
  const problemCount = items.reduce((n, i) => n + i.problems.length, 0)

  return (
    <>
      <div className="mb-4 space-y-2">
        <FilterTabs
          label="참여 방식"
          current={way}
          href={(v) => qs({ way: v })}
          tabs={[{ value: null, label: "전체" }, ...WAYS.map((w) => ({ value: w, label: wayLabel(w) }))]}
        />
        <FilterTabs
          label="상태"
          current={status}
          href={(v) => qs({ status: v })}
          tabs={[
            { value: null, label: "전체" },
            ...(Object.keys(PARTNER_STATUS_LABEL) as PartnerStatus[]).map((s) => ({ value: s, label: PARTNER_STATUS_LABEL[s] })),
          ]}
        />
      </div>
      <p className="mb-3 text-sm text-muted-foreground">
        {items.length}곳 · 인턴 수용 {internCount}곳 · 제시 문제 {problemCount}건
      </p>
      {error && <p className="mb-4 text-sm text-destructive">{error.message}</p>}
      <div className="rounded-xl border bg-white">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-24">상태</TableHead>
              <TableHead>기업·기관</TableHead>
              <TableHead>소재지</TableHead>
              <TableHead>참여 방식</TableHead>
              <TableHead>인턴 인원</TableHead>
              <TableHead>문제</TableHead>
              <TableHead className="text-right">접수일</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.length === 0 && (
              <TableRow>
                <TableCell colSpan={7} className="py-12 text-center text-muted-foreground">
                  참여 신청이 없습니다.
                </TableCell>
              </TableRow>
            )}
            {items.map((p) => (
              <TableRow key={p.id} className="relative">
                <TableCell>
                  <PartnerStatusBadge status={p.status} />
                </TableCell>
                <TableCell className="font-medium">
                  <Link href={`/admin/partners/${p.id}`} className="after:absolute after:inset-0">
                    {p.orgName}
                  </Link>
                </TableCell>
                <TableCell>{p.region}</TableCell>
                <TableCell>
                  <div className="flex flex-wrap gap-1">
                    {p.participation.map((w) => (
                      <Badge key={w} variant="outline">
                        {wayLabel(w)}
                      </Badge>
                    ))}
                  </div>
                </TableCell>
                <TableCell>{p.intern?.headcount || "-"}</TableCell>
                <TableCell>{p.problems.length > 0 ? `${p.problems.length}건` : "-"}</TableCell>
                <TableCell className="text-right text-muted-foreground">
                  {new Date(p.createdAt).toLocaleDateString("ko-KR")}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </>
  )
}

export default function AdminPartnersPage({ searchParams }: PageProps<"/admin/partners">) {
  return (
    <>
      <AdminPageHeader
        title="부트캠프 참여 기업"
        description="부트캠프 인턴 수용·문제 제시 등 기업·기관 참여 신청입니다."
        actions={
          <Button asChild variant="outline">
            <a href="/admin/partners/export" download>
              <Download /> 엑셀(CSV) 내려받기
            </a>
          </Button>
        }
      />
      <Suspense fallback={<AdminLoading />}>
        <PartnerList searchParams={searchParams} />
      </Suspense>
    </>
  )
}
