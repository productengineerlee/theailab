import { Suspense } from "react"
import Link from "next/link"
import { Plus } from "lucide-react"
import { AdminLoading, AdminPageHeader } from "@/components/admin/AdminPageHeader"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { requireAdmin } from "@/lib/admin"
import { toPress } from "@/lib/mappers"

async function PressList() {
  const { supabase } = await requireAdmin()
  const { data, error } = await supabase
    .from("press")
    .select("*")
    .order("published_at", { ascending: false, nullsFirst: false })
    .order("sort_order", { ascending: true })
  const items = (data ?? []).map(toPress)

  return (
    <>
      {error && <p className="mb-4 text-sm text-destructive">{error.message}</p>}
      <div className="rounded-xl border bg-white">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-28">보도일</TableHead>
              <TableHead className="w-32">매체</TableHead>
              <TableHead>기사 제목</TableHead>
              <TableHead className="text-right">공개</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.length === 0 && (
              <TableRow>
                <TableCell colSpan={4} className="py-12 text-center text-muted-foreground">
                  등록된 기사가 없습니다. 오른쪽 위 버튼으로 추가하세요.
                </TableCell>
              </TableRow>
            )}
            {items.map((p) => (
              <TableRow key={p.id} className="relative">
                <TableCell className="text-muted-foreground">{p.publishedAt ?? "-"}</TableCell>
                <TableCell>{p.outlet}</TableCell>
                <TableCell className="font-medium">
                  <Link href={`/admin/press/${p.id}`} className="after:absolute after:inset-0">
                    {p.title}
                  </Link>
                </TableCell>
                <TableCell className="text-right">
                  {p.isPublished ? (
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

export default function AdminPressPage() {
  return (
    <>
      <AdminPageHeader
        title="언론 보도"
        description="회사가 소개된 기사를 관리합니다. 공개로 설정한 기사만 언론 보도 페이지와 회사소개에 보입니다."
        actions={
          <Button asChild>
            <Link href="/admin/press/new">
              <Plus /> 새 기사
            </Link>
          </Button>
        }
      />
      <Suspense fallback={<AdminLoading />}>
        <PressList />
      </Suspense>
    </>
  )
}
