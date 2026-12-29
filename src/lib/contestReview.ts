import { knsu2026 } from "@/content/site"
import type { ContestFileKind, ContestTrack } from "@/lib/contest"

/** 공모전 심사: 심사위원 화면과 관리자 집계가 함께 쓰는 형식과 계산 */
export type CriterionKey = "creativity" | "effect" | "ethics" | "spread"
export const CRITERIA = knsu2026.criteria as { key: CriterionKey; label: string; max: number; desc: string }[]
/** 본상에 필요한 최저 평균 */
export const MIN_AWARD_SCORE = 60
export const JUDGES_PER_TRACK = 3

export type CheckStatus = "pending" | "ok" | "fix" | "excluded"
export const CHECK_LABEL: Record<CheckStatus, string> = { pending: "점검 전", ok: "심사 대상", fix: "보완 필요", excluded: "제외" }

export interface ScoreValues extends Record<CriterionKey, number | null> {
  recused: boolean
  comment: string | null
}

/** 심사위원이 보는 작품. 참가자를 알 수 있는 정보는 들어 있지 않습니다. */
export interface JudgeWork {
  id: string
  receiptNo: string
  title: string
  topic: string
  summary: string
  resultUrl: string | null
  videoUrl: string | null
  files: { id: string; kind: ContestFileKind; ext: string; size: number }[]
  score: ScoreValues | null
}

export interface JudgeHome {
  name: string
  track: ContestTrack
  pledged: boolean
  submittedAt: string | null
  finalized: boolean
  works: JudgeWork[]
}

export interface JudgeRow {
  id: string
  track: ContestTrack
  name: string
  affiliation: string | null
  is_external: boolean
  code: string
  pledged_at: string | null
  submitted_at: string | null
}

export interface ReviewRow {
  entry_id: string
  check_status: CheckStatus
  check_note: string | null
  award: string | null
}

export interface ScoreRow extends ScoreValues {
  judge_id: string
  entry_id: string
}

/** 네 기준을 모두 채웠을 때의 합계. 하나라도 비었거나 심사 제외면 null */
export function totalOf(s: ScoreValues | null | undefined): number | null {
  if (!s || s.recused) return null
  let sum = 0
  for (const { key } of CRITERIA) {
    const v = s[key]
    if (v == null) return null
    sum += v
  }
  return sum
}
export const isScored = (s: ScoreValues | null | undefined) => !!s && (s.recused || totalOf(s) !== null)

export interface RankedWork {
  entryId: string
  average: number | null
  effect: number
  creativity: number
  /** 같은 순위가 둘 이상이면 심의로 정합니다. */
  rank: number | null
  tied: boolean
  award: string | null
}

const mean = (v: number[]) => v.reduce((a, b) => a + b, 0) / v.length
// 나눗셈 오차로 동점이 갈리지 않게 비교합니다.
const same = (a: number, b: number) => Math.abs(a - b) < 1e-9
const compare = (a: RankedWork, b: RankedWork) => {
  for (const k of ["average", "effect", "creativity"] as const) {
    const [x, y] = [a[k] ?? -1, b[k] ?? -1]
    if (!same(x, y)) return y - x
  }
  return 0
}

/** 한 트랙의 순위: 심사 제외를 뺀 위원 점수의 단순 평균 → AI 활용의 적절성·효과 → 창의성·독창성 */
export function rankWorks(entryIds: string[], judges: JudgeRow[], scores: ScoreRow[], reviews: ReviewRow[]): RankedWork[] {
  const judgeIds = new Set(judges.map((j) => j.id))
  const list = entryIds.map((entryId): RankedWork => {
    const own = scores.filter((s) => s.entry_id === entryId && judgeIds.has(s.judge_id) && totalOf(s) !== null)
    return {
      entryId,
      average: own.length ? mean(own.map((s) => totalOf(s)!)) : null,
      effect: own.length ? mean(own.map((s) => s.effect!)) : 0,
      creativity: own.length ? mean(own.map((s) => s.creativity!)) : 0,
      rank: null,
      tied: false,
      award: reviews.find((r) => r.entry_id === entryId)?.award ?? null,
    }
  })
  list.sort(compare)
  for (const w of list) {
    if (w.average === null) continue
    const equals = list.filter((x) => x.average !== null && compare(x, w) === 0)
    w.rank = list.indexOf(equals[0]) + 1
    w.tied = equals.length > 1
  }
  return list
}

export const canAward = (w: RankedWork) => w.average !== null && w.average > MIN_AWARD_SCORE - 1e-9

export const awardsOf = (track: ContestTrack) =>
  knsu2026.awards.find((a) => a.track === track)!.rows.map((r) => ({ grade: r.grade, count: Number.parseInt(r.count, 10) }))

/** 순위대로 채운 등급. 동점 작품이 등급 경계나 정원에 걸리면 비워 두고 심의로 정하게 합니다. */
export function suggestAwards(track: ContestTrack, ranked: RankedWork[]): Map<string, string> {
  const slots = awardsOf(track).flatMap((a) => Array<string>(a.count).fill(a.grade))
  const eligible = ranked.filter(canAward)
  const out = new Map<string, string>()
  for (const [i, w] of eligible.entries()) {
    const group = eligible.flatMap((x, k) => (x.rank === w.rank ? [slots[k]] : []))
    if (slots[i] && group.every((g) => g === slots[i])) out.set(w.entryId, slots[i])
  }
  return out
}

export interface ReviewData {
  judges: JudgeRow[]
  scores: ScoreRow[]
  reviews: ReviewRow[]
  /** announced_at은 결과용 SQL을 실행한 뒤에 생깁니다. */
  state: { note: string | null; finalized_at: string | null; announced_at?: string | null } | null
  entries: { id: string; receipt_no: string; track: ContestTrack; name: string; student_no: string | null; department: string }[]
  works: { entry_id: string; title: string }[]
}

/** 트랙별 심사 대상과 진행 상황 */
export function trackReview(d: ReviewData, track: ContestTrack) {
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
    ranked: rankWorks(targets, judges, d.scores, d.reviews),
    done: judges.length > 0 && judges.every((j) => j.submitted_at && targets.every((id) => isScored(d.scores.find((s) => s.judge_id === j.id && s.entry_id === id)))),
  }
}
