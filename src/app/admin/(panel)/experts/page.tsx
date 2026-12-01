import { Suspense } from "react"
import Image from "next/image"
import Link from "next/link"
import { Plus, UserRound } from "lucide-react"
import { AdminLoading, AdminPageHeader } from "@/components/admin/AdminPageHeader"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { requireAdmin } from "@/lib/admin"
import { toExpert } from "@/lib/mappers"
import { EXPERT_AREA_LABEL } from "@/lib/types"

async function ExpertList() {
  const { supabase } = await requireAdmin()
  const { data, error } = await supabase.from("experts").select("*").order("sort_order", { ascending: true })
  const items = (data ?? []).map(toExpert)

  return (
    <>
      {error && <p className="mb-4 text-sm text-destructive">{error.message}</p>}
      <div className="rounded-xl border bg-white">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-16">순서</TableHead>
              <TableHead className="w-14">사진</TableHead>
              <TableHead>이름</TableHead>
              <TableHead>직함</TableHead>
              <TableHead>분야</TableHead>
              <TableHead className="text-right">공개</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.length === 0 && (
              <TableRow>
                <TableCell colSpan={6} className="py-12 text-center text-muted-foreground">
                  등록된 전문가가 없습니다. 오른쪽 위 버튼으로 추가하세요.
                </TableCell>
              </TableRow>
            )}
            {items.map((e) => (
              <TableRow key={e.id} className="relative">
                <TableCell className="text-muted-foreground">{e.sortOrder}</TableCell>
                <TableCell>
                  {e.photoUrl ? (
                    <Image
                      src={e.photoUrl}
                      alt=""
                      width={40}
                      height={50}
                      unoptimized
                      className="h-10 w-8 rounded object-cover"
                    />
                  ) : (
                    <span className="flex h-10 w-8 items-center justify-center rounded bg-muted">
                      <UserRound className="size-4 text-muted-foreground" />
                    </span>
                  )}
                </TableCell>
                <TableCell className="font-medium">
                  <Link href={`/admin/experts/${e.id}`} className="after:absolute after:inset-0">
                    {e.name}
                  </Link>
                </TableCell>
                <TableCell>{e.title}</TableCell>
                <TableCell>{e.areas.map((a) => EXPERT_AREA_LABEL[a]).join(", ")}</TableCell>
                <TableCell className="text-right">
                  {e.isPublished ? (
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

export default function AdminExpertsPage() {
  return (
    <>
      <AdminPageHeader
        title="전문가"
        description="강사·컨설턴트를 관리합니다. 공개로 설정한 사람만 전문가 페이지와 교육·AX 페이지에 보입니다."
        actions={
          <Button asChild>
            <Link href="/admin/experts/new">
              <Plus /> 새 전문가
            </Link>
          </Button>
        }
      />
      <Suspense fallback={<AdminLoading />}>
        <ExpertList />
      </Suspense>
    </>
  )
}
