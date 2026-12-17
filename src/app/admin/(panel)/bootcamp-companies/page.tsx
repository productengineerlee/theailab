import { Suspense } from "react"
import Link from "next/link"
import { Plus } from "lucide-react"
import { AdminLoading, AdminPageHeader } from "@/components/admin/AdminPageHeader"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { bootcampPartner } from "@/content/site"
import { requireAdmin } from "@/lib/admin"
import { toBootcampCompany } from "@/lib/mappers"

const wayTitle = (v: string) => bootcampPartner.ways.find((w) => w.value === v)?.title ?? v
const orgLabel = (v: string) => bootcampPartner.orgTypes.find((o) => o.value === v)?.label ?? v

async function CompanyList() {
  const { supabase } = await requireAdmin()
  const { data, error } = await supabase
    .from("bootcamp_companies")
    .select("*")
    .order("sort_order", { ascending: true })
  const items = (data ?? []).map(toBootcampCompany)

  return (
    <>
      {error && <p className="mb-4 text-sm text-destructive">{error.message}</p>}
      <div className="rounded-xl border bg-white">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-16">순서</TableHead>
              <TableHead>기업·기관</TableHead>
              <TableHead>구분·분야</TableHead>
              <TableHead>참여 방식</TableHead>
              <TableHead className="text-right">공개</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.length === 0 && (
              <TableRow>
                <TableCell colSpan={5} className="py-12 text-center text-muted-foreground">
                  등록된 기업이 없습니다. 오른쪽 위 버튼으로 추가하세요.
                </TableCell>
              </TableRow>
            )}
            {items.map((c) => (
              <TableRow key={c.id} className="relative">
                <TableCell className="text-muted-foreground">{c.sortOrder}</TableCell>
                <TableCell className="font-medium">
                  <Link href={`/admin/bootcamp-companies/${c.id}`} className="after:absolute after:inset-0">
                    {c.name}
                  </Link>
                  {c.isSample && (
                    <Badge variant="outline" className="ml-2 border-dashed border-amber-400 text-amber-700">
                      예시
                    </Badge>
                  )}
                </TableCell>
                <TableCell>{[orgLabel(c.orgType), c.industry].filter(Boolean).join(" · ")}</TableCell>
                <TableCell>{c.ways.map(wayTitle).join(", ")}</TableCell>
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

export default function AdminBootcampCompaniesPage() {
  return (
    <>
      <AdminPageHeader
        title="참여기업 목록"
        description="부트캠프 사이트의 참여기업 페이지에 보이는 기업입니다. 신청서는 '참여기업 신청'에서 봅니다."
        actions={
          <Button asChild>
            <Link href="/admin/bootcamp-companies/new">
              <Plus /> 새 기업
            </Link>
          </Button>
        }
      />
      <Suspense fallback={<AdminLoading />}>
        <CompanyList />
      </Suspense>
    </>
  )
}
