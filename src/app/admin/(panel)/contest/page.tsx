import { Suspense } from "react"
import Link from "next/link"
import { deleteContestEntry, deleteTrialEntries } from "@/app/actions/contestAdmin"
import { AdminLoading, AdminPageHeader } from "@/components/admin/AdminPageHeader"
import { ConfirmSubmit } from "@/components/admin/ConfirmSubmit"
import { ContestMentoringButtons } from "@/components/admin/ContestMentoringButtons"
import { ContestTopicReply } from "@/components/admin/ContestTopicReply"
import { ContestWorks, type ContestFileRow, type ContestWorkRow } from "@/components/admin/ContestWorks"
import { CsvDownload } from "@/components/admin/CsvDownload"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { knsu2026 } from "@/content/site"
import { requireAdmin } from "@/lib/admin"
import {
  CONTEST_STAFF_LABEL,
  CONTEST_TRACK_LABEL,
  CONTEST_TRIAL_PREFIX,
  formatKst,
  MENTORING_CAPACITY,
  MENTORING_STATUS_LABEL,
  type ContestStaffType,
  type ContestTrack,
  type MentoringStatus,
} from "@/lib/contest"
import type { ReviewRow } from "@/lib/contestReview"
import { cn } from "@/lib/utils"

type SP = PageProps<"/admin/contest">["searchParams"]

interface EntryRow {
  id: string
  created_at: string
  receipt_no: string
  track: ContestTrack
  name: string
  student_no: string | null
  department: string
  staff_type: ContestStaffType | null
  phone: string
  photo_consent: boolean
  mentoring_status: MentoringStatus
  mentoring_question: string | null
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

const Empty = ({ children }: { children: React.ReactNode }) => (
  <p className="rounded-xl border bg-white py-12 text-center text-sm text-muted-foreground">{children}</p>
)

async function ContestPanel({ searchParams }: { searchParams: SP }) {
  const { tab } = await searchParams
  const current = tab === "topics" || tab === "mentoring" || tab === "works" ? tab : "entries"
  const { supabase } = await requireAdmin()
  const [entriesRes, topicsRes, worksRes, filesRes, reviewsRes] = await Promise.all([
    supabase.from("contest_entries").select("*").order("created_at", { ascending: false }),
    supabase.from("contest_topics").select("*").order("created_at", { ascending: true }),
    supabase.from("contest_submissions").select("*").order("submitted_at", { ascending: true }),
    supabase.from("contest_files").select("*").eq("attached", "true").order("created_at", { ascending: true }),
    supabase.from("contest_reviews").select("*"),
  ])
  const error = entriesRes.error ?? topicsRes.error
  if (error) {
    return (
      <p className="rounded-xl bg-destructive/10 p-4 text-sm text-destructive">
        공모전 자료를 불러오지 못했습니다. supabase/contest-knsu-2026.sql을 실행했는지 확인해 주세요. ({error.message})
      </p>
    )
  }

  const entries = (entriesRes.data ?? []) as EntryRow[]
  const byId = new Map(entries.map((e) => [e.id, e]))
  // 회신을 기다리는 글을 먼저 보여 줍니다.
  const topics = ((topicsRes.data ?? []) as TopicRow[]).sort((a, b) => Number(!!a.reply) - Number(!!b.reply))
  const works = (worksRes.data ?? []) as ContestWorkRow[]
  const waiting = topics.filter((t) => !t.reply).length
  const mentoring = entries.filter((e) => e.mentoring_status !== "none").reverse()
  const selected = mentoring.filter((e) => e.mentoring_status === "selected").length

  const who = (e: EntryRow) => `${CONTEST_TRACK_LABEL[e.track]}${e.staff_type ? `(${CONTEST_STAFF_LABEL[e.staff_type]})` : ""} · ${e.department} · ${e.name}`
  const trial = entries.filter((e) => e.name.startsWith(CONTEST_TRIAL_PREFIX) && Date.parse(e.created_at) < Date.parse(knsu2026.applyStart)).length
  const tabs = [
    { value: "entries", label: `참가 신청 ${entries.length}` },
    { value: "topics", label: `주제 컨설팅 (회신 대기 ${waiting})` },
    { value: "mentoring", label: `멘토링 선발 ${selected}/${MENTORING_CAPACITY} (신청 ${mentoring.length})` },
    { value: "works", label: `작품 제출 ${works.length}/${entries.length}` },
  ]

  return (
    <>
      <div className="mb-4 flex flex-wrap gap-2">
        {tabs.map((t) => (
          <Link
            key={t.value}
            href={t.value === "entries" ? "/admin/contest" : `/admin/contest?tab=${t.value}`}
            className={cn("rounded-lg border px-3 py-1.5 text-sm font-medium", current === t.value ? "border-brand bg-brand-soft text-brand" : "bg-white text-muted-foreground")}
          >
            {t.label}
          </Link>
        ))}
        <Link href="/admin/contest/review" className="rounded-lg border bg-white px-3 py-1.5 text-sm font-medium text-muted-foreground">
          심사·집계 →
        </Link>
        <Link href="/admin/contest/survey" className="rounded-lg border bg-white px-3 py-1.5 text-sm font-medium text-muted-foreground">
          만족도 조사·마일리지 →
        </Link>
        <Link href="/admin/contest/showcase" className="rounded-lg border bg-white px-3 py-1.5 text-sm font-medium text-muted-foreground">
          사진·사례집·적용 현황 →
        </Link>
        <Link href="/admin/contest/purge" className="rounded-lg border bg-white px-3 py-1.5 text-sm font-medium text-muted-foreground">
          개인정보 파기 →
        </Link>
      </div>

      {current === "entries" && (
        <>
          {trial > 0 && (
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-950">
              <p>
                <b>시험 운영 때 받은 신청이 {trial}건 있습니다.</b> 같은 연락처나 학번으로는 다시 신청할 수 없으니, 1월 4일 신청을 시작하기 전에 지워 주세요.
              </p>
              <ConfirmSubmit
                action={deleteTrialEntries}
                label="시험 신청 모두 지우기"
                confirmMessage={`이름이 '${CONTEST_TRIAL_PREFIX}'으로 시작하는 신청 ${trial}건을 올린 글, 작품, 파일까지 모두 지웁니다. 되돌릴 수 없습니다.`}
              />
            </div>
          )}
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-sm text-muted-foreground">
            <span>
              트랙 A {entries.filter((e) => e.track === "student").length}명 · 트랙 B {entries.filter((e) => e.track === "staff").length}명
            </span>
            <CsvDownload
              filename="knsu-2026-참가신청.csv"
              rows={[
                ["접수번호", "트랙", "구분", "이름", "학번", "학과·소속", "연락처", "사진 동의", "멘토링", "접수 시각"],
                ...entries.map((e) => [
                  e.receipt_no,
                  CONTEST_TRACK_LABEL[e.track],
                  e.staff_type ? CONTEST_STAFF_LABEL[e.staff_type] : "재학생",
                  e.name,
                  e.student_no ?? "",
                  e.department,
                  // 엑셀이 앞자리 0을 지우지 않게 하이픈을 넣습니다.
                  e.phone.replace(/^(02|\d{3})(\d{3,4})(\d{4})$/, "$1-$2-$3"),
                  e.photo_consent ? "동의" : "미동의",
                  MENTORING_STATUS_LABEL[e.mentoring_status],
                  formatKst(e.created_at),
                ]),
              ]}
            />
          </div>
          {entries.length === 0 ? (
            <Empty>아직 참가 신청이 없습니다.</Empty>
          ) : (
            <div className="rounded-xl border bg-white">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>접수번호</TableHead>
                    <TableHead>트랙</TableHead>
                    <TableHead>이름</TableHead>
                    <TableHead>학과·소속</TableHead>
                    <TableHead>학번</TableHead>
                    <TableHead>연락처</TableHead>
                    <TableHead>사진 동의</TableHead>
                    <TableHead>접수</TableHead>
                    <TableHead />
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {entries.map((e) => (
                    <TableRow key={e.id}>
                      <TableCell className="font-mono text-sm">{e.receipt_no}</TableCell>
                      <TableCell>
                        {CONTEST_TRACK_LABEL[e.track]}
                        {e.staff_type && ` · ${CONTEST_STAFF_LABEL[e.staff_type]}`}
                      </TableCell>
                      <TableCell className="font-medium">{e.name}</TableCell>
                      <TableCell>{e.department}</TableCell>
                      <TableCell>{e.student_no ?? "-"}</TableCell>
                      <TableCell>{e.phone}</TableCell>
                      <TableCell>{e.photo_consent ? "동의" : "미동의"}</TableCell>
                      <TableCell className="text-muted-foreground">{formatKst(e.created_at)}</TableCell>
                      <TableCell>
                        <ConfirmSubmit
                          action={deleteContestEntry.bind(null, e.id)}
                          confirmMessage={`${e.name} 님의 신청과 올린 주제, 제출한 작품을 모두 삭제할까요? 되돌릴 수 없습니다.`}
                        />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </>
      )}

      {current === "works" &&
        (worksRes.error || filesRes.error ? (
          <p className="rounded-xl bg-destructive/10 p-4 text-sm text-destructive">
            제출 자료를 불러오지 못했습니다. supabase/contest-knsu-2026-submit.sql을 실행했는지 확인해 주세요. ({(worksRes.error ?? filesRes.error)?.message})
          </p>
        ) : works.length === 0 ? (
          <Empty>아직 제출된 작품이 없습니다.</Empty>
        ) : (
          <ContestWorks entries={entries} works={works} files={(filesRes.data ?? []) as ContestFileRow[]} reviews={reviewsRes.error ? null : (reviewsRes.data as ReviewRow[])} />
        ))}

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
                    {e && who(e)} · {formatKst(t.created_at)}
                  </p>
                  <p className="mt-1 text-lg font-bold break-words">{t.title}</p>
                  <p className="mt-2 leading-relaxed break-words whitespace-pre-wrap">{t.body}</p>
                  <ContestTopicReply id={t.id} reply={t.reply} repliedBy={t.replied_by} />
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
            <p className="mb-3 text-sm text-muted-foreground">선발 결과는 저장하는 즉시 신청자 화면에 보입니다. 1월 18일에 한꺼번에 처리해 주세요.</p>
            <ul className="space-y-3">
              {mentoring.map((e) => (
                <li key={e.id} className="flex flex-col gap-3 rounded-xl border bg-white p-5 md:flex-row md:items-start md:justify-between">
                  <div className="min-w-0">
                    <p className="font-bold">
                      {who(e)}
                      <span className={cn("ml-2 rounded px-2 py-0.5 text-xs font-semibold", e.mentoring_status === "selected" ? "bg-emerald-50 text-emerald-700" : "bg-muted text-muted-foreground")}>
                        {MENTORING_STATUS_LABEL[e.mentoring_status]}
                      </span>
                    </p>
                    <p className="mt-1 text-sm text-muted-foreground">{e.phone}</p>
                    <p className="mt-2 leading-relaxed break-words whitespace-pre-wrap">{e.mentoring_question}</p>
                  </div>
                  <ContestMentoringButtons id={e.id} status={e.mentoring_status} />
                </li>
              ))}
            </ul>
          </>
        ))}
    </>
  )
}

export default function AdminContestPage({ searchParams }: PageProps<"/admin/contest">) {
  return (
    <>
      <AdminPageHeader title="한국체대 공모전" description="2026 AI 활용 사례 공모전의 참가 신청, 주제 컨설팅 회신, 라이브 멘토링 선발, 작품 제출을 관리합니다." />
      <Suspense fallback={<AdminLoading />}>
        <ContestPanel searchParams={searchParams} />
      </Suspense>
    </>
  )
}
