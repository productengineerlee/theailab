import { Suspense } from "react"
import Link from "next/link"
import { deleteSurveyAnswer } from "@/app/actions/contestAdmin"
import { AdminLoading, AdminPageHeader } from "@/components/admin/AdminPageHeader"
import { ConfirmSubmit } from "@/components/admin/ConfirmSubmit"
import { CsvDownload } from "@/components/admin/CsvDownload"
import { Button } from "@/components/ui/button"
import { knsu2026, knsu2026Form } from "@/content/site"
import { requireAdmin } from "@/lib/admin"
import { JOIN_AWARD, type SurveyAnswers } from "@/lib/contest"
import { loadReview } from "@/lib/contestReviewData"

const { basic, rating, open } = knsu2026.survey
const { scale } = knsu2026Form.survey
/** 비교과 마일리지 점수 (시상 규모 표의 비고와 같게 둡니다) */
const MILEAGE = { main: 1000, join: 500 }

interface AnswerRow {
  id: string
  answers: SurveyAnswers
}

async function SurveyPanel() {
  const { supabase } = await requireAdmin()
  const [review, participantsRes, answersRes] = await Promise.all([
    loadReview(supabase),
    supabase.from("contest_survey_participants").select("*"),
    // 무작위 번호 순이라 응답한 순서를 알 수 없습니다.
    supabase.from("contest_survey_answers").select("*").order("id", { ascending: true }),
  ])
  const error = review.error ?? participantsRes.error?.message ?? answersRes.error?.message
  if (!review.data || error) {
    return (
      <p className="rounded-xl bg-destructive/10 p-4 text-sm text-destructive">
        조사 자료를 불러오지 못했습니다. supabase/contest-knsu-2026-result.sql을 실행했는지 확인해 주세요. ({error})
      </p>
    )
  }
  const { entries, works, reviews, state } = review.data
  const surveyed = new Set((participantsRes.data ?? []).map((p) => p.entry_id as string))
  const rows = (answersRes.data ?? []) as AnswerRow[]
  const finalized = !!state?.finalized_at

  // 마일리지: 트랙 A 가운데 작품을 냈고(심사 제외가 아님) 설문에 참여한 사람
  const submitted = new Set(works.map((w) => w.entry_id))
  const eligible = entries.filter((e) => e.track === "student" && submitted.has(e.id) && reviews.find((r) => r.entry_id === e.id)?.check_status === "ok")
  const mileage = eligible
    .filter((e) => surveyed.has(e.id))
    .map((e) => {
      const award = reviews.find((r) => r.entry_id === e.id)?.award
      return { entry: e, award: award ?? JOIN_AWARD, point: award ? MILEAGE.main : MILEAGE.join }
    })

  const percent = (n: number) => (rows.length ? Math.round((n / rows.length) * 100) : 0)
  const inTrack = (track: string) => entries.filter((e) => e.track === track)

  return (
    <div className="space-y-6">
      <section className="grid gap-4 md:grid-cols-3">
        {[
          { label: "전체 참여", list: entries },
          { label: "트랙 A 재학생", list: inTrack("student") },
          { label: "트랙 B 교직원", list: inTrack("staff") },
        ].map(({ label, list }) => {
          const n = list.filter((e) => surveyed.has(e.id)).length
          return (
            <div key={label} className="rounded-xl border bg-white p-5">
              <p className="text-sm text-muted-foreground">{label}</p>
              <p className="mt-1 text-2xl font-bold">
                {n}/{list.length}명 <span className="text-base font-semibold text-brand">{list.length ? Math.round((n / list.length) * 100) : 0}%</span>
              </p>
            </div>
          )
        })}
      </section>

      <section className="rounded-xl border bg-white p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold">마일리지 지급 명단 {finalized && `${mileage.length}명`}</h2>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
              트랙 A에서 작품을 내고 만족도 조사에 참여한 사람입니다. 본상 {MILEAGE.main.toLocaleString()}점, 참가상 {MILEAGE.join}점.
              {finalized ? ` 작품은 냈지만 조사에 참여하지 않은 사람이 ${eligible.length - mileage.length}명 있습니다.` : " 심사를 확정하면 받을 수 있습니다."}
            </p>
          </div>
          {finalized && (
            <CsvDownload
              filename="knsu-2026-마일리지.csv"
              rows={[["학번", "이름", "학과", "시상", "마일리지"], ...mileage.map((m) => [m.entry.student_no ?? "", m.entry.name, m.entry.department, m.award, String(m.point)])]}
            />
          )}
        </div>
      </section>

      <section className="space-y-6 rounded-xl border bg-white p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold">조사 결과 {rows.length}건</h2>
            <p className="mt-1 text-sm text-muted-foreground">답변은 신청자와 연결되어 있지 않습니다.</p>
          </div>
          <CsvDownload
            filename="knsu-2026-만족도조사.csv"
            rows={[
              [...basic.map((b) => b.q), ...rating.filter((r) => !r.off).map((r) => `${r.q} (5점 만점)`), ...open],
              ...rows.map(({ answers: a }) => [...a.basic.map((v) => v ?? ""), ...a.rating.filter((_, i) => !rating[i].off).map((v) => v?.toString() ?? ""), ...a.open.map((v) => v ?? "")]),
            ]}
          />
        </div>
        {basic.map((b, i) => (
          <Tally key={b.q} question={b.q} items={b.options.map((o) => ({ label: o, n: rows.filter((r) => r.answers.basic[i] === o).length }))} percent={percent} />
        ))}
        {rating.map((r, i) => {
          if (r.off) return null
          const values = rows.flatMap((x) => x.answers.rating[i] ?? [])
          const mean = values.length ? (values.reduce((a, b) => a + b, 0) / values.length).toFixed(2) : "-"
          return <Tally key={r.q} question={r.q} note={`평균 ${mean} / 5`} items={scale.map((label, k) => ({ label, n: values.filter((v) => v === 5 - k).length }))} percent={percent} />
        })}
        {open.map((q, i) => {
          const list = rows.filter((r) => r.answers.open[i])
          return (
            <div key={q}>
              <p className="font-semibold">
                {q} <span className="text-sm font-medium text-muted-foreground">{list.length}건</span>
              </p>
              <ul className="mt-2 space-y-2">
                {list.map((r) => (
                  <li key={r.id} className="rounded-lg bg-muted/50 p-3 text-sm leading-relaxed break-words whitespace-pre-wrap">
                    {r.answers.open[i]}
                  </li>
                ))}
              </ul>
            </div>
          )
        })}
      </section>

      {rows.length > 0 && (
        <details className="rounded-xl border bg-white p-5">
          <summary className="cursor-pointer font-semibold">답변 하나씩 보기 (시험 답변 정리)</summary>
          <ul className="mt-4 space-y-3">
            {rows.map(({ id, answers: a }) => (
              <li key={id} className="flex flex-col gap-3 rounded-lg border p-4 text-sm md:flex-row md:items-center md:justify-between">
                <p className="min-w-0 leading-relaxed break-words">
                  {a.basic.join(" · ")} / {a.rating.filter((v) => v !== null).join(", ")}
                  {a.open.some(Boolean) && <span className="block text-muted-foreground">{a.open.filter(Boolean).join(" / ")}</span>}
                </p>
                <ConfirmSubmit action={deleteSurveyAnswer.bind(null, id)} confirmMessage="이 답변을 삭제할까요? 되돌릴 수 없습니다." />
              </li>
            ))}
          </ul>
        </details>
      )}
    </div>
  )
}

interface TallyProps {
  question: string
  note?: string
  items: { label: string; n: number }[]
  percent: (n: number) => number
}

function Tally({ question, note, items, percent }: TallyProps) {
  return (
    <div>
      <p className="font-semibold">
        {question} {note && <span className="text-sm font-medium text-brand">{note}</span>}
      </p>
      <ul className="mt-2 space-y-1.5 text-sm">
        {items.map((x) => (
          <li key={x.label} className="grid grid-cols-[7rem_1fr_5.5rem] items-center gap-3">
            <span>{x.label}</span>
            <meter min={0} max={100} value={percent(x.n)} aria-label={`${x.label} ${percent(x.n)}%`} className="h-3 w-full" />
            <span className="text-right text-muted-foreground">
              {x.n}명 ({percent(x.n)}%)
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function AdminContestSurveyPage() {
  return (
    <>
      <AdminPageHeader
        title="공모전 만족도 조사·마일리지"
        description="참여율과 문항별 결과를 보고, 비교과 마일리지 지급 명단을 내려받습니다."
        actions={
          <Button asChild variant="outline">
            <Link href="/admin/contest">공모전 관리로</Link>
          </Button>
        }
      />
      <Suspense fallback={<AdminLoading />}>
        <SurveyPanel />
      </Suspense>
    </>
  )
}
