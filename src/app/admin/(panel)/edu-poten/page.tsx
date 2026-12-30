import Link from "next/link"
import { Suspense } from "react"
import { deletePotenEntry, deletePotenTrials, replyPotenTopic, setPotenMentoring } from "@/app/actions/potenAdmin"
import { AdminLoading, AdminPageHeader } from "@/components/admin/AdminPageHeader"
import { ConfirmSubmit } from "@/components/admin/ConfirmSubmit"
import { ContestMentoringButtons } from "@/components/admin/ContestMentoringButtons"
import { ContestTopicReply } from "@/components/admin/ContestTopicReply"
import { CsvDownload } from "@/components/admin/CsvDownload"
import { PotenCasebook } from "@/components/admin/PotenCasebook"
import { PotenPurge } from "@/components/admin/PotenPurge"
import { PotenReview } from "@/components/admin/PotenReview"
import { PotenSurveyResults } from "@/components/admin/PotenSurveyResults"
import { PotenWorks, type PotenFileRow, type PotenWorkRow } from "@/components/admin/PotenWorks"
import { eduPoten } from "@/content/site"
import { requireAdmin } from "@/lib/admin"
import { formatKst, MENTORING_STATUS_LABEL, type MentoringStatus } from "@/lib/contest"
import { isPotenTrial, POTEN_MENTORING_CAPACITY, potenTrack, type PotenTrack } from "@/lib/poten"
import type { PotenReviewRow } from "@/lib/potenReview"
import { potenWho } from "@/lib/potenReviewData"
import { cn } from "@/lib/utils"

type SP = PageProps<"/admin/edu-poten">["searchParams"]

interface EntryRow {
  id: string
  created_at: string
  is_trial: boolean
  receipt_no: string
  track: PotenTrack
  team_name: string | null
  phone: string
  photo_consent: boolean
  mentoring_status: MentoringStatus
  mentoring_question: string | null
}

interface MemberRow {
  entry_id: string
  position: number
  name: string
  student_no: string
  department: string
}

interface TopicRow {
  id: string
  created_at: string
  entry_id: string
  title: string
  body: string
  reply: string | null
  replied_by: string | null
}

const BASE = "/admin/edu-poten"
const TABS = ["entries", "topics", "mentoring", "works", "review", "survey", "casebook", "purge"] as const

const Empty = ({ children }: { children: React.ReactNode }) => <p className="rounded-xl border bg-white py-12 text-center text-sm text-muted-foreground">{children}</p>
const TrialMark = () => <span className="rounded bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-900">시험</span>

async function PotenPanel({ searchParams }: { searchParams: SP }) {
  const { tab } = await searchParams
  const current = TABS.find((t) => t === tab) ?? "entries"
  const { supabase } = await requireAdmin()
  const [entriesRes, membersRes, topicsRes, worksRes, filesRes, reviewsRes, trialJudgesRes, trialAnswersRes, trialCloseRes] = await Promise.all([
    supabase.from("poten_entries").select("*").order("created_at", { ascending: false }),
    supabase.from("poten_members").select("*").order("position", { ascending: true }),
    supabase.from("poten_topics").select("*").order("created_at", { ascending: true }),
    supabase.from("poten_submissions").select("*").order("submitted_at", { ascending: true }),
    supabase.from("poten_files").select("id, entry_id, kind, name, size").eq("attached", true).order("created_at", { ascending: true }),
    supabase.from("poten_reviews").select("*"),
    supabase.from("poten_judges").select("id").eq("is_trial", true),
    supabase.from("poten_survey_answers").select("id").eq("is_trial", true),
    supabase.from("poten_close").select("*").eq("is_trial", true).maybeSingle(),
  ])
  const error = entriesRes.error ?? membersRes.error ?? topicsRes.error ?? worksRes.error ?? filesRes.error ?? reviewsRes.error ?? trialJudgesRes.error ?? trialAnswersRes.error ?? trialCloseRes.error
  if (error) {
    return (
      <p className="rounded-xl bg-destructive/10 p-4 text-sm text-destructive">
        에듀-포텐 자료를 불러오지 못했습니다. supabase/contest-edu-poten.sql, contest-edu-poten-submit.sql, contest-edu-poten-review.sql, contest-edu-poten-result.sql, contest-edu-poten-survey.sql, contest-edu-poten-close.sql을 모두 실행했는지 확인해 주세요. ({error.message})
      </p>
    )
  }

  const entries = (entriesRes.data ?? []) as EntryRow[]
  const members = (membersRes.data ?? []) as MemberRow[]
  // 회신을 기다리는 글을 먼저 보여 줍니다.
  const topics = ((topicsRes.data ?? []) as TopicRow[]).sort((a, b) => Number(!!a.reply) - Number(!!b.reply))
  const mentoring = entries.filter((e) => e.mentoring_status !== "none").reverse()
  const real = entries.filter((e) => !e.is_trial)
  const trial = entries.length - real.length
  const byId = new Map(entries.map((e) => [e.id, e]))
  const people = (id: string) => members.filter((m) => m.entry_id === id)
  const works = (worksRes.data ?? []) as PotenWorkRow[]
  const reviews = (reviewsRes.data ?? []) as PotenReviewRow[]
  const trialJudges = trialJudgesRes.data?.length ?? 0
  const trialAnswers = trialAnswersRes.data?.length ?? 0
  const trialClose = trialCloseRes.data
  const trialClosed = !!(trialClose?.casebook_path || trialClose?.report_submitted_on || trialClose?.purged_at)
  const person = (e: EntryRow) => potenWho(e.team_name, people(e.id)[0])
  const who = (e: EntryRow) => `${potenTrack(e.track)?.name} · ${person(e)}`

  const menu = [
    { key: "entries", href: BASE, label: "참가 신청", count: `${entries.length}` },
    { key: "topics", href: `${BASE}?tab=topics`, label: "주제 컨설팅", count: `회신 대기 ${topics.filter((t) => !t.reply).length}` },
    { key: "mentoring", href: `${BASE}?tab=mentoring`, label: "멘토링 선발", count: `신청 ${mentoring.length}` },
    { key: "works", href: `${BASE}?tab=works`, label: "작품 제출", count: `${works.length}/${entries.length}` },
    { key: "review", href: `${BASE}?tab=review`, label: "심사·집계", count: "" },
    { key: "survey", href: `${BASE}?tab=survey`, label: "만족도 조사", count: "" },
    { key: "casebook", href: `${BASE}?tab=casebook`, label: "사례집", count: "" },
    { key: "purge", href: `${BASE}?tab=purge`, label: "개인정보 파기", count: "" },
  ]

  return (
    <>
      <nav aria-label="에듀-포텐 관리 메뉴" className="sticky top-2 z-20 mb-6 rounded-xl border bg-white p-1.5 shadow-sm">
        <ul className="flex flex-wrap gap-1">
          {menu.map((m) => (
            <li key={m.key}>
              <Link
                href={m.href}
                aria-current={current === m.key ? "page" : undefined}
                className={cn("block rounded-lg px-3 py-2 text-sm font-medium transition-colors", current === m.key ? "bg-brand-soft text-brand" : "text-foreground/70 hover:bg-muted hover:text-foreground")}
              >
                {m.label}
                {m.count && <span className="ml-1.5 text-xs font-semibold opacity-75">{m.count}</span>}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {current === "entries" && (
        <>
          {(trial > 0 || trialJudges > 0 || trialAnswers > 0 || trialClosed) && (
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-950">
              <p>
                <b>
                  시험 운영 때 받은 신청이 {trial}건, 시험용 심사위원이 {trialJudges}명, 시험 조사 답변이 {trialAnswers}건 있습니다.{trialClosed && " 시험 사례집·파기 기록도 있습니다."}
                </b>{" "}
                실제 신청을 막지는 않지만, 신청을 시작하기 전에 지워 주세요.
              </p>
              <ConfirmSubmit action={deletePotenTrials} label="시험 신청 모두 지우기" confirmMessage={`시험 신청 ${trial}건을 참가자, 올린 글, 작품과 파일까지 모두 지우고, 시험용 심사위원 ${trialJudges}명과 점수, 시험 조사 답변 ${trialAnswers}건, 시험 사례집과 파기 기록도 지웁니다. 되돌릴 수 없습니다.`} />
            </div>
          )}
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-sm text-muted-foreground">
            <span>{eduPoten.tracks.map((k) => `${k.name} ${real.filter((e) => e.track === k.key).length}건`).join(" · ")} (시험 제외)</span>
            <CsvDownload
              filename="edu-poten-참가신청.csv"
              rows={[
                ["접수번호", "시험", "트랙", "팀 이름", "역할", "이름", "학번", "학과", "대표자 연락처", "사진 동의", "멘토링", "접수 시각"],
                ...entries.flatMap((e) =>
                  people(e.id).map((m) => [
                    e.receipt_no,
                    e.is_trial ? "시험" : "",
                    potenTrack(e.track)?.name ?? "",
                    e.team_name ?? "",
                    !e.team_name ? "개인" : m.position === 0 ? "대표자" : "팀원",
                    m.name,
                    m.student_no,
                    m.department,
                    // 엑셀이 앞의 0을 지우지 않게 줄표를 넣습니다.
                    e.phone.replace(/^(\d{2,3})(\d{3,4})(\d{4})$/, "$1-$2-$3"),
                    e.photo_consent ? "동의" : "미동의",
                    MENTORING_STATUS_LABEL[e.mentoring_status],
                    formatKst(e.created_at),
                  ]),
                ),
              ]}
            />
          </div>
          {entries.length === 0 ? (
            <Empty>아직 참가 신청이 없습니다.</Empty>
          ) : (
            <ul className="space-y-3">
              {entries.map((e) => (
                <li key={e.id} className="flex flex-col gap-4 rounded-xl border bg-white p-5 md:flex-row md:items-start md:justify-between">
                  <div className="min-w-0">
                    <p className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-sm">{e.receipt_no}</span>
                      <span className="font-bold break-words">
                        {potenTrack(e.track)?.name}
                        {e.team_name && ` · ${e.team_name}`}
                      </span>
                      {e.is_trial && <TrialMark />}
                    </p>
                    <ul className="mt-2 space-y-1">
                      {people(e.id).map((m) => (
                        <li key={m.position}>
                          <b className="font-semibold">{m.name}</b>
                          <span className="text-sm text-muted-foreground">
                            {" "}
                            {m.department} · {m.student_no}
                            {e.team_name && m.position === 0 && " · 대표자"}
                          </span>
                        </li>
                      ))}
                    </ul>
                    <p className="mt-2 text-sm text-muted-foreground">
                      {e.phone} · 사진 {e.photo_consent ? "동의" : "미동의"} · {formatKst(e.created_at)} 접수
                    </p>
                  </div>
                  <ConfirmSubmit action={deletePotenEntry.bind(null, e.id)} confirmMessage={`${e.receipt_no} 신청을 참가자, 올린 글, 작품과 파일까지 모두 삭제할까요? 되돌릴 수 없습니다.`} />
                </li>
              ))}
            </ul>
          )}
        </>
      )}

      {current === "works" &&
        (works.length === 0 ? (
          <Empty>아직 제출된 작품이 없습니다.</Empty>
        ) : (
          <PotenWorks entries={entries.map((e) => ({ ...e, who: person(e) }))} works={works} files={(filesRes.data ?? []) as PotenFileRow[]} reviews={reviews} />
        ))}

      {current === "review" && <PotenReview trial={isPotenTrial()} />}

      {current === "survey" && <PotenSurveyResults trial={isPotenTrial()} />}

      {current === "casebook" && <PotenCasebook trial={isPotenTrial()} />}

      {current === "purge" && <PotenPurge trial={isPotenTrial()} />}

      {current === "topics" &&
        (topics.length === 0 ? (
          <Empty>아직 올라온 주제가 없습니다.</Empty>
        ) : (
          <ul className="space-y-4">
            {topics.map((t) => {
              const e = byId.get(t.entry_id)
              return (
                <li key={t.id} className="rounded-xl border bg-white p-5">
                  <p className="text-sm text-muted-foreground">
                    {e && who(e)} · {formatKst(t.created_at)} {e?.is_trial && <TrialMark />}
                  </p>
                  <p className="mt-1 text-lg font-bold break-words">{t.title}</p>
                  <p className="mt-2 leading-relaxed break-words whitespace-pre-wrap">{t.body}</p>
                  <ContestTopicReply id={t.id} reply={t.reply} repliedBy={t.replied_by} save={replyPotenTopic} />
                </li>
              )
            })}
          </ul>
        ))}

      {current === "mentoring" &&
        (mentoring.length === 0 ? (
          <Empty>아직 멘토링 신청이 없습니다.</Empty>
        ) : (
          <>
            <p className="mb-3 text-sm text-muted-foreground">
              트랙마다 {POTEN_MENTORING_CAPACITY}팀(명)까지 선발합니다. 선발 결과는 저장하는 즉시 신청자 화면에 보이니, 발표일에 한꺼번에 처리해 주세요.
            </p>
            <ul className="space-y-3">
              {mentoring.map((e) => (
                <li key={e.id} className="flex flex-col gap-3 rounded-xl border bg-white p-5 md:flex-row md:items-start md:justify-between">
                  <div className="min-w-0">
                    <p className="flex flex-wrap items-center gap-2 font-bold">
                      {who(e)}
                      <span className={cn("rounded px-2 py-0.5 text-xs font-semibold", e.mentoring_status === "selected" ? "bg-emerald-50 text-emerald-700" : "bg-muted text-muted-foreground")}>
                        {MENTORING_STATUS_LABEL[e.mentoring_status]}
                      </span>
                      {e.is_trial && <TrialMark />}
                    </p>
                    <p className="mt-1 text-sm text-muted-foreground">{e.phone}</p>
                    <p className="mt-2 leading-relaxed break-words whitespace-pre-wrap">{e.mentoring_question}</p>
                  </div>
                  <ContestMentoringButtons id={e.id} status={e.mentoring_status} save={setPotenMentoring} />
                </li>
              ))}
            </ul>
          </>
        ))}
    </>
  )
}

export default function AdminPotenPage({ searchParams }: PageProps<"/admin/edu-poten">) {
  return (
    <>
      <AdminPageHeader title="2026 이노 에듀-포텐" description="참가 신청, 주제 컨설팅 회신, 전문가 멘토링 선발, 작품 제출과 심사, 만족도 조사, 사례집 공개와 개인정보 파기를 관리합니다." />
      <Suspense fallback={<AdminLoading />}>
        <PotenPanel searchParams={searchParams} />
      </Suspense>
    </>
  )
}
