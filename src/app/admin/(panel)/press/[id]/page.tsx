import { Suspense } from "react"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft } from "lucide-react"
import { deletePress } from "@/app/actions/admin"
import { AdminLoading, AdminPageHeader } from "@/components/admin/AdminPageHeader"
import { ConfirmSubmit } from "@/components/admin/ConfirmSubmit"
import { PressForm } from "@/components/admin/PressForm"
import { Button } from "@/components/ui/button"
import { requireAdmin } from "@/lib/admin"
import { toPress } from "@/lib/mappers"

async function EditPress({ params }: { params: PageProps<"/admin/press/[id]">["params"] }) {
  const { id } = await params
  const { supabase } = await requireAdmin()
  const { data } = await supabase.from("press").select("*").eq("id", id).maybeSingle()
  if (!data) notFound()
  const item = toPress(data)

  return (
    <>
      <AdminPageHeader
        title={item.title}
        actions={
          <ConfirmSubmit
            action={deletePress.bind(null, item.id)}
            confirmMessage="이 기사를 삭제할까요? 삭제하면 되돌릴 수 없습니다."
          />
        }
      />
      <PressForm item={item} />
    </>
  )
}

export default function AdminPressEditPage({ params }: PageProps<"/admin/press/[id]">) {
  return (
    <>
      <Button asChild variant="ghost" size="sm" className="mb-4 -ml-2">
        <Link href="/admin/press">
          <ArrowLeft /> 언론 보도 목록
        </Link>
      </Button>
      <Suspense fallback={<AdminLoading />}>
        <EditPress params={params} />
      </Suspense>
    </>
  )
}
