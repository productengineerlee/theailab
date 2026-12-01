import { Suspense } from "react"
import Link from "next/link"
import { Plus } from "lucide-react"
import { AdminLoading, AdminPageHeader } from "@/components/admin/AdminPageHeader"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { formatPeriod } from "@/components/site/CaseCard"
import { requireAdmin } from "@/lib/admin"
import { toCase } from "@/lib/mappers"
import { CASE_TYPE_LABEL, CLIENT_TYPE_LABEL } from "@/lib/types"

async function CaseList() {
  const { supabase } = await requireAdmin()
  const { data, error } = await supabase
    .from("cases")
    .select("*")
    .order("sort_order", { ascending: true })
    .order("period_start", { ascending: false })
  const items = (data ?? []).map(toCase)

  return (
    <>
      {error && <p className="mb-4 text-sm text-destructive">{error.message}</p>}
      <div className="rounded-xl border bg-white">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-16">순서</TableHead>
              <TableHead>제목</TableHead>
              <TableHead>고객</TableHead>
              <TableHead>유형</TableHead>
              <TableHead>기간</TableHead>
              <TableHead className="text-right">공개</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.length === 0 && (
              <TableRow>
                <TableCell colSpan={6} className="py-12 text-center text-muted-foreground">
                  등록된 레퍼런스가 없습니다. 오른쪽 위 버튼으로 추가하세요.
                </TableCell>
              </TableRow>
            )}
            {items.map((c) => (
              <TableRow key={c.id} className="relative">
                <TableCell className="text-muted-foreground">{c.sortOrder}</TableCell>
                <TableCell className="font-medium">
                  <Link href={`/admin/cases/${c.id}`} className="after:absolute after:inset-0">
                    {c.title}
                  </Link>
                </TableCell>
                <TableCell>
                  {c.clientName}
                  <span className="ml-1 text-xs text-muted-foreground">({CLIENT_TYPE_LABEL[c.clientType]})</span>
                </TableCell>
                <TableCell>{CASE_TYPE_LABEL[c.caseType]}</TableCell>
                <TableCell className="text-muted-foreground">{formatPeriod(c.periodStart, c.periodEnd) ?? "-"}</TableCell>
                <TableCell className="text-right">
                  {c.isPublished ? (
                    <Badge className="border-0 bg-emerald-100 text-emerald-800">공개</Badge>
                  ) : (
                    <Badge variant="outline">비공개</Badge>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </>
  )
}

export default function AdminCasesPage() {
  return (
    <>
      <AdminPageHeader
        title="레퍼런스"
        description="교육 · 교육형 AX · AX 구축 실적을 관리합니다. 공개로 설정한 항목만 사이트에 보입니다."
        actions={
          <Button asChild>
            <Link href="/admin/cases/new">
              <Plus /> 새 레퍼런스
            </Link>
          </Button>
        }
      />
      <Suspense fallback={<AdminLoading />}>
        <CaseList />
      </Suspense>
    </>
  )
}
