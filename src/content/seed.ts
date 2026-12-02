import type { CaseStudy, Expert, Showcase, SiteStat } from "@/lib/types"

/**
 * Supabase가 연결되지 않았을 때 보여 줄 예시 데이터입니다.
 * 실제 고객 정보가 아니며, 모두 isSample: true 로 '예시' 배지가 표시됩니다.
 */

export const seedStats: SiteStat[] = [
  { key: "orgs", label: "교육 기관·기업", value: "100", suffix: "+", sortOrder: 1, isSample: true },
  { key: "learners", label: "누적 수강생", value: "10,000", suffix: "+", sortOrder: 2, isSample: true },
  { key: "hours", label: "누적 교육 시간", value: "5,000", suffix: "h+", sortOrder: 3, isSample: true },
  { key: "satisfaction", label: "평균 만족도", value: "4.7", suffix: "/5", sortOrder: 4, isSample: true },
]

const base = {
  clientLogoUrl: null,
  coverImageUrl: null,
  testimonial: null,
  isPublished: true,
  isSample: true,
} as const

export const seedCases: CaseStudy[] = [
  {
    ...base,
    id: "sample-1",
    slug: "sample-university-agent",
    title: "교수·직원 맞춤형 AI 에이전트 실무 교육",
    caseType: "education_ax",
    clientType: "university",
    clientName: "A대학교",
    targetGroup: "교수 50명 · 직원 50명",
    periodStart: "2026-12-01",
    periodEnd: "2027-01-31",
    hours: 24,
    participants: 100,
    satisfaction: null,
    outputsCount: 100,
    summary: "교수는 수업·연구, 직원은 행정 업무를 과제로 삼아 1인 1에이전트를 시범 구축한 교육형 AX 프로그램입니다.",
    challenge:
      "챗봇 수준의 활용에 머물러 실제 업무 변화로 이어지지 않았고, 개인정보와 학문 윤리를 지키는 공통 기준이 필요했습니다.",
    approach:
      "교수 트랙과 직원 트랙을 나눠 각 12시간 운영했습니다. 1일차에는 에이전트 원리와 직무별 실습, 2일차에는 도구 연결과 안전한 활용을 다루고 각자 업무 1건을 시범 구축했습니다.",
    outputs: ["수업 설계 에이전트", "연구 문헌 요약 에이전트", "행정 문서 초안 에이전트", "부서 정기 보고 자동화"],
    impact: "부서별 반복 업무 자동화 후보와 절감 효과 추정치를 정리해 다음 단계 과제 선별에 활용합니다.",
    hasDetailPage: true,
    sortOrder: 1,
  },
  {
    ...base,
    id: "sample-2",
    slug: "sample-company-departments",
    title: "부서별 AI 업무 자동화 교육",
    caseType: "education_ax",
    clientType: "company",
    clientName: "B 제조기업",
    targetGroup: "영업·인사·재무 부서 40명",
    periodStart: "2026-09-01",
    periodEnd: "2026-09-30",
    hours: 12,
    participants: 40,
    satisfaction: 4.8,
    outputsCount: 40,
    summary: "부서별 반복 업무를 하나씩 골라 에이전트로 시범 구축하고, 확산할 과제를 선별했습니다.",
    challenge: "AI 도구 계정은 배포했지만 사용률이 낮고, 어떤 업무에 써야 할지 기준이 없었습니다.",
    approach: "부서별로 반복 업무를 분석하고, 보고서·회의록·데이터 취합 에이전트를 실습한 뒤 각자 업무에 적용했습니다.",
    outputs: ["주간 영업 보고 초안", "인사 규정 문의 답변 초안", "월간 비용 현황 리포트"],
    impact: "교육 결과물 40건 중 확산 가능성이 높은 과제 5건을 선별했습니다.",
    hasDetailPage: true,
    sortOrder: 2,
  },
  {
    ...base,
    id: "sample-3",
    slug: "sample-public-genai",
    title: "공공기관 생성형 AI 실무 교육",
    caseType: "education",
    clientType: "public",
    clientName: "C 공공기관",
    targetGroup: "실무자 60명",
    periodStart: "2026-06-01",
    periodEnd: "2026-06-30",
    hours: 8,
    participants: 60,
    satisfaction: 4.6,
    outputsCount: null,
    summary: "공문·보고서 작성과 민원 답변 초안을 중심으로 생성형 AI 활용법을 실습했습니다.",
    challenge: null,
    approach: null,
    outputs: [],
    impact: null,
    hasDetailPage: false,
    sortOrder: 3,
  },
  {
    ...base,
    id: "sample-4",
    slug: "sample-university-aice",
    title: "AI 기초 역량 교육 (AICE Basic)",
    caseType: "education",
    clientType: "university",
    clientName: "D대학교",
    targetGroup: "재학생 80명",
    periodStart: "2026-03-01",
    periodEnd: "2026-04-30",
    hours: 16,
    participants: 80,
    satisfaction: 4.7,
    outputsCount: null,
    summary: "AI 기초 역량과 자격 취득을 목표로 한 실습 중심 교육입니다.",
    challenge: null,
    approach: null,
    outputs: [],
    impact: null,
    hasDetailPage: false,
    sortOrder: 4,
  },
]

export const seedShowcases: Showcase[] = [
  {
    id: "showcase-1",
    title: "수업 설계 에이전트",
    role: "교수",
    clientType: "university",
    description: "학습목표를 넣으면 주차별 자료와 복습 퀴즈 초안을 만들고, 목표·활동·평가 정렬을 점검합니다.",
    imageUrl: null,
    isPublished: true,
    isSample: true,
    sortOrder: 1,
  },
  {
    id: "showcase-2",
    title: "주간 보고서 에이전트",
    role: "영업팀",
    clientType: "company",
    description: "주간 활동 메모와 CRM 데이터를 모아 팀 보고서 초안과 다음 주 할 일을 정리합니다.",
    imageUrl: null,
    isPublished: true,
    isSample: true,
    sortOrder: 2,
  },
  {
    id: "showcase-3",
    title: "규정 근거 공문 초안 에이전트",
    role: "행정 직원",
    clientType: "public",
    description: "관련 규정과 지침을 찾아 근거를 붙이고, 기관 양식에 맞춘 공문 초안을 작성합니다.",
    imageUrl: null,
    isPublished: true,
    isSample: true,
    sortOrder: 3,
  },
  {
    id: "showcase-4",
    title: "문의 답변 초안 에이전트",
    role: "CS 담당자",
    clientType: "company",
    description: "FAQ와 정책 문서를 근거로 답변 초안을 만들고, 담당자 검토 후 발송합니다.",
    imageUrl: null,
    isPublished: true,
    isSample: true,
    sortOrder: 4,
  },
]

/** Supabase 연결 전에 보여 줄 전문가 기본값. 연결 후에는 관리자 > 전문가에서 입력합니다. */
const expertBase = { photoUrl: null, isPublished: true, isSample: true } as const

/** 이름(과 소속)만 정해진 전문가 항목 */
function nameOnly(id: string, slug: string, name: string, title: string, sortOrder: number): Expert {
  return {
    id,
    slug,
    name,
    title,
    areas: ["education"], // [확정 필요] 분야
    tags: [],
    summary: "",
    photoUrl: null,
    profile: [],
    career: [],
    highlights: [],
    isPublished: true,
    isSample: false,
    sortOrder,
  }
}

export const seedExperts: Expert[] = [
  {
    ...expertBase,
    id: "expert-1",
    slug: "kwon-sujeong",
    name: "권수정",
    title: "프롬인사이트 대표 · AI 교육 강사",
    photoUrl: "/images/experts/kwon-sujeong.png",
    isSample: false,
    areas: ["education", "ax"],
    tags: ["생성형 AI 활용", "AI 에이전트", "데이터 분석", "최적화"],
    summary: "운영 연구(최적화) 박사이자 창업가로, 데이터 분석부터 생성형 AI·AI 에이전트 활용까지 가르칩니다.",
    profile: [
      "서울대학교 산업공학 박사 (2014–2019) · 운영 연구(정수 프로그래밍) 전공",
      "서울대학교 산업공학 석사 (2009–2011)",
      "서울대학교 컴퓨터공학 학사 (2001–2006)",
    ],
    career: [
      "현) 프롬인사이트 주식회사 설립, 대표이사",
      "Quantit 주식회사(이전 Qvious Inc.) 창업, 회사 매각·합병 경험",
      "최적화·데이터 분석·운영 관리·프로그래밍(C, Python) 분야 기관 강의 다수",
      "리스크 관리·포트폴리오 최적화·IT 컨설팅",
      "파생상품 구조·가격 책정 분석",
    ],
    highlights: [
      "창원대학교 교직원 대상 생성형 AI 활용 (2026.08)",
      "전주시 재직자 대상 생성형 AI 활용 (2026.11)",
      "가천대학교 AI Agent (2026.11)",
    ],
    sortOrder: 1,
  },
  {
    ...nameOnly("expert-2", "lee-sangmin", "이상민", "더에이아이랩 주식회사", 2),
    photoUrl: "/images/experts/lee-sangmin.webp",
    areas: ["education", "ax"],
    profile: ["서울대학교 산업공학 박사 수료"],
  },
  // 이름만 확정된 전문가. 직함·소개·약력은 확인되는 대로 채웁니다. [확정 필요]
  nameOnly("expert-3", "jeong-wonjung", "정원중", "", 3),
  nameOnly("expert-4", "lee-jumin", "이주민", "경희사이버대학교 교수", 4),
  nameOnly("expert-5", "yoon-suyeon", "윤수연", "국민대학교 교수", 5),
  nameOnly("expert-6", "park-jeongho", "박정호", "", 6),
  nameOnly("expert-7", "cha-seongjae", "차성재", "", 7),
  nameOnly("expert-9", "jo-wooyeon", "조우연", "", 8),
]
