import { Suspense } from "react"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft } from "lucide-react"
import { deleteBootcampCohort } from "@/app/actions/admin"
import { AdminLoading, AdminPageHeader } from "@/components/admin/AdminPageHeader"
import { BootcampCohortForm } from "@/components/admin/BootcampCohortForm"
import { ConfirmSubmit } from "@/components/admin/ConfirmSubmit"
import { Button } from "@/components/ui/button"
import { requireAdmin } from "@/lib/admin"
import { toBootcampCohort } from "@/lib/mappers"

async function EditCohort({ params }: { params: PageProps<"/admin/bootcamp-cohorts/[id]">["params"] }) {
  const { id } = await params
  const { supabase } = await requireAdmin()
  const { data } = await supabase.from("bootcamp_cohorts").select("*").eq("id", id).maybeSingle()
  if (!data) notFound()
  const item = toBootcampCohort(data)

  return (
    <>
      <AdminPageHeader
        title={`${item.university} · ${item.term}`}
        actions={
          <ConfirmSubmit
            action={deleteBootcampCohort.bind(null, item.id)}
            confirmMessage="이 운영 사례를 삭제할까요? 삭제하면 되돌릴 수 없습니다."
          />
        }
      />
      <BootcampCohortForm item={item} />
    </>
  )
}

export default function AdminBootcampCohortEditPage({ params }: PageProps<"/admin/bootcamp-cohorts/[id]">) {
  return (
    <>
      <Button asChild variant="ghost" size="sm" className="mb-4 -ml-2">
        <Link href="/admin/bootcamp-cohorts">
          <ArrowLeft /> 운영 사례 목록
        </Link>
      </Button>
      <Suspense fallback={<AdminLoading />}>
        <EditCohort params={params} />
      </Suspense>
    </>
  )
}
