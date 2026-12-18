import { Suspense } from "react"
import Link from "next/link"
import { AdminLoading, AdminPageHeader } from "@/components/admin/AdminPageHeader"
import { InquiryStatusBadge } from "@/components/admin/InquiryStatusBadge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { requireAdmin } from "@/lib/admin"
import { toInquiry } from "@/lib/mappers"
import { bootcampPickLabel, challengeFormatLabel, CLIENT_TYPE_LABEL, INQUIRY_STATUS_LABEL, INQUIRY_TYPE_LABEL, type InquiryStatus } from "@/lib/types"
import { cn } from "@/lib/utils"

type SP = PageProps<"/admin/inquiries">["searchParams"]

async function InquiryList({ searchParams }: { searchParams: SP }) {
  const { status, kind } = await searchParams
  const filter = typeof status === "string" && status in INQUIRY_STATUS_LABEL ? (status as InquiryStatus) : null
  const kindFilter = kind === "bootcamp" || kind === "challenge" || kind === "site" ? kind : null
  const { supabase } = await requireAdmin()

  let query = supabase.from("inquiries").select("*").order("created_at", { ascending: false }).limit(200)
  if (filter) query = query.eq("status", filter)
  if (kindFilter === "bootcamp") query = query.eq("inquiry_type", "bootcamp")
  if (kindFilter === "challenge") query = query.eq("inquiry_type", "challenge")
  if (kindFilter === "site") query = query.not("inquiry_type", "in", "(bootcamp,challenge)")
  const { data, error } = await query
  const items = (data ?? []).map(toInquiry)

  const tabs: { value: InquiryStatus | null; label: string }[] = [
    { value: null, label: "전체" },
    ...(Object.keys(INQUIRY_STATUS_LABEL) as InquiryStatus[]).map((s) => ({
      value: s,
      label: INQUIRY_STATUS_LABEL[s],
    })),
  ]

  const kinds: { value: "bootcamp" | "challenge" | "site" | null; label: string }[] = [
    { value: null, label: "모든 상담" },
    { value: "bootcamp", label: "부트캠프" },
    { value: "challenge", label: "AI 챌린지" },
    { value: "site", label: "교육·AX" },
  ]
  const href = (k: string | null, st: string | null) => {
    const q = new URLSearchParams()
    if (k) q.set("kind", k)
    if (st) q.set("status", st)
    return q.size ? `/admin/inquiries?${q}` : "/admin/inquiries"
  }

  return (
    <>
      <div className="mb-3 flex flex-wrap gap-2">
        {kinds.map((k) => (
          <Link
            key={k.label}
            href={href(k.value, filter)}
            className={cn(
              "rounded-lg border px-3 py-1.5 text-sm font-medium",
              kindFilter === k.value ? "border-brand bg-brand-soft text-brand" : "bg-white text-muted-foreground",
            )}
          >
            {k.label}
          </Link>
        ))}
      </div>
      <div className="mb-4 flex flex-wrap gap-2">
        {tabs.map((t) => (
          <Link
            key={t.label}
            href={href(kindFilter, t.value)}
            className={cn(
              "rounded-full border px-3 py-1 text-sm",
              filter === t.value ? "border-primary bg-primary text-primary-foreground" : "bg-white",
            )}
          >
            {t.label}
          </Link>
        ))}
      </div>
      {error && <p className="mb-4 text-sm text-destructive">{error.message}</p>}
      <div className="rounded-xl border bg-white">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-20">상태</TableHead>
              <TableHead>회사·기관</TableHead>
              <TableHead>담당자</TableHead>
              <TableHead>문의 유형</TableHead>
              <TableHead>고객 유형</TableHead>
              <TableHead className="text-right">접수일</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.length === 0 && (
              <TableRow>
                <TableCell colSpan={6} className="py-12 text-center text-muted-foreground">
                  상담 요청이 없습니다.
                </TableCell>
              </TableRow>
            )}
            {items.map((q) => (
              <TableRow key={q.id} className="relative">
                <TableCell>
                  <InquiryStatusBadge status={q.status} />
                </TableCell>
                <TableCell className="font-medium">
                  <Link href={`/admin/inquiries/${q.id}`} className="after:absolute after:inset-0">
                    {q.organization}
                  </Link>
                </TableCell>
                <TableCell>{q.name}</TableCell>
                <TableCell>
                  {INQUIRY_TYPE_LABEL[q.inquiryType]}
                  {q.bootcampPicks.length > 0 && (
                    <span className="mt-0.5 block text-xs text-muted-foreground">
                      {q.bootcampPicks.map(bootcampPickLabel).join(", ")}
                    </span>
                  )}
                  {q.challengeFormats.length > 0 && (
                    <span className="mt-0.5 block text-xs text-muted-foreground">
                      {q.challengeFormats.map(challengeFormatLabel).join(", ")}
                    </span>
                  )}
                </TableCell>
                <TableCell>{CLIENT_TYPE_LABEL[q.clientType]}</TableCell>
                <TableCell className="text-right text-muted-foreground">
                  {new Date(q.createdAt).toLocaleDateString("ko-KR")}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </>
  )
}

export default function AdminInquiriesPage({ searchParams }: PageProps<"/admin/inquiries">) {
  return (
    <>
      <AdminPageHeader title="상담 관리" description="사이트에서 접수된 교육·AX 상담, 부트캠프 상담, AI 챌린지 상담 요청입니다." />
      <Suspense fallback={<AdminLoading />}>
        <InquiryList searchParams={searchParams} />
      </Suspense>
    </>
  )
}
