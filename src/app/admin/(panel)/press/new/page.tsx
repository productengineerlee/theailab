import { Suspense } from "react"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { AdminLoading, AdminPageHeader } from "@/components/admin/AdminPageHeader"
import { PressForm } from "@/components/admin/PressForm"
import { Button } from "@/components/ui/button"
import { requireAdmin } from "@/lib/admin"

async function Guarded() {
  await requireAdmin()
  return <PressForm />
}

export default function AdminPressNewPage() {
  return (
    <>
      <Button asChild variant="ghost" size="sm" className="mb-4 -ml-2">
        <Link href="/admin/press">
          <ArrowLeft /> 언론 보도 목록
        </Link>
      </Button>
      <AdminPageHeader title="새 기사" />
      <Suspense fallback={<AdminLoading />}>
        <Guarded />
      </Suspense>
    </>
  )
}
