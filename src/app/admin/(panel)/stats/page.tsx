import { Suspense } from "react"
import { AdminLoading, AdminPageHeader } from "@/components/admin/AdminPageHeader"
import { StatsForm } from "@/components/admin/StatsForm"
import { seedStats } from "@/content/seed"
import { requireAdmin } from "@/lib/admin"
import { toStat } from "@/lib/mappers"

async function StatsEditor() {
  const { supabase } = await requireAdmin()
  const { data } = await supabase.from("site_stats").select("*").order("sort_order", { ascending: true })
  // 아직 저장된 값이 없으면 임시 수치를 채워서 보여 줍니다.
  const stats = data && data.length > 0 ? data.map(toStat) : seedStats
  return <StatsForm stats={stats} />
}

export default function AdminStatsPage() {
  return (
    <>
      <AdminPageHeader title="실적 숫자" description="사이트 상단에 보이는 누적 실적입니다." />
      <Suspense fallback={<AdminLoading />}>
        <StatsEditor />
      </Suspense>
    </>
  )
}
