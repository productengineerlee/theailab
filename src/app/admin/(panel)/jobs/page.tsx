import { Suspense } from "react"
import Link from "next/link"
import { Plus } from "lucide-react"
import { AdminLoading, AdminPageHeader } from "@/components/admin/AdminPageHeader"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { requireAdmin } from "@/lib/admin"
import { toJob } from "@/lib/mappers"
import { EMPLOYMENT_TYPE_LABEL } from "@/lib/types"

async function JobList() {
  const { supabase } = await requireAdmin()
  const { data, error } = await supabase
    .from("jobs")
    .select("*")
    .order("is_open", { ascending: false })
    .order("sort_order", { ascending: true })
  const items = (data ?? []).map(toJob)

  return (
    <>
      {error && <p className="mb-4 text-sm text-destructive">{error.message}</p>}
      <div className="rounded-xl border bg-white">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-16">순서</TableHead>
              <TableHead>직무명</TableHead>
              <TableHead className="w-24">고용 형태</TableHead>
              <TableHead className="w-28">마감</TableHead>
              <TableHead className="w-20">상태</TableHead>
              <TableHead className="text-right">공개</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.length === 0 && (
              <TableRow>
                <TableCell colSpan={6} className="py-12 text-center text-muted-foreground">
                  등록된 채용 공고가 없습니다. 오른쪽 위 버튼으로 추가하세요.
                </TableCell>
              </TableRow>
            )}
            {items.map((j) => (
              <TableRow key={j.id} className="relative">
                <TableCell className="text-muted-foreground">{j.sortOrder}</TableCell>
                <TableCell className="font-medium">
                  <Link href={`/admin/jobs/${j.id}`} className="after:absolute after:inset-0">
                    {j.title}
                  </Link>
                </TableCell>
                <TableCell>{EMPLOYMENT_TYPE_LABEL[j.employmentType]}</TableCell>
                <TableCell className="text-muted-foreground">{j.deadline ?? "상시"}</TableCell>
                <TableCell>
                  {j.isOpen ? (
                    <Badge className="border-0 bg-brand-soft text-brand">모집 중</Badge>
                  ) : (
                    <Badge variant="outline">마감</Badge>
                  )}
                </TableCell>
                <TableCell className="text-right">
                  {j.isPublished ? (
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

export default function AdminJobsPage() {
  return (
    <>
      <AdminPageHeader
        title="채용 공고"
        description="FDE, AI Agent 강사 등 채용 공고를 관리합니다. 공개로 설정한 공고만 채용 페이지와 회사소개에 보입니다."
        actions={
          <Button asChild>
            <Link href="/admin/jobs/new">
              <Plus /> 새 채용 공고
            </Link>
          </Button>
        }
      />
      <Suspense fallback={<AdminLoading />}>
        <JobList />
      </Suspense>
    </>
  )
}
