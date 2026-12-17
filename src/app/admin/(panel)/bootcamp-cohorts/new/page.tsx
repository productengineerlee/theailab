import { Suspense } from "react"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { AdminLoading, AdminPageHeader } from "@/components/admin/AdminPageHeader"
import { BootcampCohortForm } from "@/components/admin/BootcampCohortForm"
import { Button } from "@/components/ui/button"
import { requireAdmin } from "@/lib/admin"

async function Guarded() {
  await requireAdmin()
  return <BootcampCohortForm />
}

export default function AdminBootcampCohortNewPage() {
  return (
    <>
      <Button asChild variant="ghost" size="sm" className="mb-4 -ml-2">
        <Link href="/admin/bootcamp-cohorts">
          <ArrowLeft /> 운영 사례 목록
        </Link>
      </Button>
      <AdminPageHeader title="새 운영 사례" />
      <Suspense fallback={<AdminLoading />}>
        <Guarded />
      </Suspense>
    </>
  )
}
