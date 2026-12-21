import { knsuChallenge } from "@/content/site"
import type { ChallengeSubmission, ChallengeTrack } from "@/lib/types"

/** 체험 데모에서 쓰는 상태 모양과 계산 함수 (서버 저장 없음) */

export type DemoRole = "participant" | "mentor" | "judge" | "admin"
export type DemoStage = "open" | "mentoring" | "review" | "award"
export type DemoTab = "mentors" | "submit" | "review" | "showcase"
export type RequestKind = "consulting" | "mid"

export interface MentorRequest {
  id: string
  mentorId: string
  kind: RequestKind
  requester: string
  problem: string
  tried: string
  question: string
  status: "pending" | "accepted" | "done"
  feedback: string
}

/** 체험 참가자 본인을 가리키는 이름과 제출작 id */
export const ME = "나 (체험 참가자)"
export const MY_SUBMISSION_ID = "mine"

export const seedRequests: MentorRequest[] = [
  { id: "r1", mentorId: "m1", kind: "consulting", requester: "예시 참가자 1", problem: "회의록 정리에 시간이 많이 듭니다.", tried: "ChatGPT로 요약해 봤지만 형식이 매번 달랐습니다.", question: "부서 양식에 맞게 일정하게 받으려면 어떻게 해야 하나요?", status: "accepted", feedback: "" },
  { id: "r2", mentorId: "m2", kind: "consulting", requester: "예시 참가자 2", problem: "훈련 기록을 분석해 보고 싶습니다.", tried: "엑셀로 기록만 하고 있습니다.", question: "3주 안에 어디까지 하면 좋을까요?", status: "done", feedback: "주간 컨디션 요약 하나에 집중해 보세요. 기록 항목을 먼저 5개로 정하면 좋습니다." },
  { id: "r3", mentorId: "m1", kind: "consulting", requester: "예시 참가자 3", problem: "시설 예약 문의가 반복됩니다.", tried: "자주 묻는 질문을 정리했습니다.", question: "노코드 챗봇으로 만들 수 있을까요?", status: "pending", feedback: "" },
]

export const criteria = knsuChallenge.criteria

export const total = (scores: Record<string, number>) => criteria.reduce((sum, c) => sum + (scores[c.key] ?? 0), 0)

/** 심사위원 평균 점수 (심사가 없으면 null) */
export function averageScore(s: ChallengeSubmission) {
  if (s.reviews.length === 0) return null
  return Math.round((s.reviews.reduce((sum, r) => sum + total(r.scores), 0) / s.reviews.length) * 10) / 10
}

export interface RankedSubmission {
  submission: ChallengeSubmission
  avg: number
  rank: number
  grade: string | null
}

/** 트랙별 순위. 최종 제출되고 결격이 아니며 심사가 끝난 작품만 순위에 들어갑니다. 위에서부터 대상·최우수·우수·장려. */
export function rankTrack(list: ChallengeSubmission[], track: ChallengeTrack): RankedSubmission[] {
  const grades = knsuChallenge.awards.flatMap((a) => Array.from({ length: a.count }, () => a.grade))
  return list
    .filter((s) => s.track === track && s.status === "submitted" && s.reviews.length > 0)
    .map((s) => ({ submission: s, avg: averageScore(s) ?? 0 }))
    .sort((a, b) => b.avg - a.avg)
    .map((x, i) => ({ ...x, rank: i + 1, grade: grades[i] ?? null }))
}

export const trackLabel = (t: ChallengeTrack) => knsuChallenge.tracks.find((x) => x.key === t)?.name ?? t
export const trackTag = (t: ChallengeTrack) => knsuChallenge.tracks.find((x) => x.key === t)?.tag ?? t
