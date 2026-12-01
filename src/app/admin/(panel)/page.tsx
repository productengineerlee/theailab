import { Suspense } from "react"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { AdminLoading, AdminPageHeader } from "@/components/admin/AdminPageHeader"
import { InquiryStatusBadge } from "@/components/admin/InquiryStatusBadge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { requireAdmin } from "@/lib/admin"
import { toInquiry } from "@/lib/mappers"
import { CLIENT_TYPE_LABEL, INQUIRY_TYPE_LABEL } from "@/lib/types"

async function Dashboard() {
  const { supabase } = await requireAdmin()
  const [newCount, cases, showcases, recent] = await Promise.all([
    supabase.from("inquiries").select("id", { count: "exact", head: true }).eq("status", "new"),
    supabase.from("cases").select("id", { count: "exact", head: true }).eq("is_published", true),
    supabase.from("showcases").select("id", { count: "exact", head: true }).eq("is_published", true),
    supabase.from("inquiries").select("*").order("created_at", { ascending: false }).limit(5),
  ])
  const items = (recent.data ?? []).map(toInquiry)

  const tiles = [
    { label: "신규 상담", value: newCount.count ?? 0, href: "/admin/inquiries?status=new", highlight: true },
    { label: "공개 중인 레퍼런스", value: cases.count ?? 0, href: "/admin/cases" },
    { label: "공개 중인 결과물 예시", value: showcases.count ?? 0, href: "/admin/showcases" },
  ]

  return (
    <>
      <AdminPageHeader title="대시보드" />
      <div className="grid gap-4 md:grid-cols-3">
        {tiles.map((t) => (
          <Link key={t.label} href={t.href}>
            <Card className="transition hover:shadow-md">
              <CardHeader>
                <CardTitle className="text-sm font-medium text-muted-foreground">{t.label}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className={t.highlight && t.value > 0 ? "text-3xl font-bold text-brand" : "text-3xl font-bold"}>
                  {t.value}
                </p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      <Card className="mt-6">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>최근 상담 요청</CardTitle>
          <Link href="/admin/inquiries" className="flex items-center gap-1 text-sm text-brand">
            전체 보기 <ArrowRight className="size-4" />
          </Link>
        </CardHeader>
        <CardContent>
          {items.length === 0 ? (
            <p className="py-8 text-center text-sm text-muted-foreground">아직 상담 요청이 없습니다.</p>
          ) : (
            <ul className="divide-y">
              {items.map((q) => (
                <li key={q.id}>
                  <Link
                    href={`/admin/inquiries/${q.id}`}
                    className="flex flex-wrap items-center gap-3 py-3 hover:bg-muted/50"
                  >
                    <InquiryStatusBadge status={q.status} />
                    <span className="font-medium">{q.organization}</span>
                    <span className="text-sm text-muted-foreground">
                      {INQUIRY_TYPE_LABEL[q.inquiryType]} · {CLIENT_TYPE_LABEL[q.clientType]}
                    </span>
                    <span className="ml-auto text-xs text-muted-foreground">
                      {new Date(q.createdAt).toLocaleString("ko-KR")}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </>
  )
}

export default function AdminDashboardPage() {
  return (
    <Suspense fallback={<AdminLoading />}>
      <Dashboard />
    </Suspense>
  )
}
