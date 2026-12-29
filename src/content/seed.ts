import type { ContestTrack } from "@/lib/contest"
import type { JudgeWork } from "@/lib/contestReview"
import type { BootcampCompany, CaseStudy, ChallengeMentor, ChallengeSubmission, CurriculumRow, Expert, JobPosting, PressItem, Showcase, SiteStat } from "@/lib/types"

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
  photos: [] as string[],
  curriculum: [] as CurriculumRow[],
  isPublished: true,
  isSample: true,
} as const

export const seedCases: CaseStudy[] = [
  {
    ...base,
    id: "sample-1",
    slug: "sample-university-agent",
    // 현장 사진 자리표시 이미지. 실제 사진이 생기면 바꿉니다.
    photos: ["/images/references/nps-genai-class.webp", "/images/references/seoul-edu-digital.webp", "/images/references/jeonju-citizen-genai.webp", ...[4, 5, 6].map((n) => `/images/references/placeholder-${n}.svg`)],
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
    curriculum: [
      { session: "1일차", time: "3시간", topic: "AI 에이전트 원리", content: "생성형 AI와 에이전트의 차이, 업무 자동화 사례" },
      { session: "1일차", time: "3시간", topic: "직무별 실습", content: "교수: 수업 설계·연구 / 직원: 행정 문서·보고" },
      { session: "2일차", time: "3시간", topic: "도구 연결과 안전한 활용", content: "문서·데이터 연결, 개인정보·학문 윤리 기준" },
      { session: "2일차", time: "3시간", topic: "1인 1에이전트 시범 구축", content: "각자 업무 1건을 골라 에이전트로 만들고 발표" },
    ],
    outputs: [
      { title: "수업 설계 에이전트", description: "학습목표를 넣으면 주차별 자료 초안을 만듭니다.", url: null, isFile: false },
      { title: "연구 문헌 요약 에이전트", description: "논문을 요약하고 핵심 쟁점을 정리합니다.", url: null, isFile: false },
      { title: "행정 문서 초안 에이전트", description: "공문·안내문 초안을 양식에 맞춰 씁니다.", url: null, isFile: false },
      { title: "부서 정기 보고 자동화", description: "흩어진 자료를 모아 주간 보고 초안을 만듭니다.", url: null, isFile: false },
    ],
    impact: "부서별 반복 업무 자동화 후보와 절감 효과 추정치를 정리해 다음 단계 과제 선별에 활용합니다.",
    hasDetailPage: true,
    sortOrder: 1,
  },
  {
    ...base,
    id: "sample-2",
    slug: "sample-company-departments",
    photos: [2, 4, 6].map((n) => `/images/references/placeholder-${n}.svg`),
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
    outputs: ["주간 영업 보고 초안", "인사 규정 문의 답변 초안", "월간 비용 현황 리포트"].map((title) => ({
      title,
      description: null,
      url: null,
      isFile: false,
    })),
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
    ...nameOnly("expert-2", "lee-sangmin", "이상민", "더에이아이랩 이사 · AI 교육 강사", 2),
    photoUrl: "/images/experts/lee-sangmin.webp",
    areas: ["education", "ax"],
    tags: ["데이터 분석", "인공지능", "ChatGPT", "AICE"],
    summary: "데이터 분석·인공지능·ChatGPT·AICE 과정을 직접 개발하고 가르칩니다.",
    profile: [
      "서울대학교 산업공학 석박사통합과정 박사 수료 (2000.03–2004.02)",
      "서울대학교 산업공학 학사 (1995.03–2000.02)",
    ],
    career: ["현) 더에이아이랩 강사(이사), 과정 개발 및 강의 (2022.03–)"],
    highlights: [
      "2024년 과학기술정보통신부 호남권 ICT이노베이션 우수강사 시상",
      "2025년 서울시 서초구 청년 대상 AICE Basic 과정: 합격률 96%, 만족도 100%",
    ],
  },
  // 이름만 확정된 전문가. 직함·소개·약력은 확인되는 대로 채웁니다. [확정 필요]
  {
    ...nameOnly("expert-3", "jeong-wonjun", "정원준", "퀀팃 금융모델본부 전략모델링", 3),
    tags: ["데이터 분석", "금융 데이터", "회귀분석", "React Native"],
    summary: "금융공학 석사이자 회계법인·컨설팅 출신으로, 데이터 분석과 실무 문제 해결을 가르칩니다.",
    profile: [
      "한국과학기술원(KAIST) 대학원 금융공학과 석사 (2018.02–2020.01)",
      "연세대학교 경제학과 학사 (2014.03–2016.08)",
      "웅지세무대학교 회계정보학과 전문학사 (2007.02–2009.02)",
      "ADsP(데이터분석 준전문가) 자격 보유",
    ],
    career: [
      "현) 퀀팃 금융모델본부 전략모델링 (2022.08–)",
      "큐비어스 평가모델본부 책임연구원 (2021.12–2022.07)",
      "키스자산평가 금융컨설팅실 과장 (2019.12–2021.10)",
      "삼정회계법인 Banking&Finance1 Senior (2016.07–2018.02)",
      "대한민국 공군 공군본부 감사과 중위 (2011.07–2014.06)",
      "국가회계지원단 국가보훈처 파견 지원단원 (2010.02–2010.05)",
    ],
    highlights: ["React Native를 활용한 모바일 앱 개발 (오즈코딩스쿨, 웹 개발 초격차 캠프)"],
  },
  nameOnly("expert-4", "lee-jumin", "이주민", "경희사이버대학교 교수", 4),
  nameOnly("expert-5", "yoon-suyeon", "윤수연", "국민대학교 교수", 5),
  nameOnly("expert-6", "park-jeongho", "박정호", "", 6),
  nameOnly("expert-7", "cha-seongjae", "차성재", "", 7),
  nameOnly("expert-9", "jo-wooyeon", "조우연", "", 8),
]

/* ───────────── 언론 보도 ───────────── */

export const seedPress: PressItem[] = [
  {
    id: "press-2",
    title: "점심시간 잊은 베트남 대학생들…'AICE'로 AI 역량 키웠다",
    outlet: "한국경제",
    category: "AI 교육",
    publishedAt: "2026-11-24",
    url: "https://www.hankyung.com/article/202611234075i",
    imageUrl: "/images/press/2026-vietnam-aice.webp",
    summary: "KT·NIA가 베트남에서 처음 연 해외 AICE 교육에 코딩엑스 이상민 강사가 출강해 타이응우옌대학 재학생들을 가르쳤습니다.",
    isPublished: true,
    isSample: false,
    sortOrder: 1,
  },
  {
    id: "press-1",
    title: "서울 서초구, 청년 대상 AI 자격증 취득 과정 운영…참가자 96% 합격",
    outlet: "이머니뉴스",
    category: "AI 교육",
    publishedAt: "2025-11-09",
    url: "https://www.emoneynews.co.kr/news/articleView.html?idxno=124241",
    imageUrl: "/images/press/placeholder-1.svg", // 기사 이미지는 관리자 화면에서 올립니다.
    summary: "서초구 청년 대상 AICE 자격증 과정에서 참가자 96%가 합격했습니다.",
    isPublished: true,
    isSample: false,
    sortOrder: 2,
  },
]

/* ───────────── 채용 공고 ───────────── */

// [확정 필요] 업무·자격 요건은 예시 문구입니다. 관리자 화면에서 실제 내용으로 바꿉니다.
export const seedJobs: JobPosting[] = [
  {
    id: "job-1",
    slug: "fde",
    title: "FDE (Forward Deployed Engineer)",
    employmentType: "fulltime",
    location: "서울 강남 · 고객사 현장 병행",
    summary: "고객 조직 안에서 업무를 함께 분석하고, AI 에이전트를 실제 업무에 맞게 구축·운영합니다.",
    duties: [
      "고객사 업무 분석과 AI 에이전트 적용 과제 정의",
      "에이전트 파일럿 설계·구축과 사내 시스템 연동",
      "운영 안정화와 고객사 담당자 기술 지원",
    ],
    requirements: ["Python 또는 TypeScript 개발 경험", "LLM API를 활용한 서비스 개발 경험", "고객과 직접 소통하며 문제를 정의해 본 경험"],
    preferred: ["RAG·에이전트 프레임워크 실무 경험", "교육·컨설팅 경험"],
    deadline: null,
    isOpen: true,
    applyUrl: null,
    isPublished: true,
    isSample: true,
    sortOrder: 1,
  },
  {
    id: "job-2",
    slug: "ai-agent-instructor",
    title: "AI Agent 강사",
    employmentType: "freelance",
    location: "전국 출강 · 온라인 라이브",
    summary: "기업·대학·공공기관 재직자에게 직무 맞춤 AI 에이전트 실습 교육을 진행합니다.",
    duties: ["직무별 AI 에이전트 실습 강의", "교육 대상에 맞춘 실습 과제 설계", "교육생 결과물 피드백"],
    requirements: ["생성형 AI·AI 에이전트 활용 실무 경험", "성인 대상 강의 경험"],
    preferred: ["AICE 등 AI 자격 보유", "공공기관·대학 출강 경험"],
    deadline: null,
    isOpen: true,
    applyUrl: null,
    isPublished: true,
    isSample: true,
    sortOrder: 2,
  },
]

/** 부트캠프 참여기업 예시 (가상 기업, 실존 기업 아님). Supabase가 없을 때 보이고, DB에도 같은 값을 넣습니다. */
export const seedBootcampCompanies: BootcampCompany[] = [
  { id: "sample-company-1", name: "누리온데이터", orgType: "small", industry: "IT·소프트웨어", region: "서울", description: "데이터 분석·시각화 서비스를 만드는 기업입니다. 수료생과 함께 고객사 데이터 대시보드를 만듭니다.", ways: ["intern", "problem"], roles: ["데이터 분석", "BI 대시보드"], logoUrl: null, url: null, isSample: true, isPublished: true, sortOrder: 10 },
  { id: "sample-company-2", name: "한결스마트팩토리", orgType: "mid", industry: "제조", region: "경기", description: "제조 공정 데이터로 품질을 예측합니다. 불량 예측 과제를 문제해결형 과제로 제시합니다.", ways: ["intern", "problem", "mentor"], roles: ["품질 데이터 분석", "설비 예지보전"], logoUrl: null, url: null, isSample: true, isPublished: true, sortOrder: 20 },
  { id: "sample-company-3", name: "마루바이오헬스", orgType: "small", industry: "바이오", region: "대전", description: "임상·연구 데이터 정리를 자동화합니다. 캡스톤 멘토로 참여합니다.", ways: ["problem", "mentor"], roles: ["바이오 데이터", "문서 자동화"], logoUrl: null, url: null, isSample: true, isPublished: true, sortOrder: 30 },
  { id: "sample-company-4", name: "다솜핀테크랩", orgType: "small", industry: "금융", region: "서울", description: "고객 상담 챗봇과 리스크 분석 서비스를 운영합니다. 우수 수료생 채용을 검토합니다.", ways: ["intern", "hiring"], roles: ["금융 데이터 분석", "LLM 서비스 기획"], logoUrl: null, url: null, isSample: true, isPublished: true, sortOrder: 40 },
  { id: "sample-company-5", name: "시온커머스", orgType: "mid", industry: "유통·커머스", region: "부산", description: "온라인 리뷰 분석과 마케팅 자동화를 합니다. 마케팅 직무 인턴을 받습니다.", ways: ["intern", "problem"], roles: ["마케팅 데이터", "콘텐츠 생성"], logoUrl: null, url: null, isSample: true, isPublished: true, sortOrder: 50 },
  { id: "sample-company-6", name: "하람모빌리티", orgType: "small", industry: "미래차", region: "울산", description: "차량 센서 데이터로 이상을 탐지합니다. 센서 데이터 과제와 멘토링을 제공합니다.", ways: ["problem", "mentor"], roles: ["센서 데이터", "이상 탐지"], logoUrl: null, url: null, isSample: true, isPublished: true, sortOrder: 60 },
  { id: "sample-company-7", name: "소담에듀테크", orgType: "small", industry: "IT·소프트웨어", region: "광주", description: "학습 데이터를 활용한 AI 튜터를 만듭니다. 교육 서비스 운영 직무를 채용합니다.", ways: ["intern", "hiring"], roles: ["교육 콘텐츠", "AI 서비스 운영"], logoUrl: null, url: null, isSample: true, isPublished: true, sortOrder: 70 },
  { id: "sample-company-8", name: "가온복지재단", orgType: "other", industry: "공공·행정", region: "대구", description: "복지 상담 기록 요약과 행정 문서 자동화를 시도합니다. 사회복지 분야 과제를 제시합니다.", ways: ["problem", "mentor"], roles: ["사회복지 행정", "문서 요약"], logoUrl: null, url: null, isSample: true, isPublished: true, sortOrder: 80 },
]

/* ───────────── AI 챌린지 체험 데모 (가상 멘토·제출작, 실제 참가자 아님) ───────────── */

export const seedChallengeMentors: ChallengeMentor[] = [
  { id: "m1", name: "윤OO 교수", title: "업무 자동화 컨설턴트 · 국민대 공학박사", areas: ["업무 자동화"], tracks: ["staff", "student"], bio: "행정 문서와 반복 업무를 AI 워크플로우로 바꾸는 일을 돕습니다.", slots: 6, isSample: true },
  { id: "m2", name: "권OO 대표", title: "AI 에이전트 개발자 · 서울대 컴퓨터공학과", areas: ["AI 에이전트"], tracks: ["staff", "student"], bio: "안내·상담 챗봇과 간단한 AI 에이전트를 노코드로 만드는 과정을 돕습니다.", slots: 6, isSample: true },
  { id: "m3", name: "이OO 멘토", title: "데이터 분석가 · 서울대 산업공학 박사 수료", areas: ["데이터 분석"], tracks: ["staff", "student"], bio: "엑셀·노코드 도구로 업무·훈련 데이터를 정리하고 분석·시각화하는 법을 알려 드립니다.", slots: 6, isSample: true },
]

const s = (problem: number, design: number, outcome: number, spread: number) => ({ problem, design, outcome, spread })

export const seedChallengeSubmissions: ChallengeSubmission[] = [
  {
    id: "sub1", track: "staff", title: "교내 행사·세미나 운영 체크리스트와 안내문 초안 자동화", team: "예시팀 A (2명)", affiliation: "학사 행정 부서",
    tools: ["ChatGPT", "Google 스프레드시트"], problem: "행사마다 체크리스트와 안내문을 처음부터 새로 만들어 준비 시간이 길었습니다.",
    process: "지난 행사 문서를 템플릿으로 정리하고, 행사 정보만 넣으면 체크리스트·안내문 초안이 나오는 프롬프트 흐름을 만들었습니다.",
    outcome: "행사 준비 문서 작성 시간이 크게 줄었고, 다른 부서도 템플릿을 복사해 바로 쓸 수 있습니다.", link: "https://example.com/demo-a", status: "submitted",
    reviews: [
      { judge: "심사위원 1", scores: s(27, 26, 22, 14), comment: "반복 업무를 현실적으로 줄였고, 다른 부서로 확산하기 쉽습니다." },
      { judge: "심사위원 2", scores: s(26, 25, 21, 13), comment: "전·후 비교 자료가 명확합니다." },
    ], isSample: true,
  },
  {
    id: "sub2", track: "staff", title: "체육시설 안전점검 일지 요약과 이상 징후 분류 보조", team: "예시 개인 B", affiliation: "시설·안전 관리 부서",
    tools: ["Gemini", "Google 스프레드시트"], problem: "주간 점검 일지가 많아 이상 징후를 빠르게 모아 보기 어려웠습니다.",
    process: "점검 일지를 표로 모으고, AI가 이상 징후를 분류·요약해 유지보수 우선순위를 제안하도록 했습니다.",
    outcome: "점검 보고 누락을 줄이고 유지보수 우선순위를 빠르게 정할 수 있게 됐습니다.", link: "https://example.com/demo-b", status: "submitted",
    reviews: [
      { judge: "심사위원 1", scores: s(25, 23, 20, 12), comment: "현장 실용성이 뚜렷합니다. 입력 양식을 표준화하면 더 좋아집니다." },
      { judge: "심사위원 2", scores: s(24, 24, 19, 12), comment: "분류 결과 검증 방법을 더 적어 주면 좋겠습니다." },
    ], isSample: true,
  },
  {
    id: "sub3", track: "staff", title: "자주 묻는 학사 문의 응답 초안 도우미", team: "예시팀 C (3명)", affiliation: "학생 지원 부서",
    tools: ["Claude", "Notion"], problem: "같은 학사 문의에 매번 답변을 새로 써야 했습니다.",
    process: "규정과 공지를 정리한 자료를 바탕으로 답변 초안을 만들고, 담당자가 검토 후 보내는 흐름을 만들었습니다.",
    outcome: "답변 초안 작성 시간이 줄고 안내 내용이 일정해졌습니다.", link: "https://example.com/demo-c", status: "submitted",
    reviews: [
      { judge: "심사위원 1", scores: s(24, 22, 18, 13), comment: "검토 단계를 둔 점이 좋습니다." },
      { judge: "심사위원 2", scores: s(23, 22, 19, 12), comment: "개인정보가 들어가지 않게 한 기준이 분명합니다." },
    ], isSample: true,
  },
  {
    id: "sub4", track: "staff", title: "연구 과제 정산 서류 점검표 자동 생성", team: "예시 개인 D", affiliation: "연구 지원 부서",
    tools: ["ChatGPT"], problem: "정산 서류 누락이 잦았습니다.", process: "과제 유형별 필요 서류 점검표를 만드는 프롬프트를 정리했습니다.",
    outcome: "작성 중입니다.", link: "", status: "draft", reviews: [], isSample: true,
  },
  {
    id: "sub5", track: "student", title: "훈련 일지 기반 컨디션·부상 위험 알림 보조", team: "예시팀 E (3명)", affiliation: "체육학 전공",
    tools: ["ChatGPT", "Google 스프레드시트", "노코드 자동화"], problem: "훈련 일지를 써도 컨디션 변화를 놓치기 쉬웠습니다.",
    process: "훈련량·수면·통증 기록을 표로 모으고, 기준을 넘으면 AI가 요약과 주의 메시지를 보내도록 했습니다.",
    outcome: "팀원들이 컨디션 변화를 매주 한눈에 확인하고 훈련량을 조절하게 됐습니다.", link: "https://example.com/demo-e", status: "submitted",
    reviews: [
      { judge: "심사위원 1", scores: s(27, 25, 21, 13), comment: "체육대학의 특성을 잘 살린 주제입니다." },
      { judge: "심사위원 3", scores: s(28, 24, 22, 14), comment: "건강 정보 비식별화 기준까지 챙겼습니다." },
    ], isSample: true,
  },
  {
    id: "sub6", track: "student", title: "경기 하이라이트 숏폼 제작 워크플로우", team: "예시 개인 F", affiliation: "스포츠미디어 전공",
    tools: ["생성형 영상 도구", "ChatGPT"], problem: "경기 영상을 숏폼으로 만드는 데 시간이 오래 걸렸습니다.",
    process: "장면 선정, 자막, 썸네일 문구까지 AI로 초안을 만들고 직접 편집하는 흐름을 정리했습니다.",
    outcome: "한 편당 제작 시간이 줄어 학과 SNS에 꾸준히 올릴 수 있게 됐습니다.", link: "https://example.com/demo-f", status: "submitted",
    reviews: [
      { judge: "심사위원 1", scores: s(24, 25, 22, 13), comment: "결과물 완성도가 높습니다." },
      { judge: "심사위원 3", scores: s(23, 26, 21, 12), comment: "초상권 동의 절차를 보고서에 적어 주면 좋겠습니다." },
    ], isSample: true,
  },
  {
    id: "sub7", track: "student", title: "전공 논문 리서치 정리 노트", team: "예시팀 G (2명)", affiliation: "스포츠과학 전공",
    tools: ["Claude", "Notion"], problem: "논문을 읽고 정리하는 데 시간이 많이 들었습니다.",
    process: "논문 요약·비교표를 만들고, 원문 대조로 AI 요약을 검증하는 규칙을 세웠습니다.",
    outcome: "선행연구 정리 시간이 줄고, 출처 확인 습관이 생겼습니다.", link: "https://example.com/demo-g", status: "submitted",
    reviews: [
      { judge: "심사위원 1", scores: s(22, 23, 19, 13), comment: "검증 규칙을 둔 점이 좋습니다." },
      { judge: "심사위원 3", scores: s(23, 22, 18, 14), comment: "다른 학생도 바로 따라 할 수 있습니다." },
    ], isSample: true,
  },
  {
    id: "sub8", track: "student", title: "캠퍼스 체육시설 예약 안내 챗봇", team: "예시 개인 H", affiliation: "레저스포츠 전공",
    tools: ["노코드 챗봇 도구"], problem: "시설 예약 방법을 묻는 질문이 반복됐습니다.",
    process: "예약 규정을 정리해 노코드 챗봇에 넣고 친구들에게 시험해 봤습니다.",
    outcome: "자주 묻는 질문에 바로 답할 수 있게 됐습니다.", link: "https://example.com/demo-h", status: "submitted",
    reviews: [
      { judge: "심사위원 1", scores: s(21, 20, 17, 12), comment: "학교 공식 안내와 연결하면 더 좋겠습니다." },
      { judge: "심사위원 3", scores: s(22, 21, 18, 11), comment: "사용자 반응을 더 측정해 보세요." },
    ], isSample: true,
  },
]

/** 한국체대 공모전 시험 운영 때 심사 화면에 나오는 예시 작품. 실제 제출작이 아닙니다. */
export const contestTrialWorks: { track: ContestTrack; isSample: true; work: Omit<JudgeWork, "score"> }[] = [
  {
    track: "student",
    isSample: true,
    work: {
      id: "sample-1",
      receiptNo: "A-TEST-0001",
      title: "[예시] 신입생을 위한 학과 소개 영상",
      topic: "AI를 활용한 학과 소개·홍보",
      summary: "학과 수업과 진로를 AI로 정리해 1분 영상으로 만든 예시입니다. 실제 제출작이 아닙니다.",
      resultUrl: "https://example.com",
      videoUrl: null,
      files: [{ id: "sample-file-1", kind: "report", ext: "pdf", size: 1_250_000 }],
    },
  },
  {
    track: "student",
    isSample: true,
    work: {
      id: "sample-2",
      receiptNo: "A-TEST-0002",
      title: "[예시] 훈련과 수업을 함께 챙기는 하루 계획",
      topic: "AI를 활용한 대학 생활 소개",
      summary: "훈련 일정과 수업 과제를 AI로 정리해 하루 계획을 짜는 예시입니다. 실제 제출작이 아닙니다.",
      resultUrl: null,
      videoUrl: null,
      files: [{ id: "sample-file-2", kind: "report", ext: "pdf", size: 1_250_000 }],
    },
  },
  {
    track: "staff",
    isSample: true,
    work: {
      id: "sample-3",
      receiptNo: "B-TEST-0001",
      title: "[예시] 자주 묻는 민원 답변 초안 만들기",
      topic: "행정 업무 개선",
      summary: "반복되는 민원의 답변 초안을 AI로 만들고 담당자가 확인하는 예시입니다. 실제 제출작이 아닙니다.",
      resultUrl: "https://example.com",
      videoUrl: null,
      files: [{ id: "sample-file-3", kind: "report", ext: "pdf", size: 1_250_000 }],
    },
  },
  {
    track: "staff",
    isSample: true,
    work: {
      id: "sample-4",
      receiptNo: "B-TEST-0002",
      title: "[예시] 강의 자료로 확인 문제 만들기",
      topic: "수업 활용",
      summary: "강의 자료를 바탕으로 AI가 만든 확인 문제를 교원이 다듬는 예시입니다. 실제 제출작이 아닙니다.",
      resultUrl: null,
      videoUrl: null,
      files: [{ id: "sample-file-4", kind: "report", ext: "pdf", size: 1_250_000 }],
    },
  },
]
