import { Suspense } from "react"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft } from "lucide-react"
import { deleteShowcase } from "@/app/actions/admin"
import { AdminLoading, AdminPageHeader } from "@/components/admin/AdminPageHeader"
import { ConfirmSubmit } from "@/components/admin/ConfirmSubmit"
import { ShowcaseForm } from "@/components/admin/ShowcaseForm"
import { Button } from "@/components/ui/button"
import { requireAdmin } from "@/lib/admin"
import { toShowcase } from "@/lib/mappers"

async function EditShowcase({ params }: { params: PageProps<"/admin/showcases/[id]">["params"] }) {
  const { id } = await params
  const { supabase } = await requireAdmin()
  const { data } = await supabase.from("showcases").select("*").eq("id", id).maybeSingle()
  if (!data) notFound()
  const item = toShowcase(data)

  return (
    <>
      <AdminPageHeader
        title={item.title}
        actions={
          <ConfirmSubmit
            action={deleteShowcase.bind(null, item.id)}
            confirmMessage="이 결과물 예시를 삭제할까요? 삭제하면 되돌릴 수 없습니다."
          />
        }
      />
      <ShowcaseForm item={item} />
    </>
  )
}

export default function AdminShowcaseEditPage({ params }: PageProps<"/admin/showcases/[id]">) {
  return (
    <>
      <Button asChild variant="ghost" size="sm" className="mb-4 -ml-2">
        <Link href="/admin/showcases">
          <ArrowLeft /> 결과물 목록
        </Link>
      </Button>
      <Suspense fallback={<AdminLoading />}>
        <EditShowcase params={params} />
      </Suspense>
    </>
  )
}
