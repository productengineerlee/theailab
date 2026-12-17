import { Suspense } from "react"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft } from "lucide-react"
import { deleteBootcampCompany } from "@/app/actions/admin"
import { AdminLoading, AdminPageHeader } from "@/components/admin/AdminPageHeader"
import { BootcampCompanyForm } from "@/components/admin/BootcampCompanyForm"
import { ConfirmSubmit } from "@/components/admin/ConfirmSubmit"
import { Button } from "@/components/ui/button"
import { requireAdmin } from "@/lib/admin"
import { toBootcampCompany } from "@/lib/mappers"

async function EditCompany({ params }: { params: PageProps<"/admin/bootcamp-companies/[id]">["params"] }) {
  const { id } = await params
  const { supabase } = await requireAdmin()
  const { data } = await supabase.from("bootcamp_companies").select("*").eq("id", id).maybeSingle()
  if (!data) notFound()
  const item = toBootcampCompany(data)

  return (
    <>
      <AdminPageHeader
        title={item.name}
        actions={
          <ConfirmSubmit
            action={deleteBootcampCompany.bind(null, item.id)}
            confirmMessage="이 기업을 목록에서 삭제할까요? 삭제하면 되돌릴 수 없습니다."
          />
        }
      />
      <BootcampCompanyForm item={item} />
    </>
  )
}

export default function AdminBootcampCompanyEditPage({ params }: PageProps<"/admin/bootcamp-companies/[id]">) {
  return (
    <>
      <Button asChild variant="ghost" size="sm" className="mb-4 -ml-2">
        <Link href="/admin/bootcamp-companies">
          <ArrowLeft /> 참여기업 목록
        </Link>
      </Button>
      <Suspense fallback={<AdminLoading />}>
        <EditCompany params={params} />
      </Suspense>
    </>
  )
}
