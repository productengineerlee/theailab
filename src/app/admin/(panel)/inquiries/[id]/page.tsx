import { Suspense } from "react"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft } from "lucide-react"
import { deleteInquiry } from "@/app/actions/admin"
import { AdminLoading, AdminPageHeader } from "@/components/admin/AdminPageHeader"
import { ConfirmSubmit } from "@/components/admin/ConfirmSubmit"
import { InquiryEditForm } from "@/components/admin/InquiryEditForm"
import { InquiryStatusBadge } from "@/components/admin/InquiryStatusBadge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { requireAdmin } from "@/lib/admin"
import { toInquiry } from "@/lib/mappers"
import { bootcampPickLabel, challengeFormatLabel, CLIENT_TYPE_LABEL, INQUIRY_TYPE_LABEL } from "@/lib/types"

async function InquiryDetail({ params }: { params: PageProps<"/admin/inquiries/[id]">["params"] }) {
  const { id } = await params
  const { supabase } = await requireAdmin()
  const { data } = await supabase.from("inquiries").select("*").eq("id", id).maybeSingle()
  if (!data) notFound()
  const q = toInquiry(data)

  const isBootcamp = q.inquiryType === "bootcamp"
  const isChallenge = q.inquiryType === "challenge"
  const rows = [
    ["문의 유형", INQUIRY_TYPE_LABEL[q.inquiryType]],
    ...(isChallenge ? ([["관심 대회 형태", q.challengeFormats.map(challengeFormatLabel).join(", ") || null]] as const) : []),
    ...(isBootcamp
      ? ([
          ["관심 사업·유형", q.bootcampPicks.map(bootcampPickLabel).join(", ") || null],
        ] as const)
      : []),
    ...(isBootcamp ? [] : ([["고객 유형", CLIENT_TYPE_LABEL[q.clientType]]] as const)),
    [isBootcamp ? "대학·기관명" : "회사·기관명", q.organization],
    [isBootcamp ? "소속" : "부서·직무", q.department],
    ["담당자", q.name],
    ["연락처", q.phone],
    ["이메일", q.email],
    [isBootcamp ? "예상 인원" : isChallenge ? "예상 참가 규모" : "대상 인원", q.headcount],
    [isBootcamp ? "운영 희망 시기" : "희망 시기", q.preferredTiming],
    ["유입 경로", q.sourcePage],
    ["접수 일시", new Date(q.createdAt).toLocaleString("ko-KR")],
  ]

  return (
    <>
      <AdminPageHeader
        title={q.organization}
        actions={
          <ConfirmSubmit
            action={deleteInquiry.bind(null, q.id)}
            confirmMessage="이 상담 요청을 삭제할까요? 삭제하면 되돌릴 수 없습니다."
          />
        }
      />
      <div className="grid gap-6 lg:grid-cols-[1fr_22rem]">
        <Card>
          <CardHeader className="flex flex-row items-center gap-3">
            <InquiryStatusBadge status={q.status} />
            <CardTitle>요청 내용</CardTitle>
          </CardHeader>
          <CardContent>
            <dl className="grid gap-x-6 gap-y-3 sm:grid-cols-[8rem_1fr]">
              {rows.map(([k, v]) => (
                <div key={k} className="contents">
                  <dt className="text-sm text-muted-foreground">{k}</dt>
                  <dd className="text-sm font-medium">
                    {k === "이메일" ? (
                      <a href={`mailto:${v}`} className="text-brand underline">
                        {v}
                      </a>
                    ) : k === "연락처" ? (
                      <a href={`tel:${v}`} className="text-brand underline">
                        {v}
                      </a>
                    ) : (
                      (v ?? "-")
                    )}
                  </dd>
                </div>
              ))}
            </dl>
            <div className="mt-6 rounded-lg bg-muted/60 p-4">
              <p className="mb-2 text-sm text-muted-foreground">문의 내용</p>
              <p className="text-sm leading-relaxed whitespace-pre-line">{q.message ?? "(내용 없음)"}</p>
            </div>
          </CardContent>
        </Card>
        <Card className="h-fit">
          <CardHeader>
            <CardTitle>처리</CardTitle>
          </CardHeader>
          <CardContent>
            <InquiryEditForm inquiry={q} />
          </CardContent>
        </Card>
      </div>
    </>
  )
}

export default function AdminInquiryDetailPage({ params }: PageProps<"/admin/inquiries/[id]">) {
  return (
    <>
      <Button asChild variant="ghost" size="sm" className="mb-4 -ml-2">
        <Link href="/admin/inquiries">
          <ArrowLeft /> 상담 목록
        </Link>
      </Button>
      <Suspense fallback={<AdminLoading />}>
        <InquiryDetail params={params} />
      </Suspense>
    </>
  )
}
