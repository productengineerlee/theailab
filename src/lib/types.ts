export type CaseType = "education" | "education_ax" | "ax_build"
export type ClientType = "company" | "university" | "public" | "other"
export type InquiryType = "education" | "ax" | "both" | "bootcamp" | "challenge"
export type InquiryStatus = "new" | "contacting" | "done" | "on_hold"

export const CASE_TYPE_LABEL: Record<CaseType, string> = {
  education: "교육",
  education_ax: "교육형 AX",
  ax_build: "AX 구축",
}

export const CLIENT_TYPE_LABEL: Record<ClientType, string> = {
  company: "기업",
  university: "대학",
  public: "공공기관",
  other: "기타",
}

export const INQUIRY_TYPE_LABEL: Record<InquiryType, string> = {
  education: "교육",
  ax: "AX",
  both: "교육 + AX",
  bootcamp: "부트캠프",
  challenge: "AI 챌린지",
}

/** AI 챌린지 상담의 관심 대회 형태 (DB check 제약과 같아야 합니다) */
export const CHALLENGE_FORMATS = ["contest", "hackathon", "capstone", "undecided"] as const
export type ChallengeFormat = (typeof CHALLENGE_FORMATS)[number]

export const CHALLENGE_FORMAT_LABEL: Record<ChallengeFormat, string> = {
  contest: "AI 활용 경진대회",
  hackathon: "AI 해커톤",
  capstone: "AI 캡스톤 디자인",
  undecided: "아직 정하지 않음",
}

export const challengeFormatLabel = (f: string) => CHALLENGE_FORMAT_LABEL[f as ChallengeFormat] ?? f

/**
 * 부트캠프 상담의 관심 사업·유형. 사업과 유형을 한 쌍으로 고릅니다.
 * 값: "hightech:advanced"처럼 '사업:유형', 사업만 정했으면 "hightech:any", 아무것도 정하지 않았으면 "undecided".
 */
export const BOOTCAMP_PICK_GROUPS = [
  { business: "hightech", label: "첨단산업 부트캠프", short: "첨단산업", types: ["advanced", "practical", "problem"] },
  { business: "youth", label: "청년도약 부트캠프", short: "청년도약", types: ["advanced", "practical"] },
] as const

export const BOOTCAMP_TYPE_LABEL = {
  advanced: "첨단인재형",
  practical: "실전인재형",
  problem: "문제해결형",
  any: "유형 미정",
} as const

export const BOOTCAMP_PICK_UNDECIDED = "undecided"

/** 고를 수 있는 모든 값 (DB check 제약과 같아야 합니다) */
export const BOOTCAMP_PICKS: string[] = [
  ...BOOTCAMP_PICK_GROUPS.flatMap((g) => [...g.types, "any"].map((t) => `${g.business}:${t}`)),
  BOOTCAMP_PICK_UNDECIDED,
]

/** "hightech:advanced" → "첨단산업 · 첨단인재형" */
export function bootcampPickLabel(pick: string): string {
  if (pick === BOOTCAMP_PICK_UNDECIDED) return "사업·유형 아직 정하지 않음"
  const [biz, type] = pick.split(":")
  const g = BOOTCAMP_PICK_GROUPS.find((x) => x.business === biz)
  const t = BOOTCAMP_TYPE_LABEL[type as keyof typeof BOOTCAMP_TYPE_LABEL]
  return g && t ? `${g.short} · ${t}` : pick
}

export const INQUIRY_STATUS_LABEL: Record<InquiryStatus, string> = {
  new: "신규",
  contacting: "연락 중",
  done: "완료",
  on_hold: "보류",
}

/** 레퍼런스(교육 / 교육형 AX / AX 구축) */
/** 레퍼런스 상세의 과정 구성표 한 줄 */
export interface CurriculumRow {
  /** 구분. 예: 1일차, 교수 트랙 */
  session: string
  /** 시간. 예: 3시간, 09:00–12:00 */
  time: string
  /** 주제 */
  topic: string
  /** 세부 내용 */
  content: string
}

/** 레퍼런스 대표 결과물. url은 올린 파일 주소이거나 외부 링크입니다. */
export interface CaseOutput {
  title: string
  description: string | null
  url: string | null
  /** true면 올린 파일(내려받기), false면 외부 링크 */
  isFile: boolean
}

export interface CaseStudy {
  id: string
  slug: string
  title: string
  caseType: CaseType
  clientType: ClientType
  /** 공개 표기용 고객명. 비공개면 "○○ 제조기업"처럼 입력 */
  clientName: string
  clientLogoUrl: string | null
  targetGroup: string | null
  periodStart: string | null
  periodEnd: string | null
  hours: number | null
  participants: number | null
  satisfaction: number | null
  outputsCount: number | null
  summary: string
  challenge: string | null
  approach: string | null
  /** 과정 구성표 */
  curriculum: CurriculumRow[]
  outputs: CaseOutput[]
  /** 현장 사진 주소 */
  photos: string[]
  impact: string | null
  testimonial: string | null
  coverImageUrl: string | null
  hasDetailPage: boolean
  isPublished: boolean
  /** 임시 예시 데이터 여부 (사이트에 '예시' 배지 표시) */
  isSample: boolean
  sortOrder: number
}

/** 교육 중 만들어진 에이전트 결과물 예시 */
export interface Showcase {
  id: string
  title: string
  role: string
  clientType: ClientType
  description: string
  imageUrl: string | null
  isPublished: boolean
  isSample: boolean
  sortOrder: number
}

export type ExpertArea = "education" | "ax"

export const EXPERT_AREA_LABEL: Record<ExpertArea, string> = {
  education: "AI 교육",
  ax: "AX",
}

/** 강사·컨설턴트 (전문가 페이지) */
export interface Expert {
  id: string
  /** 상세 페이지 주소. 예: kwon-sujeong → /experts/kwon-sujeong */
  slug: string
  name: string
  /** 직함. 예: 수석 강사, AX 컨설턴트 */
  title: string
  areas: ExpertArea[]
  /** 전문 분야 태그. 예: AICE, AI 에이전트, 데이터 분석 */
  tags: string[]
  /** 한 줄 소개 */
  summary: string
  photoUrl: string | null
  /** 약력 (학력·자격) */
  profile: string[]
  /** 주요 경력 */
  career: string[]
  /** 대표 강의·프로젝트 */
  highlights: string[]
  isPublished: boolean
  isSample: boolean
  sortOrder: number
}

export interface SiteStat {
  key: string
  label: string
  value: string
  suffix: string
  sortOrder: number
  isSample: boolean
}

export interface Inquiry {
  id: string
  createdAt: string
  inquiryType: InquiryType
  clientType: ClientType
  organization: string
  name: string
  phone: string
  email: string
  department: string | null
  headcount: string | null
  preferredTiming: string | null
  message: string | null
  sourcePage: string | null
  /** 부트캠프 상담에서만 값이 있음 */
  /** 관심 사업·유형 쌍 (BOOTCAMP_PICKS 값) */
  bootcampPicks: string[]
  /** AI 챌린지 상담에서만 값이 있음 (CHALLENGE_FORMATS 값) */
  challengeFormats: string[]
  status: InquiryStatus
  adminMemo: string | null
}

/** 언론 보도 */
export interface PressItem {
  id: string
  title: string
  /** 매체명. 예: 이머니뉴스 */
  outlet: string
  /** 분류. 예: AI 교육, AX */
  category: string | null
  /** 보도일 (YYYY-MM-DD) */
  publishedAt: string | null
  /** 기사 원문 주소 */
  url: string
  imageUrl: string | null
  summary: string | null
  isPublished: boolean
  isSample: boolean
  sortOrder: number
}

export type EmploymentType = "fulltime" | "contract" | "freelance" | "intern"

export const EMPLOYMENT_TYPE_LABEL: Record<EmploymentType, string> = {
  fulltime: "정규직",
  contract: "계약직",
  freelance: "프리랜서",
  intern: "인턴",
}

/** 채용 공고 */
export interface JobPosting {
  id: string
  /** 상세 페이지 주소. 예: fde → /careers/fde */
  slug: string
  /** 직무명. 예: FDE (Forward Deployed Engineer) */
  title: string
  employmentType: EmploymentType
  /** 근무 형태·지역. 예: 서울 강남 · 고객사 현장 병행 */
  location: string | null
  /** 한 줄 소개 */
  summary: string
  duties: string[]
  requirements: string[]
  preferred: string[]
  /** 마감일 (YYYY-MM-DD). 비어 있으면 상시 채용 */
  deadline: string | null
  /** 모집 중이면 true, 마감이면 false */
  isOpen: boolean
  /** 지원 방법: 외부 지원 링크. 비어 있으면 채용 메일로 지원 */
  applyUrl: string | null
  isPublished: boolean
  isSample: boolean
  sortOrder: number
}

/* ───────────── 부트캠프 기업·기관 참여 신청 ───────────── */
export type PartnerStatus = "new" | "reviewing" | "agreed" | "on_hold"
export type PartnerWay = "intern" | "problem" | "mentor" | "hiring"

export const PARTNER_STATUS_LABEL: Record<PartnerStatus, string> = {
  new: "신규",
  reviewing: "검토 중",
  agreed: "협약 완료",
  on_hold: "보류",
}

export interface PartnerIntern {
  roles: string[]
  roleOther: string
  headcount: string
  timings: string[]
  duration: string
  workMode: string
  paid: string
  hiring: string
  skills: string
}

export interface PartnerProblem {
  title: string
  background: string
  outputs: string[]
  data: string
  dataNote: string
  support: string[]
  confidential: string
  link: string
}

export interface PartnerApplication {
  id: string
  createdAt: string
  orgName: string
  orgType: string
  industry: string | null
  employees: string | null
  region: string
  orgUrl: string | null
  interestFields: string[]
  contactName: string
  contactDept: string | null
  contactPhone: string
  contactEmail: string
  participation: PartnerWay[]
  intern: PartnerIntern | null
  problems: PartnerProblem[]
  message: string | null
  discloseName: boolean
  status: PartnerStatus
  adminMemo: string | null
}

/* ───────────── 부트캠프 참여기업 목록 (camp /companies) ───────────── */

export interface BootcampCompany {
  id: string
  name: string
  /** bootcampPartner.orgTypes의 value (large, mid, small, public, research, other) */
  orgType: string
  industry: string | null
  region: string | null
  description: string
  ways: PartnerWay[]
  /** 관심 직무·분야 */
  roles: string[]
  logoUrl: string | null
  url: string | null
  /** 예시(가상) 기업. 화면에 '예시' 배지가 붙고, 예시 표시를 끄면 목록에서 빠집니다. */
  isSample: boolean
  isPublished: boolean
  sortOrder: number
}

/* ───────────── 참여대학 운영 사례 (camp /universities) ───────────── */

/** 운영 사례의 사업·유형 (상담 양식의 값 중 실제 운영 유형만) */
export const BOOTCAMP_COHORT_PICKS = ["hightech:advanced", "hightech:practical", "hightech:problem", "youth:advanced", "youth:practical"] as const

export interface BootcampCohort {
  id: string
  slug: string
  university: string
  /** 회차 이름. 예: 2026 여름 계절학기 */
  term: string
  picks: string[]
  periodStart: string | null
  periodEnd: string | null
  targetGroup: string | null
  participants: number | null
  hours: number | null
  certificates: string[]
  summary: string
  curriculum: CurriculumRow[]
  photos: string[]
  outputs: CaseOutput[]
  isPublished: boolean
  sortOrder: number
}

/* ───────────── AI 챌린지 (aichallenge 서브도메인) ───────────── */

/** 대회 트랙. KNSU 2027은 교직원(staff)·학생(student) 투트랙 */
export type ChallengeTrack = "staff" | "student"

export interface ChallengeMentor {
  id: string
  name: string
  title: string
  /** 전문 분야 (필터에 쓰입니다) */
  areas: string[]
  tracks: ChallengeTrack[]
  bio: string
  /** 멘토 한 명이 받을 수 있는 최대 매칭 수 (쏠림 방지) */
  slots: number
  isSample: boolean
}

export interface ChallengeScore {
  judge: string
  /** 심사 항목 key별 점수 */
  scores: Record<string, number>
  comment: string
}

export interface ChallengeSubmission {
  id: string
  track: ChallengeTrack
  title: string
  team: string
  affiliation: string
  tools: string[]
  problem: string
  process: string
  outcome: string
  link: string
  status: "draft" | "submitted" | "disqualified"
  reviews: ChallengeScore[]
  isSample: boolean
}
