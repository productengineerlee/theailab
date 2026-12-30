import { deletePotenSurveyAnswer } from "@/app/actions/potenAdmin"
import { ConfirmSubmit } from "@/components/admin/ConfirmSubmit"
import { CsvDownload } from "@/components/admin/CsvDownload"
import { SurveyTally } from "@/components/admin/SurveyTally"
import { eduPoten, eduPotenForm } from "@/content/site"
import { requireAdmin } from "@/lib/admin"
import type { SurveyAnswers } from "@/lib/contest"
import { potenTrack } from "@/lib/poten"
import { loadPotenReview } from "@/lib/potenReviewData"
import { SURVEY_SKIP, type PotenSurveyKind } from "@/lib/potenSurvey"
import { mainOrigin, subsiteHref } from "@/lib/subsites"

const { scale, skip } = eduPotenForm.survey

interface AnswerRow {
  id: string
  kind: PotenSurveyKind
  answers: SurveyAnswers
}

interface MemberRow {
  entry_id: string
  position: number
  name: string
  student_no: string
  department: string
}

interface PotenSurveyResultsProps {
  /** 시험 운영 중이면 시험 신청과 시험 답변만 보여 줍니다. */
  trial: boolean
}

/** 만족도 조사 참여 현황과 결과, 마일리지 대상 명단 */
export async function PotenSurveyResults({ trial }: PotenSurveyResultsProps) {
  const { supabase } = await requireAdmin()
  const [review, membersRes, doneRes, answersRes, codeRes] = await Promise.all([
    loadPotenReview(supabase, trial),
    supabase.from("poten_members").select("*").eq("is_trial", trial).order("position", { ascending: true }),
    supabase.from("poten_survey_participants").select("*"),
    // 무작위 번호 순이라 응답한 순서를 알 수 없습니다.
    supabase.from("poten_survey_answers").select("*").eq("is_trial", trial).order("id", { ascending: true }),
    supabase.from("poten_survey_code").select("*").maybeSingle(),
  ])
  const error = review.error ?? [membersRes, doneRes, answersRes, codeRes].find((r) => r.error)?.error?.message
  if (!review.data || error) return <p className="rounded-xl bg-destructive/10 p-4 text-sm text-destructive">조사 자료를 불러오지 못했습니다. ({error})</p>

  const { entries, works, reviews, state } = review.data
  const members = (membersRes.data ?? []) as MemberRow[]
  const done = new Set((doneRes.data ?? []).map((p) => `${p.entry_id}/${p.position}`))
  const joined = (m: MemberRow) => done.has(`${m.entry_id}/${m.position}`)
  const answers = (answersRes.data ?? []) as AnswerRow[]
  const people = eduPoten.tracks.map((t) => {
    const ids = new Set(entries.filter((e) => e.track === t.key).map((e) => e.id))
    return { name: t.name, list: members.filter((m) => ids.has(m.entry_id)) }
  })

  // 마일리지 대상: 작품을 냈고 심사 대상이었던 신청의 참가자 전원
  const submitted = new Set(works.map((w) => w.entry_id))
  const mileage = entries
    .filter((e) => submitted.has(e.id) && reviews.find((r) => r.entry_id === e.id)?.check_status === "ok")
    .flatMap((e) => members.filter((m) => m.entry_id === e.id).map((m) => ({ e, m })))
  const finalized = !!state?.finalized_at

  const href = `${subsiteHref(`/challenge/${eduPoten.slug}/survey`)}?code=${codeRes.data?.code ?? ""}`

  return (
    <div className="space-y-6">
      {trial && (
        <p className="rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm leading-relaxed text-amber-950">
          <b>시험 운영 중입니다.</b> 지금 낸 답변은 시험 답변으로 따로 저장하며, &apos;시험 신청 모두 지우기&apos;를 누르면 함께 지워집니다.
        </p>
      )}
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[{ name: "전체 참여", list: members }, ...people].map(({ name, list }) => {
          const n = list.filter(joined).length
          return (
            <div key={name} className="rounded-xl border bg-white p-5">
              <p className="text-sm text-muted-foreground">{name}</p>
              <p className="mt-1 text-2xl font-bold">
                {n}/{list.length}명 <span className="text-base font-semibold text-brand">{list.length ? Math.round((n / list.length) * 100) : 0}%</span>
              </p>
            </div>
          )
        })}
      </section>

      <section className="rounded-xl border bg-white p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <h2 className="text-lg font-bold">마일리지 대상 명단 {finalized && `${mileage.length}명`}</h2>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
              작품을 내고 심사를 받은 참가자(팀은 팀원 모두)입니다. {eduPoten.tracks.map((t) => `${t.name} ${eduPoten.awards[t.key].mileage}`).join(", ")}. 만족도 조사에 참여했는지도 함께 표시합니다.
              {!finalized && " 심사를 확정하면 받을 수 있습니다."}
            </p>
          </div>
          {finalized && (
            <CsvDownload
              filename={`edu-poten-마일리지${trial ? "-시험" : ""}.csv`}
              rows={[
                ["학번", "이름", "학과", "트랙", "접수번호", "시상", "마일리지", "만족도 조사"],
                ...mileage.map(({ e, m }) => [
                  m.student_no,
                  m.name,
                  m.department,
                  potenTrack(e.track)?.name ?? "",
                  e.receipt_no,
                  reviews.find((r) => r.entry_id === e.id)?.award ?? "",
                  eduPoten.awards[e.track].mileage.replace("점", ""),
                  joined(m) ? "참여" : "미참여",
                ]),
              ]}
            />
          )}
        </div>
      </section>

      <SurveySection kind="contest" rows={answers.filter((a) => a.kind === "contest")} trial={trial} />
      <SurveySection kind="event" rows={answers.filter((a) => a.kind === "event")} trial={trial}>
        <p className="rounded-lg bg-muted/50 p-4 text-sm leading-relaxed">
          참석자에게 아래 주소를 안내해 주세요. 참여 코드가 들어 있어 공모전 참가자가 아니어도 바로 참여할 수 있습니다. 이름을 묻지 않으므로 같은 사람이 두 번 내는 것은 막지 못합니다.
          <span className="mt-1 block font-mono font-semibold break-all">{href.startsWith("http") ? href : `${mainOrigin}${href}`}</span>
        </p>
      </SurveySection>
    </div>
  )
}

interface SurveySectionProps {
  kind: PotenSurveyKind
  rows: AnswerRow[]
  trial: boolean
  children?: React.ReactNode
}

function SurveySection({ kind, rows, trial, children }: SurveySectionProps) {
  const { title, basic, rating, open } = eduPoten.surveys[kind]
  const percent = (n: number) => (rows.length ? Math.round((n / rows.length) * 100) : 0)
  const label = (v: number | null) => (v === null ? "" : v === SURVEY_SKIP ? skip : String(v))
  return (
    <section className="space-y-6 rounded-xl border bg-white p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold">
            {title} 조사 결과 {rows.length}건
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">답변은 참가자와 연결되어 있지 않습니다.</p>
        </div>
        <CsvDownload
          filename={`edu-poten-만족도조사-${title}${trial ? "-시험" : ""}.csv`}
          rows={[
            [...basic.map((b) => b.q), ...rating.map((r) => `${r.q} (5점 만점)`), ...open],
            ...rows.map(({ answers: a }) => [...a.basic.map((v) => v ?? ""), ...a.rating.map(label), ...a.open.map((v) => v ?? "")]),
          ]}
        />
      </div>
      {children}
      {rows.length > 0 && (
        <>
          {basic.map((b, i) => (
            <SurveyTally key={b.q} question={b.q} items={b.options.map((o) => ({ label: o, n: rows.filter((r) => r.answers.basic[i] === o).length }))} percent={percent} />
          ))}
          {rating.map((r, i) => {
            const all = rows.map((x) => x.answers.rating[i])
            const values = all.filter((v): v is number => v !== null && v !== SURVEY_SKIP)
            const mean = values.length ? (values.reduce((a, b) => a + b, 0) / values.length).toFixed(2) : "-"
            const items = scale.map((x, k) => ({ label: x, n: values.filter((v) => v === 5 - k).length }))
            if (r.skip) items.push({ label: skip, n: all.filter((v) => v === SURVEY_SKIP).length })
            return <SurveyTally key={r.q} question={r.q} note={`평균 ${mean} / 5`} items={items} percent={percent} />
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
          <details className="rounded-lg border p-4">
            <summary className="cursor-pointer font-semibold">답변 하나씩 보기 (잘못 낸 답변 정리)</summary>
            <ul className="mt-4 space-y-3">
              {rows.map(({ id, answers: a }) => (
                <li key={id} className="flex flex-col gap-3 rounded-lg border p-4 text-sm md:flex-row md:items-center md:justify-between">
                  <p className="min-w-0 leading-relaxed break-words">
                    {a.basic.join(" · ")} / {a.rating.map(label).join(", ")}
                    {a.open.some(Boolean) && <span className="block text-muted-foreground">{a.open.filter(Boolean).join(" / ")}</span>}
                  </p>
                  <ConfirmSubmit action={deletePotenSurveyAnswer.bind(null, id)} confirmMessage="이 답변을 삭제할까요? 되돌릴 수 없습니다." />
                </li>
              ))}
            </ul>
          </details>
        </>
      )}
    </section>
  )
}
