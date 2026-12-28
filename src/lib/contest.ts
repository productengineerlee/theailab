import { knsu2026 } from "@/content/site"

/** 2026 한국체육대학교 AI 활용 사례 공모전: 신청자 화면과 관리자 화면이 함께 쓰는 형식 */
export type ContestTrack = "student" | "staff"
export type ContestStaffType = "faculty" | "employee"
export type MentoringStatus = "none" | "applied" | "selected" | "declined"

export const CONTEST_TRACK_LABEL: Record<ContestTrack, string> = { student: "A 재학생", staff: "B 교직원" }
export const CONTEST_STAFF_LABEL: Record<ContestStaffType, string> = { faculty: "교원", employee: "직원" }
export const MENTORING_STATUS_LABEL: Record<MentoringStatus, string> = {
  none: "신청 안 함",
  applied: "신청",
  selected: "선발",
  declined: "미선발",
}
/** 라이브 멘토링 선발 인원 */
export const MENTORING_CAPACITY = 10

export interface ContestTopic {
  id: string
  createdAt: string
  title: string
  body: string
  reply: string | null
  repliedBy: string | null
  repliedAt: string | null
}

/** 신청자가 접수번호와 연락처로 조회한 내 신청 (contest_lookup 결과) */
export interface ContestMine {
  receiptNo: string
  track: ContestTrack
  name: string
  studentNo: string | null
  department: string
  staffType: ContestStaffType | null
  createdAt: string
  mentoringStatus: MentoringStatus
  topics: ContestTopic[]
}

export type ContestPhase = "before" | "open" | "after"

/** 참가 신청·주제 컨설팅·멘토링 신청 기간. 개발 서버에서는 확인할 수 있게 항상 열어 둡니다. */
export function applyPhase(now = Date.now(), forceOpen = process.env.NODE_ENV === "development"): ContestPhase {
  if (forceOpen) return "open"
  if (now < Date.parse(knsu2026.applyStart)) return "before"
  return now > Date.parse(knsu2026.applyEnd) ? "after" : "open"
}

export const formatKst = (iso: string) =>
  new Date(iso).toLocaleString("ko-KR", { timeZone: "Asia/Seoul", month: "numeric", day: "numeric", hour: "2-digit", minute: "2-digit" })
