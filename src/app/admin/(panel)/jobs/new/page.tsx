import { Suspense } from "react"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { AdminLoading, AdminPageHeader } from "@/components/admin/AdminPageHeader"
import { JobForm } from "@/components/admin/JobForm"
import { Button } from "@/components/ui/button"
import { requireAdmin } from "@/lib/admin"

async function Guarded() {
  await requireAdmin()
  return <JobForm />
}

export default function AdminJobNewPage() {
  return (
    <>
      <Button asChild variant="ghost" size="sm" className="mb-4 -ml-2">
        <Link href="/admin/jobs">
          <ArrowLeft /> 채용 공고 목록
        </Link>
      </Button>
      <AdminPageHeader title="새 채용 공고" />
      <Suspense fallback={<AdminLoading />}>
        <Guarded />
      </Suspense>
    </>
  )
}
