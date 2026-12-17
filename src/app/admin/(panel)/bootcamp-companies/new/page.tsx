import { Suspense } from "react"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { AdminLoading, AdminPageHeader } from "@/components/admin/AdminPageHeader"
import { BootcampCompanyForm } from "@/components/admin/BootcampCompanyForm"
import { Button } from "@/components/ui/button"
import { requireAdmin } from "@/lib/admin"

async function Guarded() {
  await requireAdmin()
  return <BootcampCompanyForm />
}

export default function AdminBootcampCompanyNewPage() {
  return (
    <>
      <Button asChild variant="ghost" size="sm" className="mb-4 -ml-2">
        <Link href="/admin/bootcamp-companies">
          <ArrowLeft /> 참여기업 목록
        </Link>
      </Button>
      <AdminPageHeader title="새 참여기업" />
      <Suspense fallback={<AdminLoading />}>
        <Guarded />
      </Suspense>
    </>
  )
}
