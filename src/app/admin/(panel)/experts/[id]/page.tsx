import { Suspense } from "react"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft } from "lucide-react"
import { deleteExpert } from "@/app/actions/admin"
import { AdminLoading, AdminPageHeader } from "@/components/admin/AdminPageHeader"
import { ConfirmSubmit } from "@/components/admin/ConfirmSubmit"
import { ExpertForm } from "@/components/admin/ExpertForm"
import { Button } from "@/components/ui/button"
import { requireAdmin } from "@/lib/admin"
import { toExpert } from "@/lib/mappers"

async function EditExpert({ params }: { params: PageProps<"/admin/experts/[id]">["params"] }) {
  const { id } = await params
  const { supabase } = await requireAdmin()
  const { data } = await supabase.from("experts").select("*").eq("id", id).maybeSingle()
  if (!data) notFound()
  const item = toExpert(data)

  return (
    <>
      <AdminPageHeader
        title={`${item.name} · ${item.title}`}
        actions={
          <ConfirmSubmit
            action={deleteExpert.bind(null, item.id)}
            confirmMessage="이 전문가를 삭제할까요? 삭제하면 되돌릴 수 없습니다."
          />
        }
      />
      <ExpertForm item={item} />
    </>
  )
}

export default function AdminExpertEditPage({ params }: PageProps<"/admin/experts/[id]">) {
  return (
    <>
      <Button asChild variant="ghost" size="sm" className="mb-4 -ml-2">
        <Link href="/admin/experts">
          <ArrowLeft /> 전문가 목록
        </Link>
      </Button>
      <Suspense fallback={<AdminLoading />}>
        <EditExpert params={params} />
      </Suspense>
    </>
  )
}
