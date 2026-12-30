import { knsu2026 } from "@/content/site"
import { fileExt } from "@/lib/upload"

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
  submission?: ContestSubmission | null
  /** 관리자가 보완을 요청했을 때의 안내. 마감 뒤에도 다시 제출할 수 있습니다. */
  fixNote?: string | null
  result?: ContestResult | null
}

/** 설문 참여 여부와 심사 결과 (contest_my_result 결과). award는 발표한 뒤에만 있습니다. */
export interface ContestResult {
  surveyed: boolean
  announced: boolean
  award: string | null
}

/** 발표한 수상작 (contest_winners) */
export interface ContestWinner {
  id: string
  track: ContestTrack
  award: string
  department: string
  name: string
  title: string
  topic: string
  summary: string
}

export type SpreadStatus = keyof typeof knsu2026.spread.status

/** 수상작 적용 현황 (contest_spread) */
export interface ContestSpread {
  id: string
  winner_id: string
  place: string
  period: string
  body: string
  status: SpreadStatus
}

/** 시상식 사진 (contest_photos) */
export interface ContestPhoto {
  id: string
  width: number
  height: number
  caption: string | null
  sort_order: number
  is_published: boolean
}

/** 사진과 사례집을 두는 폴더. 신청자의 제출 파일(knsu-2026/)과 나눠, 파기할 때 남습니다. */
export const OPEN_FOLDER = "knsu-2026-open"
/** 결과보고서를 낸 뒤 개인정보를 파기해야 하는 기한 (일) */
export const PURGE_DAYS = 7
/** 파기 확인 문구 */
export const PURGE_PHRASE = "파기합니다"
/** 파기하지 못한 까닭 (DB 함수가 돌려주는 값) */
export const PURGE_ERROR: Record<string, string> = {
  already: "이미 파기했습니다.",
  no_report: "결과보고서 제출일을 먼저 저장해 주세요. 제출일 전에는 파기할 수 없습니다.",
  not_announced: "결과를 발표하지 않아 남길 수상 명단이 없습니다. 발표한 뒤에 파기해 주세요.",
  no_backup_note: "DB 백업 보관 기간을 적어 주세요.",
  files_left: "지워지지 않은 제출 파일이 있어 멈췄습니다. 신청 자료는 그대로 있습니다. 다시 실행해 주세요.",
}
/** 파기 전에 확인하는 자료 전달 */
export interface Handover {
  name: string
  label: string
}
export const CONTEST_HANDOVER: Handover[] = [
  { name: "entries", label: "참가 신청 명단을 내려받아 학교에 전달했습니다." },
  { name: "review", label: "심사 결과(트랙 A·B)를 내려받아 학교에 전달했습니다." },
  { name: "mileage", label: "마일리지 지급 명단을 내려받아 학교에 전달했습니다." },
  { name: "works", label: "보관이 필요한 작품 파일을 모두 내려받아 학교에 전달했습니다." },
]

export const JOIN_AWARD = knsu2026.joinAward.grade

/** 만족도 조사 답변. 배열 순서는 knsu2026.survey의 문항 순서이고, 묻지 않거나 답하지 않은 문항은 null입니다. */
export interface SurveyAnswers {
  basic: (string | null)[]
  /** 5점(매우 만족) ~ 1점(매우 불만족) */
  rating: (number | null)[]
  open: (string | null)[]
}

export type ContestFileKind = "report" | "result" | "extra"

export interface ContestFile {
  id: string
  kind: ContestFileKind
  name: string
  size: number
}

/** 제출한 작품 (contest_my_submission 결과) */
export interface ContestSubmission {
  submittedAt: string
  title: string
  topic: string
  summary: string
  resultUrl: string | null
  videoUrl: string | null
  files: ContestFile[]
}

export const CONTEST_BUCKET = "contest"
const MB = 1024 * 1024
const DOC_EXT = ["pdf", "hwp", "hwpx", "doc", "docx"]
const MEDIA_EXT = ["ppt", "pptx", "xls", "xlsx", "csv", "txt", "json", "png", "jpg", "jpeg", "gif", "webp", "mp4", "mov", "mp3", "wav", "zip"]

/** 제출 파일 규칙. 크기는 contest-knsu-2026-submit.sql의 contest_file_max와 같게 둡니다. 50MB를 넘기려면 Supabase Storage의 전체 업로드 한도도 올려야 합니다. (기본 50MB) */
export const CONTEST_FILE_RULES: Record<ContestFileKind, { max: number; count: number; ext: string[] }> = {
  report: { max: 50 * MB, count: 1, ext: DOC_EXT },
  result: { max: 50 * MB, count: 3, ext: [...DOC_EXT, ...MEDIA_EXT] },
  extra: { max: 50 * MB, count: 3, ext: [...DOC_EXT, ...MEDIA_EXT] },
}

/** 낼 수 없는 파일이면 이유를, 괜찮으면 null을 돌려줍니다. */
export function checkContestFile(kind: ContestFileKind, file: { name: string; size: number }): string | null {
  const rule = CONTEST_FILE_RULES[kind]
  if (!rule) return "파일 종류를 확인해 주세요."
  if (file.name.length > 200) return "파일 이름이 너무 깁니다. 줄여서 다시 선택해 주세요."
  if (!file.name.includes(".") || !rule.ext.includes(fileExt(file.name))) return `낼 수 없는 파일 형식입니다: ${file.name}`
  if (file.size === 0) return `빈 파일입니다: ${file.name}`
  if (file.size > rule.max) return `${rule.max / MB}MB 이하만 낼 수 있습니다: ${file.name}`
  return null
}

/** 트랙(교직원은 교원·직원)에 맞는 응모 주제 */
export function contestTopicsFor(track: ContestTrack, staffType: ContestStaffType | null): string[] {
  const topics = knsu2026.tracks.find((t) => t.key === track)?.topics ?? []
  return topics.filter((t) => !staffType || t.who === CONTEST_STAFF_LABEL[staffType]).flatMap((t) => t.items)
}

export const formatSize = (bytes: number) => (bytes < MB ? `${Math.max(1, Math.round(bytes / 1024))}KB` : `${(bytes / MB).toFixed(1)}MB`)

export type ContestPhase = "before" | "open" | "after"

/**
 * 시험 운영: 신청을 시작하기 전까지는 누구나 모든 기능을 써 볼 수 있게 엽니다. 시작 시각이 되면 저절로 끝나고 기간대로 움직입니다.
 * 이때 넣은 신청은 이름 앞에 CONTEST_TRIAL_PREFIX를 붙이고, 만족도 조사 답변은 저장하지 않습니다.
 */
export const isContestTrial = () => Date.now() < Date.parse(knsu2026.applyStart)
export const CONTEST_TRIAL_PREFIX = "시험_"

/** 개발 서버에서는 확인할 수 있게 항상 열어 둡니다. */
function phase(start: string, end: string): ContestPhase {
  if (process.env.NODE_ENV === "development" || isContestTrial()) return "open"
  const now = Date.now()
  if (now < Date.parse(start)) return "before"
  return now > Date.parse(end) ? "after" : "open"
}

/** 참가 신청·주제 컨설팅·멘토링 신청 기간 */
export const applyPhase = () => phase(knsu2026.applyStart, knsu2026.applyEnd)
/** 작품 제출 기간 */
export const submitPhase = () => phase(knsu2026.submitStart, knsu2026.submitEnd)
/** 만족도 조사 기간 */
export const surveyPhase = () => phase(knsu2026.surveyStart, knsu2026.surveyEnd)

export const formatKst = (iso: string) =>
  new Date(iso).toLocaleString("ko-KR", { timeZone: "Asia/Seoul", month: "numeric", day: "numeric", hour: "2-digit", minute: "2-digit" })

/**
 * 서명된 주소에 내려받을 파일 이름을 붙입니다.
 * createSignedUrl의 download 옵션은 이름을 두 번 변환해 한글이 깨지므로 쓰지 않습니다.
 */
export const withDownloadName = (signedUrl: string, name: string) => `${signedUrl}&download=${encodeURIComponent(name)}`
