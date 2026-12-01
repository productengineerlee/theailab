import { Suspense } from "react"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { AdminLoading, AdminPageHeader } from "@/components/admin/AdminPageHeader"
import { ExpertForm } from "@/components/admin/ExpertForm"
import { Button } from "@/components/ui/button"
import { requireAdmin } from "@/lib/admin"

async function Guarded() {
  await requireAdmin()
  return <ExpertForm />
}

export default function AdminExpertNewPage() {
  return (
    <>
      <Button asChild variant="ghost" size="sm" className="mb-4 -ml-2">
        <Link href="/admin/experts">
          <ArrowLeft /> 전문가 목록
        </Link>
      </Button>
      <AdminPageHeader title="새 전문가" />
      <Suspense fallback={<AdminLoading />}>
        <Guarded />
      </Suspense>
    </>
  )
}
