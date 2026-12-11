import { Suspense } from "react"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft } from "lucide-react"
import { deletePartner } from "@/app/actions/admin"
import { AdminLoading, AdminPageHeader } from "@/components/admin/AdminPageHeader"
import { ConfirmSubmit } from "@/components/admin/ConfirmSubmit"
import { PartnerEditForm } from "@/components/admin/PartnerEditForm"
import { PartnerStatusBadge } from "@/components/admin/PartnerStatusBadge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { requireAdmin } from "@/lib/admin"
import { toPartnerApplication } from "@/lib/mappers"
import { internRoleLabel, orgTypeLabel, wayLabel } from "@/lib/partner"

type Rows = readonly (readonly [string, React.ReactNode])[]

function InfoList({ rows }: { rows: Rows }) {
  return (
    <dl className="grid gap-x-6 gap-y-3 sm:grid-cols-[8rem_1fr]">
      {rows.map(([k, v]) => (
        <div key={k} className="contents">
          <dt className="text-sm text-muted-foreground">{k}</dt>
          <dd className="text-sm font-medium whitespace-pre-line">{v || "-"}</dd>
        </div>
      ))}
    </dl>
  )
}

const join = (a: string[]) => a.join(", ")

async function PartnerDetail({ params }: { params: PageProps<"/admin/partners/[id]">["params"] }) {
  const { id } = await params
  const { supabase } = await requireAdmin()
  const { data } = await supabase.from("partner_applications").select("*").eq("id", id).maybeSingle()
  if (!data) notFound()
  const p = toPartnerApplication(data)

  return (
    <>
      <AdminPageHeader
        title={p.orgName}
        actions={
          <ConfirmSubmit
            action={deletePartner.bind(null, p.id)}
            confirmMessage="이 참여 신청을 삭제할까요? 삭제하면 되돌릴 수 없습니다."
          />
        }
      />
      <div className="grid gap-6 lg:grid-cols-[1fr_22rem]">
        <div className="space-y-6">
          <Card>
            <CardHeader className="flex flex-row items-center gap-3">
              <PartnerStatusBadge status={p.status} />
              <CardTitle>기업·기관 정보</CardTitle>
            </CardHeader>
            <CardContent>
              <InfoList
                rows={[
                  ["참여 방식", join(p.participation.map(wayLabel))],
                  ["기관 유형", orgTypeLabel(p.orgType)],
                  ["업종", p.industry],
                  ["직원 수", p.employees],
                  ["소재지", p.region],
                  ["관심 분야", join(p.interestFields)],
                  [
                    "홈페이지",
                    p.orgUrl && (
                      <a href={p.orgUrl} target="_blank" rel="noreferrer" className="text-brand underline">
                        {p.orgUrl}
                      </a>
                    ),
                  ],
                  ["이름 공개", p.discloseName ? "동의" : "동의 안 함"],
                  ["담당자", [p.contactName, p.contactDept].filter(Boolean).join(" / ")],
                  [
                    "연락처",
                    <a key="tel" href={`tel:${p.contactPhone}`} className="text-brand underline">
                      {p.contactPhone}
                    </a>,
                  ],
                  [
                    "이메일",
                    <a key="mail" href={`mailto:${p.contactEmail}`} className="text-brand underline">
                      {p.contactEmail}
                    </a>,
                  ],
                  ["접수 일시", new Date(p.createdAt).toLocaleString("ko-KR")],
                ]}
              />
              {p.message && (
                <div className="mt-6 rounded-lg bg-muted/60 p-4">
                  <p className="mb-2 text-sm text-muted-foreground">남기신 말씀</p>
                  <p className="text-sm leading-relaxed whitespace-pre-line">{p.message}</p>
                </div>
              )}
            </CardContent>
          </Card>

          {p.intern && (
            <Card>
              <CardHeader>
                <CardTitle>인턴 수용</CardTitle>
              </CardHeader>
              <CardContent>
                <InfoList
                  rows={[
                    ["직무", join([...p.intern.roles.map(internRoleLabel), p.intern.roleOther].filter(Boolean))],
                    ["인원", p.intern.headcount],
                    ["시기", join(p.intern.timings)],
                    ["기간", p.intern.duration],
                    ["근무 형태", p.intern.workMode],
                    ["급여", p.intern.paid],
                    ["채용 연계", p.intern.hiring],
                    ["원하는 역량", p.intern.skills],
                  ]}
                />
              </CardContent>
            </Card>
          )}

          {p.problems.map((q, i) => (
            <Card key={i}>
              <CardHeader>
                <CardTitle>
                  문제 {i + 1}. {q.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <InfoList
                  rows={[
                    ["현재 상황", q.background],
                    ["원하는 결과물", join(q.outputs)],
                    ["데이터 제공", q.data],
                    ["데이터 형태", q.dataNote],
                    ["기업 지원", join(q.support)],
                    ["결과 공개", q.confidential],
                    [
                      "참고 자료",
                      q.link && (
                        <a href={q.link} target="_blank" rel="noreferrer" className="text-brand underline">
                          {q.link}
                        </a>
                      ),
                    ],
                  ]}
                />
              </CardContent>
            </Card>
          ))}
        </div>
        <Card className="h-fit lg:sticky lg:top-6">
          <CardHeader>
            <CardTitle>처리</CardTitle>
          </CardHeader>
          <CardContent>
            <PartnerEditForm item={p} />
          </CardContent>
        </Card>
      </div>
    </>
  )
}

export default function AdminPartnerDetailPage({ params }: PageProps<"/admin/partners/[id]">) {
  return (
    <>
      <Button asChild variant="ghost" size="sm" className="mb-4 -ml-2">
        <Link href="/admin/partners">
          <ArrowLeft /> 참여 기업 목록
        </Link>
      </Button>
      <Suspense fallback={<AdminLoading />}>
        <PartnerDetail params={params} />
      </Suspense>
    </>
  )
}
