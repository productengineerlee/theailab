import { Download, ExternalLink } from "lucide-react"
import { checkPotenWork } from "@/app/actions/potenReviewAdmin"
import { ContestCheckForm } from "@/components/admin/ContestCheckForm"
import { CsvDownload } from "@/components/admin/CsvDownload"
import { eduPoten, eduPotenForm } from "@/content/site"
import { formatKst, formatSize } from "@/lib/contest"
import { potenFileFields, type PotenFileKind, type PotenTrack } from "@/lib/poten"
import type { PotenReviewRow } from "@/lib/potenReview"

export interface PotenWorkRow {
  entry_id: string
  submitted_at: string
  title: string
  summary: string
  result_url: string | null
}

export interface PotenFileRow {
  id: string
  entry_id: string
  kind: PotenFileKind
  name: string
  size: number
}

interface PotenWorksProps {
  /** who는 '팀 이름 (대표 이름)' 또는 '학과 이름' */
  entries: { id: string; receipt_no: string; track: PotenTrack; is_trial: boolean; who: string }[]
  works: PotenWorkRow[]
  files: PotenFileRow[]
  reviews: PotenReviewRow[]
}

const linkClass = "flex items-start gap-1.5 font-medium break-all hover:text-brand"

/** 제출된 작품 목록 (트랙별) */
export function PotenWorks({ entries, works, files, reviews }: PotenWorksProps) {
  const rows = entries.flatMap((e) => {
    const work = works.find((w) => w.entry_id === e.id)
    return work ? [{ e, work, files: files.filter((f) => f.entry_id === e.id) }] : []
  })
  const isLate = (w: PotenWorkRow) => Date.parse(w.submitted_at) > Date.parse(eduPoten.submitEnd)
  return (
    <>
      <div className="mb-3 flex justify-end">
        <CsvDownload
          filename="edu-poten-작품제출.csv"
          rows={[
            ["접수번호", "시험", "트랙", "참가자", "작품 제목", "작품 소개", "링크", "파일", "제출 시각", "마감 후 제출"],
            ...rows.map(({ e, work: w, files: fs }) => [
              e.receipt_no,
              e.is_trial ? "시험" : "",
              eduPoten.tracks.find((k) => k.key === e.track)?.name ?? "",
              e.who,
              w.title,
              w.summary,
              w.result_url ?? "",
              fs.map((f) => f.name).join(" / "),
              formatKst(w.submitted_at),
              isLate(w) ? "예" : "",
            ]),
          ]}
        />
      </div>
      {eduPoten.tracks.map((k) => {
        const list = rows.filter((r) => r.e.track === k.key)
        return (
          <section key={k.key} className="mb-8">
            <h2 className="mb-3 text-lg font-bold">
              {k.name} {list.length}편
            </h2>
            <ul className="space-y-4">
              {list.map(({ e, work: w, files: fs }) => (
                <li key={e.id} className="rounded-xl border bg-white p-5">
                  <p className="text-sm text-muted-foreground">
                    <span className="font-mono">{e.receipt_no}</span> · {e.who} · {formatKst(w.submitted_at)} 제출
                    {isLate(w) && <span className="ml-2 rounded bg-amber-50 px-2 py-0.5 text-xs font-semibold text-amber-700">마감 후 제출</span>}
                    {e.is_trial && <span className="ml-2 rounded bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-900">시험</span>}
                  </p>
                  <p className="mt-1 text-lg font-bold break-words">{w.title}</p>
                  <p className="mt-2 leading-relaxed break-words whitespace-pre-wrap">{w.summary}</p>
                  <dl className="mt-4 space-y-2 border-t pt-4 text-sm">
                    {potenFileFields(e.track).map(({ kind, label }) => (
                      <div key={kind} className="grid gap-1 md:grid-cols-[10rem_1fr]">
                        <dt className="text-muted-foreground">{label}</dt>
                        <dd className="space-y-1">
                          {fs
                            .filter((f) => f.kind === kind)
                            .map((f) => (
                              <a key={f.id} href={`/admin/edu-poten/file/${f.id}`} className={linkClass}>
                                <Download className="mt-0.5 size-4 shrink-0" /> {f.name} ({formatSize(f.size)})
                              </a>
                            ))}
                          {kind === "result" && w.result_url && (
                            <a href={w.result_url} target="_blank" rel="noopener noreferrer" className={linkClass} aria-label={`${eduPotenForm.submit.resultUrl} 새 창으로 열기`}>
                              <ExternalLink className="mt-0.5 size-4 shrink-0" /> {w.result_url}
                            </a>
                          )}
                        </dd>
                      </div>
                    ))}
                  </dl>
                  <ContestCheckForm save={checkPotenWork.bind(null, e.id)} review={reviews.find((r) => r.entry_id === e.id)} />
                </li>
              ))}
            </ul>
          </section>
        )
      })}
    </>
  )
}
