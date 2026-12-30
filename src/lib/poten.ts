import { eduPoten } from "@/content/site"
import type { ContestPhase, ContestTopic, MentoringStatus } from "@/lib/contest"

/** 이노 에듀-포텐: 신청자 화면과 관리자 화면이 함께 쓰는 형식 */
export type PotenTrack = (typeof eduPoten.tracks)[number]["key"]

/** 멘토링 선발 인원 (트랙별) */
export const POTEN_MENTORING_CAPACITY = 3

export interface PotenMember {
  name: string
  studentNo: string
  department: string
}

/** 접수번호와 연락처로 조회한 내 신청 (poten_lookup 결과). members의 첫 사람이 대표자입니다. */
export interface PotenMine {
  receiptNo: string
  track: PotenTrack
  teamName: string | null
  isTrial: boolean
  createdAt: string
  mentoringStatus: MentoringStatus
  members: PotenMember[]
  topics: ContestTopic[]
}

export const potenTrack = (key: string) => eduPoten.tracks.find((t) => t.key === key)

/** 시험 운영: 끝나는 시각까지 누구나 신청 기능을 써 볼 수 있습니다. 이때 넣은 신청은 시험(is_trial)으로 따로 저장합니다. */
export const isPotenTrial = () => Date.now() < Date.parse(eduPoten.trialEnd)

/** 참가 신청·주제 컨설팅·멘토링 신청 기간. 학교가 확정하기 전(confirmed: false)에는 시작일이 되어도 열리지 않습니다. */
export function potenApplyPhase(): ContestPhase {
  if (process.env.NODE_ENV === "development" || isPotenTrial()) return "open"
  const now = Date.now()
  if (!eduPoten.confirmed || now < Date.parse(eduPoten.applyStart)) return "before"
  return now > Date.parse(eduPoten.applyEnd) ? "after" : "open"
}
