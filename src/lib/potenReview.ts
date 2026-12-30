import { eduPoten } from "@/content/site"
import type { CheckStatus } from "@/lib/contestReview"
import type { PotenFileKind, PotenTrack, PotenWinner } from "@/lib/poten"

/** 에듀-포텐 심사: 심사위원 화면과 관리자 집계가 함께 쓰는 형식과 계산 */
export const POTEN_JUDGING = eduPoten.judging
export const potenCriteria = (track: PotenTrack) => eduPoten.criteria[track]

export interface PotenScore {
  /** potenCriteria 순서의 점수. 심사 제외면 null */
  scores: (number | null)[] | null
  recused: boolean
  comment: string | null
}

/** 심사위원이 보는 작품. 참가자를 알 수 있는 정보는 들어 있지 않습니다. */
export interface PotenJudgeWork {
  id: string
  receiptNo: string
  title: string
  summary: string
  resultUrl: string | null
  files: { id: string; kind: PotenFileKind; ext: string; size: number }[]
  score: PotenScore | null
}

export interface PotenJudgeHome {
  name: string
  track: PotenTrack
  isTrial: boolean
  pledged: boolean
  submittedAt: string | null
  finalized: boolean
  works: PotenJudgeWork[]
}

export interface PotenJudgeRow {
  id: string
  track: PotenTrack
  name: string
  affiliation: string | null
  is_external: boolean
  code: string
  pledged_at: string | null
  submitted_at: string | null
}

export interface PotenReviewRow {
  entry_id: string
  check_status: CheckStatus
  check_note: string | null
  award: string | null
}

export interface PotenScoreRow extends PotenScore {
  judge_id: string
  entry_id: string
}

/** 모든 항목을 채웠을 때의 합계. 하나라도 비었거나 심사 제외면 null */
export function potenTotal(s: PotenScore | null | undefined): number | null {
  if (!s || s.recused || !s.scores) return null
  let sum = 0
  for (const v of s.scores) {
    if (v === null) return null
    sum += v
  }
  return sum
}
export const isPotenScored = (s: PotenScore | null | undefined) => !!s && (s.recused || potenTotal(s) !== null)

export interface PotenRanked {
  entryId: string
  average: number | null
  rank: number | null
  /** 같은 순위가 둘 이상이면 심의로 정합니다. */
  tied: boolean
  award: string | null
}

const mean = (v: number[]) => v.reduce((a, b) => a + b, 0) / v.length

/** 한 트랙의 순위: 심사 제외를 뺀 위원 점수의 단순 평균 → 동점이면 POTEN_JUDGING.ties 항목의 평균 */
export function rankPoten(track: PotenTrack, entryIds: string[], judges: PotenJudgeRow[], scores: PotenScoreRow[], reviews: PotenReviewRow[]): PotenRanked[] {
  const ties = POTEN_JUDGING.ties.map((label) => potenCriteria(track).findIndex((c) => c.label === label))
  const judgeIds = new Set(judges.map((j) => j.id))
  const list = entryIds.map((entryId) => {
    const own = scores.filter((s) => s.entry_id === entryId && judgeIds.has(s.judge_id) && potenTotal(s) !== null)
    // 비교 순서대로: 평균 합계, 동점 처리 항목들
    const keys = own.length ? [mean(own.map((s) => potenTotal(s)!)), ...ties.map((i) => mean(own.map((s) => s.scores![i]!)))] : null
    return { entryId, keys, award: reviews.find((r) => r.entry_id === entryId)?.award ?? null }
  })
  const compare = (a: (typeof list)[number], b: (typeof list)[number]) => {
    if (!a.keys || !b.keys) return Number(!a.keys) - Number(!b.keys)
    // 나눗셈 오차로 동점이 갈리지 않게 비교합니다.
    const i = a.keys.findIndex((v, k) => Math.abs(v - b.keys![k]) > 1e-9)
    return i < 0 ? 0 : b.keys[i] - a.keys[i]
  }
  list.sort(compare)
  return list.map((w) => {
    const equals = w.keys ? list.filter((x) => x.keys && compare(x, w) === 0) : []
    return { entryId: w.entryId, average: w.keys?.[0] ?? null, rank: w.keys ? list.indexOf(equals[0]) + 1 : null, tied: equals.length > 1, award: w.award }
  })
}

export const canAwardPoten = (w: PotenRanked) => w.average !== null && w.average > POTEN_JUDGING.minAverage - 1e-9

/** 순위대로 채운 등급. 동점 작품이 등급 경계나 정원에 걸리면 비워 두고 심의로 정하게 합니다. */
export function suggestPotenAwards(track: PotenTrack, ranked: PotenRanked[]): Map<string, string> {
  const slots = eduPoten.awards[track].rows.flatMap((a) => Array<string>(a.count).fill(a.grade))
  const eligible = ranked.filter(canAwardPoten)
  const out = new Map<string, string>()
  for (const [i, w] of eligible.entries()) {
    const group = eligible.flatMap((x, k) => (x.rank === w.rank ? [slots[k]] : []))
    if (slots[i] && group.every((g) => g === slots[i])) out.set(w.entryId, slots[i])
  }
  return out
}

export interface PotenReviewData {
  judges: PotenJudgeRow[]
  scores: PotenScoreRow[]
  reviews: PotenReviewRow[]
  state: { note: string | null; finalized_at: string | null; announced_at: string | null } | null
  /** 등급을 정한 작품. 발표하면 이대로 공개됩니다. */
  winners: PotenWinner[]
  /** who는 '팀 이름 (대표 이름)' 또는 '학과 이름' */
  entries: { id: string; receipt_no: string; track: PotenTrack; who: string }[]
  works: { entry_id: string; title: string }[]
}

/** 트랙별 심사 대상과 진행 상황 */
export function trackPoten(d: PotenReviewData, track: PotenTrack) {
  const submitted = new Set(d.works.map((w) => w.entry_id))
  const inTrack = d.entries.filter((e) => e.track === track && submitted.has(e.id)).map((e) => e.id)
  const status = (id: string) => d.reviews.find((r) => r.entry_id === id)?.check_status ?? "pending"
  const targets = inTrack.filter((id) => status(id) === "ok")
  const judges = d.judges.filter((j) => j.track === track)
  return {
    total: inTrack.length,
    unchecked: inTrack.filter((id) => status(id) === "pending" || status(id) === "fix").length,
    targets,
    judges,
    ranked: rankPoten(track, targets, judges, d.scores, d.reviews),
    done: judges.length > 0 && judges.every((j) => j.submitted_at && targets.every((id) => isPotenScored(d.scores.find((s) => s.judge_id === j.id && s.entry_id === id)))),
  }
}
