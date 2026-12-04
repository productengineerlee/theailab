import { Clock } from "lucide-react"
import type { CurriculumRow } from "@/lib/types"

interface CurriculumBoardProps {
  rows: CurriculumRow[]
  className?: string
}

interface SessionGroup {
  session: string
  rows: CurriculumRow[]
}

/** 이어지는 같은 구분(예: 1일차)을 한 묶음으로 모읍니다. 구분이 비어 있으면 앞 묶음에 붙습니다. */
function groupBySession(rows: CurriculumRow[]): SessionGroup[] {
  const groups: SessionGroup[] = []
  for (const r of rows) {
    const last = groups.at(-1)
    if (last && (!r.session || r.session === last.session)) last.rows.push(r)
    else groups.push({ session: r.session, rows: [r] })
  }
  return groups
}

/** "3시간", "1.5시간"처럼 시간 단위로 적힌 경우만 더합니다. 하나라도 다르면 합계를 숨깁니다. */
function sumHours(rows: CurriculumRow[]): number | null {
  let total = 0
  for (const r of rows) {
    const m = r.time.trim().match(/^(\d+(?:\.\d+)?)\s*시간$/)
    if (!m) return null
    total += Number(m[1])
  }
  return total
}

/**
 * 과정 구성: 구분(일차·트랙)별 묶음 안에 모듈을 번호와 함께 나열합니다.
 * 표처럼 가로 스크롤이 생기지 않아 모바일에서도 그대로 읽힙니다.
 */
export function CurriculumBoard({ rows, className }: CurriculumBoardProps) {
  const groups = groupBySession(rows)
  const totalHours = sumHours(rows)
  // 묶음마다 이어지는 모듈 번호의 시작값
  const starts = groups.map((_, gi) => groups.slice(0, gi).reduce((n, g) => n + g.rows.length, 0))

  return (
    <div className={className}>
      <p className="mb-4 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
        {groups.length > 1 && groups.every((g) => g.session) && <span>{groups.length}개 구분</span>}
        <span>{rows.length}개 모듈</span>
        {totalHours !== null && <span>총 {totalHours}시간</span>}
      </p>

      <ol className="space-y-4">
        {groups.map((g, gi) => {
          const hours = sumHours(g.rows)
          return (
            <li
              key={`${gi}-${g.session}`}
              className="overflow-hidden rounded-2xl border bg-white md:grid md:grid-cols-[11rem_minmax(0,1fr)]"
            >
              {/* 구분 */}
              <div className="flex items-center justify-between gap-3 bg-brand-soft/60 px-5 py-4 md:flex-col md:items-start md:justify-start md:py-6">
                <p className="text-lg font-bold text-brand">{g.session || "과정"}</p>
                {hours !== null && <p className="text-sm font-medium text-muted-foreground">{hours}시간</p>}
              </div>

              {/* 모듈 */}
              <ul className="divide-y">
                {g.rows.map((r, ri) => {
                  const no = starts[gi] + ri + 1
                  return (
                    <li key={ri} className="flex gap-4 px-5 py-5 md:px-6">
                      <span
                        className="flex size-8 shrink-0 items-center justify-center rounded-full bg-brand/10 text-sm font-bold text-brand"
                        aria-hidden
                      >
                        {no}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
                          <h3 className="font-semibold">{r.topic}</h3>
                          {r.time && (
                            <span className="inline-flex items-center gap-1 text-sm text-muted-foreground">
                              <Clock className="size-3.5" aria-hidden />
                              {r.time}
                            </span>
                          )}
                        </div>
                        {r.content && (
                          <p className="mt-1.5 text-sm leading-relaxed text-pretty text-muted-foreground">
                            {r.content}
                          </p>
                        )}
                      </div>
                    </li>
                  )
                })}
              </ul>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
