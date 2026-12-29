import { Suspense } from "react"
import Link from "next/link"
import { AdminLoading, AdminPageHeader } from "@/components/admin/AdminPageHeader"
import { PurgeForm, ReportDateForm } from "@/components/admin/ContestPurgeForms"
import { Button } from "@/components/ui/button"
import { requireAdmin } from "@/lib/admin"
import { PURGE_DAYS } from "@/lib/contest"
import { cn } from "@/lib/utils"

const COUNT_LABEL = [
  ["entries", "참가 신청"],
  ["topics", "주제 컨설팅 글"],
  ["submissions", "제출 작품"],
  ["files", "제출 파일"],
  ["judges", "심사위원"],
  ["scores", "심사 점수"],
  ["surveyed", "만족도 조사 참여 기록"],
  ["winners", "이름을 가린 수상자"],
] as const

const REMOVED = ["참가 신청 정보, 주제 컨설팅 글, 멘토링 신청", "제출한 작품 파일 원본", "심사 점수와 의견, 심의 의견, 심사위원 정보", "만족도 조사 참여 기록"]
const KEPT = ["수상 등급, 작품 제목과 소개 (소속은 지우고 이름은 '김OO'처럼 가림)", "이름과 연결되지 않은 만족도 조사 답변", "사례집, 적용 현황, 시상식 사진", "파기한 날짜와 건수"]

async function PurgePanel() {
  const { supabase } = await requireAdmin()
  const [closeRes, stateRes] = await Promise.all([supabase.from("contest_close").select("*").maybeSingle(), supabase.from("contest_review_state").select("*").maybeSingle()])
  const close = closeRes.data
  if (closeRes.error || !close) {
    return (
      <p className="rounded-xl bg-destructive/10 p-4 text-sm text-destructive">
        자료를 불러오지 못했습니다. supabase/contest-knsu-2026-close.sql을 실행했는지 확인해 주세요. ({closeRes.error?.message})
      </p>
    )
  }

  if (close.purged_at) {
    return (
      <section className="rounded-xl border bg-white p-5">
        <h2 className="text-lg font-bold">파기 기록</h2>
        <p className="mt-2 font-semibold text-emerald-700">{new Intl.DateTimeFormat("ko-KR", { dateStyle: "long", timeStyle: "short", timeZone: "Asia/Seoul" }).format(new Date(close.purged_at))}에 파기했습니다.</p>
        <dl className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
          {COUNT_LABEL.map(([key, label]) => (
            <div key={key} className="flex justify-between rounded-lg bg-muted/50 px-4 py-2.5">
              <dt>{label}</dt>
              <dd className="font-semibold">{(close.purge_counts as Record<string, number>)[key]}건</dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
          결과보고서 제출일: {close.report_submitted_on}
          <br />
          DB 백업 보관 기간: {close.backup_note} (이 기간이 지나면 백업에서도 사라집니다)
        </p>
      </section>
    )
  }

  const announced = !!stateRes.data?.announced_at
  const today = new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Seoul" }).format(new Date())
  const reported = close.report_submitted_on as string | null
  const deadline = reported && new Date(Date.parse(reported) + PURGE_DAYS * 86400000).toISOString().slice(0, 10)
  const late = !!deadline && today > deadline
  const blocked = !reported || reported > today ? "결과보고서 제출일이 지나야 파기할 수 있습니다." : !announced ? "결과를 발표한 뒤에 파기할 수 있습니다." : null

  return (
    <div className="space-y-6">
      <section className="space-y-4 rounded-xl border bg-white p-5">
        <h2 className="text-lg font-bold">파기 기한</h2>
        <ReportDateForm date={reported} />
        {deadline && (
          <p className={cn("rounded-lg p-3 text-sm font-semibold", late ? "bg-destructive/10 text-destructive" : "bg-brand-soft text-brand")}>
            {deadline}까지 파기해야 합니다.{late && " 기한이 지났습니다."}
          </p>
        )}
      </section>
      <section className="grid gap-4 md:grid-cols-2">
        {[
          { title: "지우는 것", items: REMOVED },
          { title: "남기는 것", items: KEPT },
        ].map((g) => (
          <div key={g.title} className="rounded-xl border bg-white p-5">
            <h2 className="text-lg font-bold">{g.title}</h2>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed">
              {g.items.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
        ))}
      </section>
      <section className="space-y-4 rounded-xl border border-destructive/40 bg-white p-5">
        <div>
          <h2 className="text-lg font-bold text-destructive">개인정보 파기</h2>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">되돌릴 수 없습니다. 만족도 조사의 의견에 이름이나 연락처가 적혀 있으면 조사 화면에서 먼저 지워 주세요.</p>
        </div>
        {blocked && <p className="rounded-lg bg-muted p-3 text-sm font-medium">{blocked}</p>}
        <PurgeForm disabled={!!blocked} />
      </section>
    </div>
  )
}

export default function AdminContestPurgePage() {
  return (
    <>
      <AdminPageHeader
        title="공모전 개인정보 파기"
        description={`결과보고서를 최종 제출한 날부터 ${PURGE_DAYS}일 안에 신청 자료를 지웁니다.`}
        actions={
          <Button asChild variant="outline">
            <Link href="/admin/contest">공모전 관리로</Link>
          </Button>
        }
      />
      <Suspense fallback={<AdminLoading />}>
        <PurgePanel />
      </Suspense>
    </>
  )
}
