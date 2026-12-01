import { Suspense } from "react"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { AdminLoading, AdminPageHeader } from "@/components/admin/AdminPageHeader"
import { CaseForm } from "@/components/admin/CaseForm"
import { Button } from "@/components/ui/button"
import { requireAdmin } from "@/lib/admin"

async function Guarded() {
  await requireAdmin()
  return <CaseForm />
}

export default function AdminCaseNewPage() {
  return (
    <>
      <Button asChild variant="ghost" size="sm" className="mb-4 -ml-2">
        <Link href="/admin/cases">
          <ArrowLeft /> 레퍼런스 목록
        </Link>
      </Button>
      <AdminPageHeader title="새 레퍼런스" />
      <Suspense fallback={<AdminLoading />}>
        <Guarded />
      </Suspense>
    </>
  )
}
