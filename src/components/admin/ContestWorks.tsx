import { Download, ExternalLink } from "lucide-react"
import { checkContestWork } from "@/app/actions/contestReviewAdmin"
import { ContestCheckForm } from "@/components/admin/ContestCheckForm"
import { CsvDownload } from "@/components/admin/CsvDownload"
import { knsu2026, knsu2026Form } from "@/content/site"
import { CONTEST_STAFF_LABEL, CONTEST_TRACK_LABEL, formatKst, formatSize, type ContestFileKind, type ContestStaffType, type ContestTrack } from "@/lib/contest"
import type { ReviewRow } from "@/lib/contestReview"

export interface ContestWorkRow {
  entry_id: string
  submitted_at: string
  title: string
  topic: string
  summary: string
  result_url: string | null
  video_url: string | null
}

export interface ContestFileRow {
  id: string
  entry_id: string
  kind: ContestFileKind
  name: string
  size: number
}

interface ContestWorksProps {
  entries: { id: string; receipt_no: string; track: ContestTrack; staff_type: ContestStaffType | null; name: string; department: string }[]
  works: ContestWorkRow[]
  files: ContestFileRow[]
  /** 사전 점검 상태. 심사용 SQL을 실행하기 전이면 null */
  reviews: ReviewRow[] | null
}

const kinds: ContestFileKind[] = ["report", "result", "extra"]
const labels = knsu2026Form.submit.files

/** 제출된 작품 목록. 트랙별로 나누고, 마감 뒤에 바뀐 제출을 표시합니다. */
export function ContestWorks({ entries, works, files, reviews }: ContestWorksProps) {
  const byEntry = new Map(works.map((w) => [w.entry_id, w]))
  const rows = entries.flatMap((e) => {
    const work = byEntry.get(e.id)
    return work ? [{ e, work, files: files.filter((f) => f.entry_id === e.id) }] : []
  })
  const isLate = (w: ContestWorkRow) => Date.parse(w.submitted_at) > Date.parse(knsu2026.submitEnd)
  const trackOf = (e: ContestWorksProps["entries"][number]) => CONTEST_TRACK_LABEL[e.track] + (e.staff_type ? ` (${CONTEST_STAFF_LABEL[e.staff_type]})` : "")

  return (
    <>
      <div className="mb-3 flex justify-end">
        <CsvDownload
          filename="knsu-2026-작품제출.csv"
          rows={[
            ["접수번호", "트랙", "이름", "학과·소속", "작품 제목", "응모 주제", "작품 소개", "결과물 링크", "시연 영상 링크", "파일", "제출 시각", "마감 후 제출"],
            ...rows.map(({ e, work: w, files: fs }) => [
              e.receipt_no, trackOf(e), e.name, e.department, w.title, w.topic, w.summary, w.result_url ?? "", w.video_url ?? "",
              fs.map((f) => `${labels[f.kind].label}: ${f.name}`).join(" / "), formatKst(w.submitted_at), isLate(w) ? "예" : "",
            ]),
          ]}
        />
      </div>
      {(["student", "staff"] as const).map((track) => {
        const list = rows.filter((r) => r.e.track === track)
        return (
          <section key={track} className="mb-8">
            <h2 className="mb-3 text-lg font-bold">
              트랙 {CONTEST_TRACK_LABEL[track]} {list.length}편
            </h2>
            <ul className="space-y-4">
              {list.map(({ e, work: w, files: fs }) => (
                <li key={e.id} className="rounded-xl border bg-white p-5">
                  <p className="text-sm text-muted-foreground">
                    <span className="font-mono">{e.receipt_no}</span> · {trackOf(e)} · {e.department} · {e.name} · {formatKst(w.submitted_at)} 제출
                    {isLate(w) && <span className="ml-2 rounded bg-amber-50 px-2 py-0.5 text-xs font-semibold text-amber-700">마감 후 제출</span>}
                  </p>
                  <p className="mt-1 text-lg font-bold break-words">{w.title}</p>
                  <p className="text-sm font-medium text-brand">{w.topic}</p>
                  <p className="mt-2 leading-relaxed break-words whitespace-pre-wrap">{w.summary}</p>
                  <dl className="mt-4 space-y-2 border-t pt-4 text-sm">
                    {kinds.map((kind) => {
                      const own = fs.filter((f) => f.kind === kind)
                      const url = kind === "result" ? w.result_url : null
                      if (own.length === 0 && !url) return null
                      return (
                        <div key={kind} className="grid gap-1 md:grid-cols-[10rem_1fr]">
                          <dt className="text-muted-foreground">{labels[kind].label}</dt>
                          <dd className="space-y-1">
                            {own.map((f) => (
                              <a key={f.id} href={`/admin/contest/file/${f.id}`} className="flex items-start gap-1.5 font-medium break-all hover:text-brand">
                                <Download className="mt-0.5 size-4 shrink-0" /> {f.name} ({formatSize(f.size)})
                              </a>
                            ))}
                            {url && <WorkLink url={url} />}
                          </dd>
                        </div>
                      )
                    })}
                    {w.video_url && (
                      <div className="grid gap-1 md:grid-cols-[10rem_1fr]">
                        <dt className="text-muted-foreground">시연 영상</dt>
                        <dd>
                          <WorkLink url={w.video_url} />
                        </dd>
                      </div>
                    )}
                  </dl>
                  {reviews && <ContestCheckForm save={checkContestWork.bind(null, e.id)} review={reviews.find((r) => r.entry_id === e.id)} />}
                </li>
              ))}
            </ul>
          </section>
        )
      })}
    </>
  )
}

function WorkLink({ url }: { url: string }) {
  return (
    <a href={url} target="_blank" rel="noopener noreferrer" className="flex items-start gap-1.5 font-medium break-all hover:text-brand">
      <ExternalLink className="mt-0.5 size-4 shrink-0" /> {url}
    </a>
  )
}
