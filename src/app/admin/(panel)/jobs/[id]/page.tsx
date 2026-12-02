import { Suspense } from "react"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, ExternalLink } from "lucide-react"
import { deleteJob } from "@/app/actions/admin"
import { AdminLoading, AdminPageHeader } from "@/components/admin/AdminPageHeader"
import { ConfirmSubmit } from "@/components/admin/ConfirmSubmit"
import { JobForm } from "@/components/admin/JobForm"
import { Button } from "@/components/ui/button"
import { requireAdmin } from "@/lib/admin"
import { toJob } from "@/lib/mappers"

async function EditJob({ params }: { params: PageProps<"/admin/jobs/[id]">["params"] }) {
  const { id } = await params
  const { supabase } = await requireAdmin()
  const { data } = await supabase.from("jobs").select("*").eq("id", id).maybeSingle()
  if (!data) notFound()
  const item = toJob(data)

  return (
    <>
      <AdminPageHeader
        title={item.title}
        actions={
          <>
            {item.isPublished && (
              <Button asChild variant="outline">
                <Link href={`/careers/${item.slug}`} target="_blank">
                  <ExternalLink /> 사이트에서 보기
                </Link>
              </Button>
            )}
            <ConfirmSubmit
              action={deleteJob.bind(null, item.id)}
              confirmMessage="이 채용 공고를 삭제할까요? 삭제하면 되돌릴 수 없습니다."
            />
          </>
        }
      />
      <JobForm item={item} />
    </>
  )
}

export default function AdminJobEditPage({ params }: PageProps<"/admin/jobs/[id]">) {
  return (
    <>
      <Button asChild variant="ghost" size="sm" className="mb-4 -ml-2">
        <Link href="/admin/jobs">
          <ArrowLeft /> 채용 공고 목록
        </Link>
      </Button>
      <Suspense fallback={<AdminLoading />}>
        <EditJob params={params} />
      </Suspense>
    </>
  )
}
