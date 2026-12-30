import { eduPoten, eduPotenForm } from "@/content/site"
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

/** report: 결과보고서·제안서, result: 원고·콘텐츠·결과물 */
export type PotenFileKind = "report" | "result"

/** 제출한 작품 (poten_my_submission 결과) */
export interface PotenSubmission {
  submittedAt: string
  title: string
  summary: string
  resultUrl: string | null
  files: { id: string; kind: PotenFileKind; name: string; size: number }[]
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
  submission: PotenSubmission | null
  /** 관리자가 보완을 요청했을 때의 안내. 마감 뒤에도 다시 제출할 수 있습니다. */
  fixNote: string | null
  /** award는 발표한 뒤에만 채워집니다. 수상하지 못했으면 null */
  result: { announced: boolean; award: string | null }
  /** 만족도 조사에 참여한 사람 (members의 차례) */
  surveyed: number[]
}

/** 발표한 수상작 (poten_winner_list 결과). members는 대표자부터 */
export interface PotenWinner {
  track: PotenTrack
  award: string
  sort_order: number
  team_name: string | null
  members: Pick<PotenMember, "department" | "name">[]
  title: string
  summary: string
}

export const potenTrack = (key: string) => eduPoten.tracks.find((t) => t.key === key)

/** 트랙에서 받는 파일 칸 */
export const potenFileFields = (track: PotenTrack): { kind: PotenFileKind; label: string; hint: string }[] => eduPotenForm.submit.files[track]

export const isHttpUrl = (u: string) => /^https?:\/\//.test(u) && URL.canParse(u)

/** 시험 운영: 끝나는 시각까지 누구나 신청 기능을 써 볼 수 있습니다. 이때 넣은 신청은 시험(is_trial)으로 따로 저장합니다. */
export const isPotenTrial = () => Date.now() < Date.parse(eduPoten.trialEnd)

/** 학교가 확정하기 전(confirmed: false)에는 시작일이 되어도 열리지 않습니다. */
function phase(start: string, end: string): ContestPhase {
  if (process.env.NODE_ENV === "development" || isPotenTrial()) return "open"
  const now = Date.now()
  if (!eduPoten.confirmed || now < Date.parse(start)) return "before"
  return now > Date.parse(end) ? "after" : "open"
}

/** 참가 신청·주제 컨설팅·멘토링 신청 기간 */
export const potenApplyPhase = () => phase(eduPoten.applyStart, eduPoten.applyEnd)
/** 작품 제출 기간 */
export const potenSubmitPhase = () => phase(eduPoten.submitStart, eduPoten.submitEnd)
/** 공모전 만족도 조사 기간 */
export const potenSurveyPhase = () => phase(eduPoten.surveyStart, eduPoten.surveyEnd)
/** 에듀-포텐 데이 만족도 조사 기간 */
export const potenEventSurveyPhase = () => phase(eduPoten.eventSurveyStart, eduPoten.surveyEnd)
