import { Suspense } from "react"
import Link from "next/link"
import { Plus } from "lucide-react"
import { AdminLoading, AdminPageHeader } from "@/components/admin/AdminPageHeader"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { requireAdmin } from "@/lib/admin"
import { toShowcase } from "@/lib/mappers"
import { CLIENT_TYPE_LABEL } from "@/lib/types"

async function ShowcaseList() {
  const { supabase } = await requireAdmin()
  const { data, error } = await supabase.from("showcases").select("*").order("sort_order", { ascending: true })
  const items = (data ?? []).map(toShowcase)

  return (
    <>
      {error && <p className="mb-4 text-sm text-destructive">{error.message}</p>}
      <div className="rounded-xl border bg-white">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-16">순서</TableHead>
              <TableHead>에이전트 이름</TableHead>
              <TableHead>직무</TableHead>
              <TableHead>고객 유형</TableHead>
              <TableHead className="text-right">공개</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.length === 0 && (
              <TableRow>
                <TableCell colSpan={5} className="py-12 text-center text-muted-foreground">
                  등록된 결과물 예시가 없습니다.
                </TableCell>
              </TableRow>
            )}
            {items.map((s) => (
              <TableRow key={s.id} className="relative">
                <TableCell className="text-muted-foreground">{s.sortOrder}</TableCell>
                <TableCell className="font-medium">
                  <Link href={`/admin/showcases/${s.id}`} className="after:absolute after:inset-0">
                    {s.title}
                  </Link>
                </TableCell>
                <TableCell>{s.role}</TableCell>
                <TableCell>{CLIENT_TYPE_LABEL[s.clientType]}</TableCell>
                <TableCell className="text-right">
                  {s.isPublished ? (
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

export default function AdminShowcasesPage() {
  return (
    <>
      <AdminPageHeader
        title="결과물 예시"
        description="교육 중 수강생이 만든 에이전트 예시입니다. 홈 화면의 '교육 결과물' 영역에 보입니다."
        actions={
          <Button asChild>
            <Link href="/admin/showcases/new">
              <Plus /> 새 결과물
            </Link>
          </Button>
        }
      />
      <Suspense fallback={<AdminLoading />}>
        <ShowcaseList />
      </Suspense>
    </>
  )
}
