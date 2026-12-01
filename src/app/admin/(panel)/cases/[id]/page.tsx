import { Suspense } from "react"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, ExternalLink } from "lucide-react"
import { deleteCase } from "@/app/actions/admin"
import { AdminLoading, AdminPageHeader } from "@/components/admin/AdminPageHeader"
import { CaseForm } from "@/components/admin/CaseForm"
import { ConfirmSubmit } from "@/components/admin/ConfirmSubmit"
import { Button } from "@/components/ui/button"
import { requireAdmin } from "@/lib/admin"
import { toCase } from "@/lib/mappers"

async function EditCase({ params }: { params: PageProps<"/admin/cases/[id]">["params"] }) {
  const { id } = await params
  const { supabase } = await requireAdmin()
  const { data } = await supabase.from("cases").select("*").eq("id", id).maybeSingle()
  if (!data) notFound()
  const item = toCase(data)

  return (
    <>
      <AdminPageHeader
        title={item.title}
        actions={
          <>
            {item.isPublished && item.hasDetailPage && (
              <Button asChild variant="outline">
                <Link href={`/references/${item.slug}`} target="_blank">
                  <ExternalLink /> 사이트에서 보기
                </Link>
              </Button>
            )}
            <ConfirmSubmit
              action={deleteCase.bind(null, item.id)}
              confirmMessage="이 레퍼런스를 삭제할까요? 삭제하면 되돌릴 수 없습니다."
            />
          </>
        }
      />
      <CaseForm item={item} />
    </>
  )
}

export default function AdminCaseEditPage({ params }: PageProps<"/admin/cases/[id]">) {
  return (
    <>
      <Button asChild variant="ghost" size="sm" className="mb-4 -ml-2">
        <Link href="/admin/cases">
          <ArrowLeft /> 레퍼런스 목록
        </Link>
      </Button>
      <Suspense fallback={<AdminLoading />}>
        <EditCase params={params} />
      </Suspense>
    </>
  )
}
