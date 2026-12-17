import { Suspense } from "react"
import Image from "next/image"
import Link from "next/link"
import { ImageOff, Plus } from "lucide-react"
import { AdminLoading, AdminPageHeader } from "@/components/admin/AdminPageHeader"
import { formatPeriod } from "@/components/site/CaseCard"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { requireAdmin } from "@/lib/admin"
import { toBootcampCohort } from "@/lib/mappers"
import { bootcampPickLabel } from "@/lib/types"

async function CohortList() {
  const { supabase } = await requireAdmin()
  const { data, error } = await supabase
    .from("bootcamp_cohorts")
    .select("*")
    .order("sort_order", { ascending: true })
    .order("period_start", { ascending: false, nullsFirst: false })
  const items = (data ?? []).map(toBootcampCohort)

  return (
    <>
      {error && <p className="mb-4 text-sm text-destructive">{error.message}</p>}
      <div className="rounded-xl border bg-white">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-16">순서</TableHead>
              <TableHead className="w-20">사진</TableHead>
              <TableHead>대학 · 회차</TableHead>
              <TableHead>기간</TableHead>
              <TableHead>사업·유형</TableHead>
              <TableHead className="text-right">공개</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.length === 0 && (
              <TableRow>
                <TableCell colSpan={6} className="py-12 text-center text-muted-foreground">
                  등록된 운영 사례가 없습니다. 오른쪽 위 버튼으로 대학·회차별로 추가하세요.
                </TableCell>
              </TableRow>
            )}
            {items.map((c) => (
              <TableRow key={c.id} className="relative">
                <TableCell className="text-muted-foreground">{c.sortOrder}</TableCell>
                <TableCell>
                  {c.photos[0] ? (
                    <Image
                      src={c.photos[0]}
                      alt=""
                      width={64}
                      height={48}
                      unoptimized
                      className="h-10 w-14 rounded object-cover"
                    />
                  ) : (
                    <span className="flex h-10 w-14 items-center justify-center rounded bg-muted">
                      <ImageOff className="size-4 text-muted-foreground" />
                    </span>
                  )}
                </TableCell>
                <TableCell className="font-medium">
                  <Link href={`/admin/bootcamp-cohorts/${c.id}`} className="after:absolute after:inset-0">
                    {c.university}
                  </Link>
                  <span className="ml-2 text-muted-foreground">{c.term}</span>
                </TableCell>
                <TableCell>{formatPeriod(c.periodStart, c.periodEnd) ?? "-"}</TableCell>
                <TableCell>{c.picks.map(bootcampPickLabel).join(", ") || "-"}</TableCell>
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

export default function AdminBootcampCohortsPage() {
  return (
    <>
      <AdminPageHeader
        title="참여대학 운영 사례"
        description="부트캠프 사이트의 참여대학 페이지에 보입니다. 대학·회차마다 한 건씩 등록하고, 공개로 설정한 것만 보입니다."
        actions={
          <Button asChild>
            <Link href="/admin/bootcamp-cohorts/new">
              <Plus /> 새 운영 사례
            </Link>
          </Button>
        }
      />
      <Suspense fallback={<AdminLoading />}>
        <CohortList />
      </Suspense>
    </>
  )
}
