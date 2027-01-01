/**
 * 사이트 고정 문구 모음
 *
 * `draft: true` 또는 주석 `[확정 필요]`가 붙은 항목은 아직 확정 전인 문구입니다.
 * 확정되면 이 파일에서 바로 고치면 됩니다. (사이트 화면에는 따로 표시하지 않습니다.)
 */

import { subsiteHref } from "@/lib/subsites"

export const company = {
  name: "더에이아이랩",
  nameEn: "The AI Lab",
  address: "서울특별시 강남구 영동대로 324, 804호",
  ceo: "최영준",
  tel: "02-2039-9355",
  fax: "02-2039-9356",
  email: "sanders@codingx.ai",
  businessNumber: "439-87-00757",
  mailOrderNumber: "제 2020-서울강남-02380",
  codingxUrl: "https://codingx.ai",
}

export const nav = [
  { href: "/ax", label: "AX 서비스" },
  { href: "/education", label: "AI 교육" },
  { href: "/experts", label: "전문가" },
  { href: "/references", label: "레퍼런스" },
  { href: "/about", label: "회사소개" },
] as const

/** 상단 메뉴에는 없고 푸터에만 보이는 링크 */
export const footerLinks = [
  { href: "/news", label: "언론 보도" },
  { href: "/careers", label: "채용" },
] as const

/* ───────────────────────── 홈 ───────────────────────── */

export const hero = {
  draft: true, // [확정 필요] 메인 카피
  eyebrow: "교육에서 시작하는 AX",
  title: ["AI를 배우는 데서 끝나지 않고,", "일하는 방식까지 바꿉니다"],
  description:
    "구성원이 자기 업무에 맞는 AI 에이전트를 직접 만들어 보고, 효과가 확인된 과제는 실제 업무 시스템으로 구축합니다. 더에이아이랩은 교육과 구축을 하나로 잇는 AX 파트너입니다.",
  /** 배너 아래 '읽어 보기' 링크. 누르면 '우리의 방식' 섹션으로 내려갑니다. */
  scrollLabel: "교육에서 AX까지, 어떻게 진행되나요",
  /** 배너 오른쪽 그림: '우리의 방식' 3단계(approach.steps)에 붙이는 단계 이름과 결과물 */
  journey: {
    label: "교육에서 시작하는 AX 여정",
    stages: [
      { tag: "직무 맞춤 교육", result: "에이전트 원리와 한계 이해" },
      { tag: "과제 선별·파일럿", result: "1인 1에이전트 시제품" },
      { tag: "확산·내재화", result: "실제 업무 시스템으로 구축" },
    ],
  },
}

export const problems = {
  title: "AI 도구는 도입했는데, 왜 일하는 방식은 그대로일까요?",
  items: [
    {
      title: "우리 조직의 맥락을 모릅니다",
      body: "범용 AI는 우리 회사의 규정, 양식, 판단 기준을 모릅니다. 결과물을 다시 고치는 데 시간이 더 듭니다.",
      answer: "구성원이 자기 업무와 기준을 담아 직접 에이전트를 설계합니다.",
    },
    {
      title: "일부 업무만 자동화되고 끝납니다",
      body: "한 업무만 자동화하면 앞뒤 업무에서 병목이 생깁니다. 무엇부터, 어디까지 바꿀지 기준이 없습니다.",
      answer: "교육 중 나온 과제를 효과와 확산 가능성으로 골라 순서를 정합니다.",
    },
    {
      title: "역량이 조직에 남지 않습니다",
      body: "외부에서 만들어 주고 떠나면, 몇 달 뒤 유지하고 고칠 사람이 없습니다.",
      answer: "교육 회사답게, 사내 담당자가 직접 운영하고 개선하도록 키웁니다.",
    },
  ],
}

export const approach = {
  title: "교육에서 시작하는 AX",
  description:
    "진단 컨설팅에 수개월을 쓰는 대신, 교육으로 구성원이 직접 과제를 찾고 시제품을 만듭니다. 효과가 보이는 과제부터 구축하기 때문에 실패 비용이 작고 속도가 빠릅니다.",
  steps: [
    {
      title: "배운다",
      body: "직무 맞춤 AI 에이전트 교육으로 구성원이 원리와 한계를 이해합니다.",
    },
    {
      title: "만들어 본다",
      body: "각자 실제 업무 1건을 골라 에이전트를 시범 구축하고 효과를 추정합니다.",
    },
    {
      title: "일이 바뀐다",
      body: "효과가 확인된 과제를 보안과 연동까지 갖춰 구축하고 조직에 확산합니다.",
    },
  ],
}

export const segments = [
  {
    key: "company",
    title: "기업",
    description: "부서별 반복 업무를 에이전트로 바꿉니다.",
    examples: ["주간 보고서·회의록 초안", "고객 문의 답변 초안", "여러 엑셀 취합과 현황 리포트"],
  },
  {
    key: "university",
    title: "대학",
    description: "교수의 수업·연구, 직원의 행정 업무를 지원합니다.",
    examples: ["강의계획서·퀴즈 생성", "문헌 탐색·연구 데이터 정리", "공문·규정 근거 확인"],
  },
  {
    key: "public",
    title: "공공기관",
    description: "문서와 민원 중심 업무의 처리 시간을 줄입니다.",
    examples: ["보고서·공문 초안", "규정 기반 민원 답변 초안", "정기 현황 자동 보고"],
  },
] as const

/** 모든 페이지 하단의 상담 유도 띠 */
export const consultBand = {
  title: "우리 조직은\n어디부터 시작하면 좋을까요?",
  description: "업무와 목표를 알려 주시면 담당자가 1영업일 안에 연락드립니다. 상담은 무료이며 계약 의무가 없습니다.",
  // 상담하면 받는 것 [확정 필요] 실제 제공 범위
  benefits: ["우리 조직 업무에서 AX 과제 후보 찾기", "조직 수준에 맞는 교육·AX 로드맵 제안", "예상 기간과 비용 범위 안내"],
  cta: "무료 상담 요청하기",
}

/* ───────────────────────── AX 서비스 ───────────────────────── */

export const axIntro = {
  title: "AX는 도구를 들이는 일이 아니라,\n일하는 방식을 바꾸는 일입니다",
  description:
    "AI 전환(AX, AI Transformation)은 구성원이 AI와 함께 일하는 방식을 조직에 정착시키는 과정입니다. 더에이아이랩은 교육으로 출발해 구축과 내재화까지 함께합니다.",
  compare: [
    { label: "목표", tool: "AI 도구 계정 배포", ax: "업무 처리 방식과 성과의 변화" },
    { label: "시작점", tool: "도구 기능 소개", ax: "구성원의 실제 업무 1건" },
    { label: "결과물", tool: "사용 가이드", ax: "실제로 쓰는 에이전트·워크플로우" },
    { label: "이후", tool: "사용률 저하", ax: "사내 담당자가 운영·개선" },
  ],
}

export const differentiators = [
  {
    title: "구성원이 직접 과제를 찾습니다",
    body: "현업을 가장 잘 아는 사람이 교육 중 자기 업무를 분석하고 자동화 과제를 정의합니다.",
  },
  {
    title: "효과를 먼저 확인합니다",
    body: "시범 구축과 절감 효과 추정으로, 투자 전에 무엇이 실제로 통하는지 확인합니다.",
  },
  {
    title: "데이터 과제까지 다룹니다",
    body: "AICE 교육으로 쌓은 분석형 AI 역량으로, 문서 자동화를 넘어 예측·분석이 필요한 과제까지 함께 풉니다.",
  },
  {
    title: "역량이 조직에 남습니다",
    body: "사내 담당자를 육성하고 활용 가이드라인을 만들어, 외부 의존 없이 운영합니다.",
  },
]

export interface WorkflowStep {
  no: string
  title: string
  summary: string
  duration: string
  activities: string[]
  deliverables: string[]
  participants: string
  current?: boolean
  /** 단계 설명 아래 덧붙이는 안내와 링크 */
  note?: { text: string; href: string; label: string }
}

export const workflow: { draft: boolean; contractNote: string; steps: WorkflowStep[] } = {
  draft: true, // [확정 필요] 단계 명칭과 기간
  contractNote: "단계별로 따로 계약할 수 있습니다. 교육만 먼저 진행하고, 결과를 본 뒤 파일럿 구축을 결정해도 됩니다.",
  steps: [
    {
      no: "01",
      title: "무료 상담",
      summary: "조직과 부서의 반복 업무, 목표, 제약을 파악합니다.",
      duration: "1주",
      activities: ["담당자 인터뷰", "대상 부서·직무 정리", "보안·데이터 환경 확인"],
      deliverables: ["교육·AX 범위 제안서"],
      participants: "고객 담당자, 더에이아이랩 컨설턴트",
      current: true,
    },
    {
      no: "02",
      title: "직무 맞춤 에이전트 교육",
      summary: "부서·직무별 트랙으로 교육하고, 각자 실제 업무 1건을 시범 구축합니다.",
      duration: "1~3일",
      activities: [
        "에이전트 원리와 한계 이해",
        "직무별 에이전트 실습",
        "도구 연결과 반복 업무 자동화",
        "안전한 활용 기준",
        "데이터 과제가 있으면 AICE 기반 분석형 AI 교육 병행",
      ],
      deliverables: ["1인 1에이전트 시제품", "업무 설계 캔버스", "절감 효과 추정"],
      participants: "대상 구성원, 강사진",
      current: true,
      note: {
        text: "AI 교육 로드맵의 'AI 에이전트' 과정과 같은 교육입니다. 조직 수준에 따라 AICE·머신러닝 기초 교육을 앞에 더할 수 있습니다.",
        href: "/education#roadmap",
        label: "교육 로드맵 보기",
      },
    },
    {
      no: "03",
      title: "과제 선별",
      summary: "STEP 02에서 만든 에이전트 시제품 중, 효과가 크고 확산 가능한 과제를 고릅니다.",
      duration: "1~2주",
      activities: ["결과물 리뷰", "효과·난이도·확산성 평가", "우선순위 워크숍"],
      deliverables: ["우선순위 과제 목록", "과제별 기대 효과"],
      participants: "부서 리더, 교육 참여자, 컨설턴트",
    },
    {
      no: "04",
      title: "파일럿 구축",
      summary: "선정 과제를 보안·권한·사내 시스템 연동까지 갖춰 구축합니다.",
      duration: "4~8주",
      activities: ["상세 설계", "데이터·도구 연동", "현업 테스트", "성공 기준 검증"],
      deliverables: ["실사용 에이전트·워크플로우", "테스트 결과 보고"],
      participants: "현업 담당자, 구축 엔지니어",
    },
    {
      no: "05",
      title: "확산·내재화",
      summary: "다른 부서로 넓히고, 사내 담당자가 직접 운영하도록 육성합니다.",
      duration: "상시",
      activities: ["사내 담당자 심화 교육", "활용 가이드라인 수립", "확산 부서 지원"],
      deliverables: ["운영 매뉴얼", "사내 AI 활용 기준"],
      participants: "사내 담당자, 확산 부서",
    },
    {
      no: "06",
      title: "성과 측정",
      summary: "절감 시간과 품질 지표를 측정하고 다음 과제를 정합니다.",
      duration: "분기별",
      activities: ["지표 측정", "사용 현황 분석", "다음 과제 제안"],
      deliverables: ["성과 보고서"],
      participants: "고객 경영진·담당자, 컨설턴트",
    },
  ],
}

export const scenarios = {
  draft: true,
  note: "아래는 적용 예상 시나리오이며, 실제 성과는 조직과 업무에 따라 다릅니다.",
  teamLabel: "부서",
  beforeLabel: "지금",
  afterLabel: "에이전트 도입 후",
  groups: [
    {
      key: "company",
      label: "기업",
      items: [
        {
          team: "영업",
          before: "고객 미팅 후 회의록과 제안 요약을 직접 정리하느라 하루 1~2시간을 씁니다.",
          after: "미팅 메모를 넣으면 회의록, 후속 메일, CRM 입력 초안이 한 번에 나옵니다.",
        },
        {
          team: "인사",
          before: "규정 문의에 매번 규정집을 찾아 답하고, 같은 질문이 반복됩니다.",
          after: "사내 규정 기반 답변 초안을 만들고, 담당자는 검토 후 발송만 합니다.",
        },
        {
          team: "재무·경영지원",
          before: "부서별 엑셀을 모아 월간 현황 보고서를 만드는 데 며칠이 걸립니다.",
          after: "파일을 모아 요약표와 차트, 보고서 초안을 자동으로 만듭니다.",
        },
        {
          team: "CS",
          before: "비슷한 문의에 매번 새로 답을 쓰고, 답변 품질이 사람마다 다릅니다.",
          after: "FAQ와 정책에 근거한 답변 초안으로 응대 시간과 편차를 줄입니다.",
        },
      ],
    },
    {
      key: "university",
      label: "대학",
      items: [
        {
          team: "교수 · 수업",
          before: "강의계획서, 주차별 자료, 복습 퀴즈를 매 학기 새로 만듭니다.",
          after: "학습목표에 맞춰 자료와 퀴즈 초안을 만들고 정렬과 난이도를 점검합니다.",
        },
        {
          team: "교수 · 연구",
          before: "문헌 탐색과 요약, 데이터 정리에 연구 시간이 많이 들어갑니다.",
          after: "문헌 요약과 데이터 정리·시각화를 에이전트가 돕고 출처를 함께 검증합니다.",
        },
        {
          team: "직원 · 행정",
          before: "공문과 보고서를 작성할 때 규정 근거를 일일이 찾아야 합니다.",
          after: "규정 근거를 확인한 공문·보고서 초안을 통일된 양식으로 만듭니다.",
        },
        {
          team: "직원 · 학생 응대",
          before: "학사 일정, 장학 등 반복 문의 응대에 업무 시간이 쪼개집니다.",
          after: "규정·FAQ 기반 답변 초안을 만들고, 사람이 검토한 뒤 발송합니다.",
        },
      ],
    },
    {
      key: "public",
      label: "공공기관",
      items: [
        {
          team: "기획·행정",
          before: "보고서와 공문 초안 작성, 양식 맞추기에 많은 시간을 씁니다.",
          after: "지침과 양식에 맞춘 초안을 만들고 담당자는 판단과 수정에 집중합니다.",
        },
        {
          team: "민원",
          before: "유사 민원에 대한 답변을 매번 새로 작성합니다.",
          after: "관련 규정을 근거로 답변 초안을 만들고 승인 후 발송합니다.",
        },
        {
          team: "현황 관리",
          before: "정기 현황 자료를 여러 부서에서 받아 수작업으로 취합합니다.",
          after: "정기 보고를 예약 실행해 취합과 요약을 자동으로 처리합니다.",
        },
      ],
    },
  ],
}

export const products = {
  draft: true, // [확정 필요] 상품 구성
  items: [
    {
      name: "AX 진단 상담",
      price: "무료",
      target: "AX를 처음 검토하는 조직",
      duration: "1주",
      scope: ["담당자 인터뷰", "적용 가능 업무 정리", "교육·AX 범위 제안"],
    },
    {
      name: "교육형 AX 패키지",
      price: "별도 문의",
      target: "구성원 역량과 과제 발굴을 함께 원하는 조직",
      duration: "2~4주",
      scope: ["직무 맞춤 에이전트 교육", "1인 1에이전트 시범 구축", "과제 선별 워크숍"],
      highlight: true,
    },
    {
      name: "파일럿 구축",
      price: "별도 문의",
      target: "효과가 확인된 과제를 실제로 쓰려는 조직",
      duration: "4~8주",
      scope: ["상세 설계와 구축", "사내 도구·데이터 연동", "현업 테스트와 검증"],
    },
    {
      name: "확산·운영 지원",
      price: "별도 문의",
      target: "전사로 넓히고 스스로 운영하려는 조직",
      duration: "상시",
      scope: ["사내 담당자 육성", "활용 가이드라인 수립", "분기별 성과 측정"],
    },
  ],
}

export const safetyPrinciples = [
  {
    title: "개인정보·기밀 보호",
    body: "입력하면 안 되는 정보의 기준을 먼저 정하고, 필요한 경우 사내 환경에서만 동작하도록 설계합니다.",
  },
  {
    title: "사람이 확인하는 지점",
    body: "외부로 나가는 문서와 답변은 담당자 검토와 승인을 거치도록 업무 흐름을 설계합니다.",
  },
  {
    title: "최소 권한",
    body: "에이전트가 접근하는 데이터와 도구의 권한을 업무에 필요한 만큼만 부여합니다.",
  },
  {
    title: "조직의 활용 기준",
    body: "AI 사용 범위, 공개 원칙, 책임 소재를 담은 사내 가이드라인을 함께 만듭니다.",
  },
]

export const faqs = {
  draft: true, // [확정 필요] 비용 공개 범위
  items: [
    {
      q: "AX는 정확히 무엇인가요?",
      a: "AI 도구를 도입하는 데서 그치지 않고, 구성원이 AI와 함께 일하는 방식을 조직에 정착시키는 과정입니다. 더에이아이랩은 교육으로 시작해 과제 선별, 구축, 내재화까지 단계별로 진행합니다.",
    },
    {
      q: "교육만 먼저 받아도 되나요?",
      a: "네. 모든 단계는 따로 진행할 수 있습니다. 교육 결과를 보고 다음 단계를 결정하시면 됩니다.",
    },
    {
      q: "비용은 어느 정도인가요?",
      a: "진단 상담은 무료이며, 이후 단계는 대상 인원, 교육 시간, 구축 범위에 따라 달라집니다. 상담 후 조직 규모에 맞춘 견적을 드립니다.",
    },
    {
      q: "개발팀이 없어도 가능한가요?",
      a: "가능합니다. 교육 단계는 코딩 경험이 없어도 참여할 수 있도록 설계되어 있고, 구축 단계는 더에이아이랩이 직접 진행합니다.",
    },
    {
      q: "어떤 업무부터 시작하는 게 좋나요?",
      a: "반복이 많고, 결과물의 기준이 분명하고, 사람이 최종 확인할 수 있는 업무가 좋은 출발점입니다. 보고서·회의록 초안, 자료 취합, 문의 답변 초안이 대표적입니다.",
    },
    {
      q: "보안이 걱정됩니다.",
      a: "교육 단계부터 입력 금지 정보, 승인 지점, 권한 범위를 함께 정합니다. 구축 시에는 조직의 보안 정책에 맞춰 사용 도구와 데이터 범위를 설계합니다.",
    },
  ],
}

/* ───────────────────────── AI 교육 ───────────────────────── */

export const educationIntro = {
  title: "직무에 바로 쓰는 AI 교육",
  description:
    "도구 사용법을 나열하는 교육이 아닙니다. 수강생 한 명 한 명이 자기 업무 1건을 골라 AI 에이전트를 직접 설계하고 만들어 봅니다.",
  principlesTitle: "도구 사용법이 아니라, 내 일을 바꾸는 교육",
  principles: [
    { title: "내 업무가 교재", body: "실습 과제는 수강생의 실제 업무에서 가져옵니다." },
    { title: "결과물로 끝나는 교육", body: "교육이 끝나면 각자 만든 에이전트와 설계 캔버스가 남습니다." },
    { title: "안전한 활용까지", body: "개인정보, 보안, 사람이 확인할 지점을 함께 배웁니다." },
  ],
}

export const programs = {
  draft: true,
  groups: [
    {
      key: "company",
      label: "기업",
      items: [
        {
          name: "부서별 AI 에이전트 실무",
          target: "영업·마케팅·인사·재무·CS 등 현업 부서",
          format: "오프라인 실습 · 1~2일",
          points: ["부서 반복 업무 분석", "보고서·문서 에이전트", "도구 연결과 자동화", "우리 부서 업무 자동화 구축"],
        },
        {
          name: "리더를 위한 AX 워크숍",
          target: "팀장·임원",
          format: "워크숍 · 반나절",
          points: ["AX 개념과 국내외 사례", "우리 조직 적용 영역 찾기", "도입 우선순위와 거버넌스"],
        },
      ],
    },
    {
      key: "university",
      label: "대학",
      items: [
        {
          name: "교수 트랙: 수업·연구 에이전트",
          target: "교원",
          format: "오프라인 실습 · 2일(12시간)",
          points: ["수업 설계 에이전트", "연구 지원 에이전트", "에이전트 시대의 평가 재설계", "나만의 수업·연구 에이전트 구축"],
        },
        {
          name: "직원 트랙: 행정 업무 에이전트",
          target: "교직원",
          format: "오프라인 실습 · 2일(12시간)",
          points: ["행정 문서 에이전트", "자료 취합·분석 자동화", "민원·학생 응대 지원", "우리 부서 업무 자동화 구축"],
        },
      ],
    },
    {
      key: "public",
      label: "공공기관",
      items: [
        {
          name: "공공 행정 AI 에이전트 실무",
          target: "공공기관 실무자",
          format: "오프라인·온라인 · 1~2일",
          points: ["공문·보고서 초안", "규정 기반 민원 답변", "정기 보고 자동화", "공공 데이터 안전 활용"],
        },
        {
          name: "생성형 AI 기초 역량",
          target: "AI 입문 구성원",
          format: "오프라인·온라인 · 1일",
          points: ["생성형 AI 원리와 한계", "업무별 활용 실습", "안전한 활용 기준"],
        },
      ],
    },
  ],
}

export const sampleCurriculum = {
  draft: true,
  title: "대표 커리큘럼 예시 (2일 · 12시간)",
  note: "대상과 직무에 맞춰 모듈을 바꿔 구성합니다. 교육 일수·시간과 일정도 기관 사정에 맞춰 유연하게 설계합니다.",
  days: [
    {
      day: "1일차",
      focus: "에이전트를 이해하고 직무에 적용해 봅니다",
      modules: [
        { name: "기초와 자동화", body: "바이브코딩과 AI 프로젝트 기능으로 나만의 AI 도우미 만들기", type: "강의" },
        { name: "에이전트 이해와 도구 체험", body: "챗봇과 에이전트의 차이, 구성요소, 최신 동향과 실습", type: "실습" },
        { name: "직무별 에이전트 실습 ①", body: "문서·보고서 작성 에이전트, 근거 확인과 양식 통일", type: "실습" },
        { name: "직무별 에이전트 실습 ②", body: "여러 자료 취합·분석, 요약 보고와 표·차트 작성", type: "실습" },
      ],
    },
    {
      day: "2일차",
      focus: "업무 도구와 연결해 나만의 에이전트를 만듭니다",
      modules: [
        { name: "도구 연결과 반복 업무 자동화", body: "메일·캘린더·드라이브 연결, 워크플로 저장과 예약 실행", type: "실습" },
        { name: "응대·검토 업무 지원", body: "규정·FAQ 기반 답변 초안, 사람 검토 후 발송 원칙", type: "실습" },
        { name: "안전한 활용", body: "개인정보 입력 기준, 권한 과다 위험, 승인 지점 설계", type: "강의+토의" },
        { name: "나의 업무 에이전트 구축", body: "반복 업무 1건 선정, 설계 캔버스, 시범 구축, 절감 효과 추정", type: "프로젝트" },
      ],
    },
  ],
}

/** 커리큘럼 아래에 한 줄로 남기는 교육 형태 안내 */
export const educationFormatNote =
  "교육은 오프라인 실습, 온라인 라이브, 두 방식을 섞은 혼합형 중 현장에 맞는 형태로 진행합니다."

export const educationOutputs = [
  { title: "업무 설계 캔버스", body: "자동화할 업무의 입력, 처리, 결과, 확인 지점을 정리한 설계서" },
  { title: "시범 구축한 에이전트", body: "수강생이 자기 업무 1건에 직접 적용해 본 에이전트" },
  { title: "절감 효과 추정", body: "업무별 예상 절감 시간과 확산 가능성 정리" },
]

/** 교육 후 결과물 섹션: 세 결과물이 AX 과제 선별로 이어지는 흐름 */
export const educationOutcome = {
  title: "교육이 AX의 첫 단계가 됩니다",
  description: "교육이 끝나면 조직에 세 가지 결과물이 남고, 이를 바탕으로 실제로 구축할 AX 과제를 고릅니다.",
  next: {
    label: "다음 단계",
    title: "AX 과제 선별",
    body: "결과물 중 효과가 크고 확산 가능한 과제를 골라 파일럿 구축으로 이어갑니다.",
    cta: "AX 진행 방식 보기",
    href: "/ax?step=3#workflow",
  },
}

/** codingx.ai: 메뉴에는 두지 않고 AICE 교육 본문 안에서 실습 플랫폼으로 소개 */
export const codingx = {
  draft: true, // [확정 필요] codingx.ai와 실기랩의 관계 표현
  name: "codingx.ai",
  tagline: "AICE 교육이 이루어지는 실습 플랫폼",
  description:
    "더에이아이랩이 직접 운영하는 AI·데이터 교육 플랫폼입니다. 설치 없이 브라우저에서 바로 코드를 실행하고, 실제 시험과 같은 환경에서 연습하며, 제출하면 바로 채점 결과를 확인합니다.",
  features: [
    "Python·R·SQL을 설치 없이 브라우저에서 실행",
    "실제 시험과 같은 화면·환경에서 연습",
    "제출 즉시 자동 채점과 영역별 약점 안내",
    "강사용 반 관리와 문항별 오답 현황",
  ],
  /** 자격 실기 연습 사이트 */
  practice: {
    name: "실기랩",
    url: "https://silgilab.vercel.app",
    label: "실기랩에서 실기 연습해 보기",
  },
}

/* ───────────────────────── AI 역량 기반 (분석형 + 생성형) ───────────────────────── */

/**
 * AICE 실적을 AX의 '데이터 기반'으로 연결합니다.
 * 분석형 AI(AICE·ML) + 생성형 AI(바이브코딩·Agent) → 데이터와 업무를 함께 바꾸는 AX
 */
export const aiFoundation = {
  title: "분석형 AI와 생성형 AI, 두 가지 역량을 모두 가르칩니다",
  description:
    "AX는 문서 작업 자동화만으로 끝나지 않습니다. 데이터를 읽고 예측하는 분석형 AI와,\n직접 만들고 업무를 대신 처리하는 생성형 AI가 함께 있어야 일하는 방식이 바뀝니다.",
  pillars: [
    {
      key: "analytic",
      label: "분석형 AI",
      title: "데이터로 판단합니다",
      body: "데이터를 정리·분석하고 시각화하고, 예측·분류 모델을 만드는 역량입니다.",
      points: ["데이터 분석·시각화", "AI 모델링 실무", "자격연계(AICE 국가공인)"],
      badge: "AI 모델링",
    },
    {
      key: "generative",
      label: "생성형 AI",
      title: "직접 만들고, 업무를 맡깁니다",
      body: "업무 도구를 직접 만들고, 반복 업무를 에이전트로 자동화하는 역량입니다.",
      points: ["바이브코딩으로 업무 도구 만들기", "AI 에이전트 실무", "자격연계(AICE Generative 1급/2급)"],
      badge: "AI Agent",
    },
  ],
}

/**
 * 홈 '01 배운다 → 02 만들어 본다 → 03 일이 바뀐다' 흐름의 섹션 머리말.
 * 배너 오른쪽 'AX 여정' 카드(hero.journey)와 같은 순서·이름을 씁니다.
 */
export const homeFlow = {
  learnEyebrow: "01 배운다 · 교육 역량",
  buildEyebrow: "02 만들어 본다 · 구축 역량",
  changeEyebrow: "03 일이 바뀐다 · AX 사례",
}

/** 구축 역량: 교육에서 나온 과제를 실제 시스템으로 만드는 범위 (회사 확인 완료: 다섯 가지 모두 가능) */
export const buildCapability = {
  draft: true, // [확정 필요] 제목·설명 문구
  title: "교육에서 나온 과제를, 실제로 돌아가는 시스템으로 만듭니다",
  description:
    "재직자 교육에서 함께 정리한 실제 업무를, 보안과 사내 시스템 연동까지 갖춘 AI 에이전트로 구축합니다.",
  items: [
    {
      key: "agent",
      title: "업무 에이전트",
      body: "보고서·회의록·답변 초안처럼 반복되는 문서 업무를 맡는 직무별 에이전트를 만듭니다.",
    },
    {
      key: "search",
      title: "사내 문서 검색",
      body: "규정·매뉴얼·지난 자료에서 근거를 찾아, 출처와 함께 답하도록 만듭니다.",
    },
    {
      key: "automation",
      title: "반복 업무 자동화",
      body: "여러 파일 취합, 정기 리포트, 알림처럼 정해진 흐름을 사람 손 없이 처리합니다.",
    },
    {
      key: "integration",
      title: "사내 시스템 연동",
      body: "지금 쓰고 있는 업무 시스템과 연결해, 에이전트가 데이터를 읽고 결과를 바로 남깁니다.",
    },
    {
      key: "security",
      title: "보안 환경 구축",
      body: "개인정보와 내부 자료가 밖으로 새지 않도록 권한, 기록, 데이터 범위를 정해 둡니다.",
    },
  ],
  /** 다섯 칸 옆 여섯 번째 칸: 진행 방식으로 안내 */
  next: {
    title: "교육 결과를 보고 결정하세요",
    body: "교육만 먼저 진행하고, 효과가 보이는 과제가 나오면 그때 구축을 시작해도 됩니다.",
    cta: "진행 방식 보기",
    href: "/ax#workflow",
  },
  showcaseTitle: "교육에 참여한 재직자가 자기 업무로 만든 AI 에이전트",
  showcaseDescription: "교육 중에 각자 맡은 업무 1건을 골라 직접 설계하고 시범 구축한 결과물입니다.",
}

/** AX 사례. 'AX 구축' 레퍼런스가 아직 없으면 예상 시나리오를 대신 보여 줍니다. */
export const axCases = {
  draft: true, // [확정 필요] 문구
  title: "교육 다음에는, 일하는 방식이 바뀌어야 합니다",
  /** 사례가 있을 때 */
  description: "효과가 확인된 과제를 구축해 실제 업무가 바뀐 사례입니다.",
  /** 사례가 없을 때: 시나리오 위 설명 */
  scenarioDescription:
    "업무를 AI 에이전트로 바꾸면 부서별로 이렇게 달라집니다. 실제 효과는 조직과 업무에 따라 다릅니다.",
}

/* ───────────────────────── 교육 과정 로드맵 ───────────────────────── */

export interface RoadmapStep {
  no: string
  name: string
  pillar: "analytic" | "generative"
  courses: string[]
  body: string
  outcome: string
}

/** AICE → ML → 바이브코딩 → AI 에이전트 → AX 로 이어지는 학습 경로 */
export const courseRoadmap: {
  draft: boolean
  title: string
  description: string
  steps: RoadmapStep[]
  ax: { title: string; body: string; cta: string; href: string }
} = {
  draft: true, // [확정 필요] 과정명과 단계 구성
  title: "AICE에서 AI 에이전트까지, 한 줄로 이어지는 교육",
  description:
    "조직의 수준에 맞는 단계에서 시작합니다. 단계가 올라갈수록 구성원이 직접 풀 수 있는 업무 과제가 커지고, 마지막에는 AX 과제로 이어집니다.",
  steps: [
    {
      no: "01",
      name: "데이터 리터러시",
      pillar: "analytic",
      courses: ["AICE Basic", "데이터 분석 기초"],
      body: "코딩 없이 데이터를 다루고 AI 모델이 만들어지는 흐름을 이해합니다.",
      outcome: "데이터로 말하는 구성원",
    },
    {
      no: "02",
      name: "머신러닝 실무",
      pillar: "analytic",
      courses: ["AICE Associate(국가공인) · Professional", "ML 과정"],
      body: "파이썬으로 데이터를 전처리하고 예측·분류 모델을 직접 만들어 성능을 개선합니다.",
      outcome: "예측·분석 과제를 정의하는 역량",
    },
    {
      no: "03",
      name: "바이브코딩",
      pillar: "generative",
      courses: ["바이브코딩", "AICE Generative"],
      body: "AI와 대화하며 업무에 필요한 도구와 간단한 서비스를 직접 만듭니다.",
      outcome: "필요한 도구를 직접 만드는 구성원",
    },
    {
      no: "04",
      name: "AI 에이전트",
      pillar: "generative",
      courses: ["AI Agent 과정", "직무 맞춤 에이전트"],
      body: "문서·자료·응대 업무를 에이전트로 자동화하고, 자기 업무 1건을 시범 구축합니다.",
      outcome: "1인 1에이전트와 AX 과제 후보",
    },
  ],
  ax: {
    title: "AX로 이어가기",
    body: "교육에서 나온 과제를 AX 3단계 '과제 선별'부터 이어받아, 조직의 업무 시스템으로 구축하고 확산합니다.",
    cta: "AX 3단계부터 보기",
    href: "/ax?step=3#workflow",
  },
}

/* ───────────────────────── AICE (분석형 AI 교육) ───────────────────────── */

export const aice = {
  draft: true, // [확정 필요] 실적 수치(임시: 기관 100곳, 수강생 5,000명)
  eyebrow: "AICE 교육",
  title: "AICE, AX의 데이터 기초 체력",
  description:
    "AICE는 데이터 분석과 AI 활용 역량을 실습으로 검증하는 AI 역량 자격입니다.\n더에이아이랩은 대학·공공기관·기업·고교에서 AICE 교육을 꾸준히 운영해 왔고,\n이 경험이 AX에서 데이터 과제를 다루는 기반이 됩니다.",
  stats: [
    { label: "AICE 교육 기관", value: "100", suffix: "곳+" },
    { label: "AICE 누적 수강생", value: "5,000", suffix: "명+" },
  ],
  levels: [
    {
      name: "AICE Basic",
      target: "AI 입문자, 비전공 실무자",
      body: "코딩 없이 데이터를 분석하고 AI 모델을 만드는 흐름을 익힙니다.",
    },
    {
      name: "AICE Associate(국가공인)",
      target: "데이터를 다루는 실무자",
      body: "파이썬으로 전처리부터 머신러닝·딥러닝 모델링까지 직접 수행합니다.",
    },
    {
      name: "AICE Professional",
      target: "모델링 심화 실무자",
      body: "직접 만든 모델로 목표 성능을 넘기는 실전형 모델링 역량을 기릅니다.",
    },
    {
      name: "AICE Generative",
      target: "생성형 AI 활용 실무자",
      body: "프롬프트 작성, 결과 검증, 분석 업무에 생성형 AI를 활용합니다.",
    },
  ],
  /** AICE 외에 함께 운영하는 데이터 자격 과정 */
  otherCerts: ["빅데이터분석기사", "ADsP", "SQLD", "경영정보시각화능력"],
  highlights: [
    { label: "운영 대상", value: "대학 · 공공기관 · 기업 · 고교" },
    { label: "운영 형태", value: "대면 · 비대면 · VOD · 시험 대비 특강" },
  ],
  /** AX로 이어지는 방식 */
  bridge: [
    "AICE로 데이터를 다룰 줄 아는 구성원이 생깁니다.",
    "바이브코딩·에이전트 교육으로 그 역량을 업무 자동화에 연결합니다.",
    "예측·분석이 필요한 AX 과제를 사내에서 직접 정의할 수 있게 됩니다.",
  ],
}

/**
 * AI·데이터 교육을 함께한 기관 (실기랩 사이트에 공개된 목록 기준)
 * [확정 필요] 홈페이지 공개 여부를 기관별로 확인하세요.
 */
export const partnerOrgs = {
  draft: true,
  title: "AI·데이터 교육을 함께한 기관",
  names: [
    "NH투자증권",
    "미래에셋증권",
    "삼성생명",
    "현대캐피탈",
    "KT × 서울특별시교육청",
    "신용보증재단중앙회",
    "중소벤처기업진흥공단",
    "한국환경공단",
    "경기도경제과학진흥원",
    "강원정보문화산업진흥원",
    "경남투자경제진흥원",
    "제주산학융합원",
    "전북특별자치도인재개발원",
    "인천AI융합교육원",
    "대구공공시설관리공단",
    "강남구",
    "서초구",
    "김포시",
    "군포시 청년공간 플라잉",
    "강남구 미래산업취창업아카데미",
    "경기도안산교육지원청",
    "전북대학교",
    "충북대학교",
    "전남대학교",
    "제주대학교",
    "인천대학교",
    "한국기술교육대학교",
    "한국항공대학교",
    "숭실대학교",
    "홍익대학교",
    "건국대학교",
    "용인대학교",
    "남서울대학교",
    "신한대학교",
    "인제대학교",
    "계명대학교",
    "대구한의대학교",
    "경기과학고등학교",
    "서울공업고등학교",
    "서울로봇고등학교",
    "전북인공지능고등학교",
    "수도전기공업고등학교",
    "구미전자공업고등학교",
    "수원하이텍고등학교",
    "용성고등학교",
    "협성고등학교",
  ],
}

/* ───────────────────────── 회사소개 ───────────────────────── */

export const about = {
  draft: true, // [확정 필요] 미션·비전 문구
  headline: "누구나 AI와 함께 일하는 조직을 만듭니다",
  description: "코딩·AI 교육으로 시작해, 지금은 교육으로 조직의 AI 전환(AX)을 함께하는 회사입니다.",
  /** 비전(도착점)을 먼저, 미션(가는 방법)을 그 아래에 둡니다. 둘 다 AX 기준으로 맞춥니다. */
  vision: {
    label: "비전",
    title: "모든 구성원이 AI와 함께 일하는 조직",
    slogan: "AI for Everyone, for Everything",
    body: "AI가 소수 전문가의 도구에 머물지 않고, 모든 구성원이 매일 함께 일하는 동료가 되는 조직을 그립니다.",
  },
  mission: {
    label: "미션",
    title: "교육으로 시작해,\n일하는 방식이 바뀔 때까지 함께합니다",
    body: "구성원이 직접 배우고 만들어 본 과제 중 효과가 확인된 것을 구축하고, 조직 안에 자리 잡을 때까지 곁에서 돕습니다.",
  },
  /** 미션을 이루는 세 단계 (홈의 '교육에서 시작하는 AX'와 같은 흐름) */
  missionStepsLabel: "이렇게 이룹니다",
  story: [
    { period: "2017~", title: "코딩·AI 교육으로 시작", body: "학교와 대학, 기업을 대상으로 코딩과 AI 교육을 운영했습니다." },
    {
      period: "2021~",
      title: "교육 플랫폼 코딩엑스 codingx.ai",
      body: "AI·코딩 교육 플랫폼을 출시하고 온라인 교육을 확장했습니다.",
      href: "https://codingx.ai",
      linkLabel: "codingx.ai",
    },
    { period: "2025~", title: "AX로 확장", body: "직무 맞춤 에이전트 교육을 바탕으로 조직의 AI 전환을 지원합니다." },
  ],
}

/** [확정 필요] 운영 사이트 연혁에서 일부 발췌. 전체 이관 여부 결정 필요 */
export const history = [
  {
    year: "2025",
    items: ["AICE·생성형 AI 교육 확대 (대학·공공기관·기업)", "직무 맞춤 AI 에이전트 교육 과정 개발"],
  },
  { year: "2024", items: ["AIAI 2024 Workshop 개최"] },
  {
    year: "2023",
    items: ["AIAI 2023 Workshop·Summer School·Healthcare Symposium 개최", "에듀테크 코리아 페어 2023 참가"],
  },
  {
    year: "2022",
    items: ["K-디지털 크레딧 훈련기관 인증", "벤처기업 재인증", "AIAI 2022 Deep Learning Summer School 개최"],
  },
  {
    year: "2021",
    items: ["AI 교육 플랫폼 코딩엑스(codingx.ai) 출시", "사명 변경: 코딩로봇연구소 → 더에이아이랩"],
  },
  { year: "2017", items: ["코딩로봇연구소 법인 설립"] },
]

/* ───────────────────────── 상담 ───────────────────────── */

export const contactSteps = [
  { title: "접수", body: "상담 요청서를 남겨 주세요." },
  { title: "담당자 연락", body: "1영업일 안에 연락드립니다." },
  { title: "상담", body: "업무와 목표를 함께 정리합니다." },
  { title: "맞춤 제안", body: "교육·AX 범위와 일정을 제안합니다." },
]

/* ───────────── 언론 보도 ───────────── */

export const press = {
  eyebrow: "언론 보도",
  title: "언론에 소개된 더에이아이랩",
  description: "교육 현장과 AX 프로젝트 소식을 전합니다.",
  aboutTitle: "언론에 소개된 더에이아이랩",
  empty: "등록된 기사가 아직 없습니다.",
}

/* ───────────── 채용 ───────────── */

export const careers = {
  eyebrow: "채용",
  title: "교육으로 일하는 방식을 바꿀\n동료를 찾습니다",
  description: "조직의 AI 전환을 현장에서 함께 만들어 갈 엔지니어와 강사를 찾고 있습니다.",
  aboutTitle: "함께할 동료를 찾습니다",
  aboutDescription: "현장에서 AX를 함께 만들어 갈 엔지니어와 강사를 모집합니다.",
  /** 지원 메일 [확정 필요] 채용 전용 주소가 있으면 바꿉니다. */
  email: company.email,
  draft: true, // [확정 필요] 복지·전형 절차
  benefits: [
    "업무용 노트북 지원",
    "2시간 단위로 자유롭게 쓰는 휴가",
    "유연 출퇴근",
    "업무 관련 도서·콘텐츠 구입 지원",
    "성과에 따른 인센티브",
  ],
  process: ["서류 전형", "실무 면접", "임원 면접", "최종 합격"],
  documents: "이력서와 경력기술서(자유 양식)를 보내 주세요. 강사 지원은 강의 이력을 함께 적어 주세요.",
  empty: "지금은 모집 중인 공고가 없습니다. 함께하고 싶으시면 언제든 메일로 이력서를 보내 주세요.",
}

/** 레퍼런스 상세 페이지에서 유형에 따라 달라지는 문구. 'AX 구축'은 교육 없이 바로 구축한 사례입니다. */
export const caseDetail = {
  photosTitle: { default: "현장 사진", ax_build: "구축 화면" },
  /** 사진 크게 보기 등에 붙는 설명: "{고객명} 교육 현장" / "{고객명} 구축 화면" */
  photosLabel: { default: "교육 현장", ax_build: "구축 화면" },
  consult: {
    default: { label: "비슷한 교육 상담하기", href: "/contact?type=education" },
    ax_build: { label: "유사 AX 상담하기", href: "/contact?type=ax" },
  },
}

/** 부트캠프 기업·기관 참여 신청 (인턴 수용 + 문제해결형 과제 제시를 한 양식으로) */
export const bootcampPartner = {
  draft: true, // [확정 필요] 문제해결형 운영계획 공고 후 질문 보완
  hero: {
    eyebrow: "부트캠프 기업·기관 참여",
    title: "대학 AI 부트캠프 수료생과\n함께할 기업·기관을 찾습니다",
    description:
      "수료생 인턴을 받거나, 기업·기관의 실제 문제를 대학생 프로젝트 과제로 제시해 주세요. 한 번 신청하시면 맞는 대학과 과정에 연결해 드립니다.",
  },
  ways: [
    { value: "intern", title: "인턴 수용", body: "부트캠프 수료생을 인턴으로 받습니다." },
    { value: "problem", title: "문제 제시", body: "실제 문제를 대학생 단기 프로젝트 과제로 냅니다. (문제해결형)" },
    { value: "mentor", title: "멘토·심사", body: "캡스톤·경진대회에 멘토나 심사위원으로 참여합니다." },
    { value: "hiring", title: "채용 연계", body: "우수 수료생 채용을 검토합니다." },
  ],
  orgTypes: [
    { value: "large", label: "대기업" },
    { value: "mid", label: "중견기업" },
    { value: "small", label: "중소·스타트업" },
    { value: "public", label: "공공기관" },
    { value: "research", label: "연구기관" },
    { value: "other", label: "기타" },
  ],
  employees: ["10명 미만", "10~49명", "50~299명", "300~999명", "1,000명 이상"],
  regions: [
    "서울", "경기", "인천", "강원", "대전", "세종", "충북", "충남", "광주", "전북", "전남",
    "대구", "경북", "부산", "울산", "경남", "제주", "전국(원격 가능)",
  ],
  interestFields: [
    "바이오", "로봇", "미래차", "항공우주", "반도체", "제조", "에너지",
    "금융", "유통·커머스", "문화·콘텐츠", "공공·행정", "IT·소프트웨어",
  ],
  intern: {
    roles: [
      { value: "ai_data", label: "AI 데이터 분석·모델링" },
      { value: "ai_service", label: "AI 서비스·에이전트 개발" },
      { value: "marketing", label: "마케팅·콘텐츠" },
      { value: "research", label: "조사·데이터 분석" },
      { value: "planning_hr", label: "경영기획·HR" },
      { value: "other", label: "기타" },
    ],
    timings: ["하계 방학", "동계 방학", "학기 중", "협의"],
    workModes: ["출근", "원격", "혼합"],
    paid: ["유급", "무급", "협의"],
    hiring: ["가능", "검토 중", "어려움"],
  },
  problem: {
    max: 3,
    outputs: ["분석 리포트", "AI 프로토타입", "콘텐츠·캠페인", "업무 자동화", "기타"],
    data: ["제공 가능", "일부 가능", "제공 어려움"],
    support: ["멘토 참여", "현장 방문", "중간 피드백", "시상·인센티브"],
    confidential: ["공개 가능", "비밀유지 필요", "협의"],
  },
  consent:
    "부트캠프 참여 연결을 위한 개인정보 수집·이용에 동의합니다. 수집 항목: 담당자명, 부서, 연락처, 이메일 / 보유 기간: 신청일로부터 2년.",
  discloseLabel: "대학 제안서에 참여 기업·기관으로 이름을 소개해도 됩니다. (선택)",
  success: {
    title: "참여 신청이 접수되었습니다",
    body: "담당자가 확인 후 연락드리겠습니다. 문제 내용을 더 구체화할 때도 함께 도와드립니다.",
  },
}

/* ───────────────────────── 대학 AI 부트캠프 ───────────────────────── */

export interface BootcampCourse {
  title: string
  hours: number
}

export interface BootcampLevel {
  level: "초급" | "중급" | "고급"
  hours: number
  courses: BootcampCourse[]
  /** 운영 형태. 예: 온라인 VOD 15h + 오프라인 실강 30h */
  format: string
  /** 자격·평가 */
  cert: string
  certNote?: string
  topics: string[]
  tools: string[]
}

export interface BootcampTrack {
  key: string
  name: string
  subtitle: string
  levels: BootcampLevel[]
}

export interface BootcampProgram {
  slug: string
  business: string
  name: string
  target: string
  summary: string
  hours: string
  /** ready: 제안서 페이지 있음 / soon: 준비 중 */
  status: "ready" | "soon"
  soonNote?: string
}

export const bootcamp = {
  draft: true, // [확정 필요] 2027 사업 공고에 맞춰 유형·시간·자격 문구 최종 확인
  hero: {
    eyebrow: "대학 AI 부트캠프",
    title: "대학 맞춤형 AI 부트캠프,\n설계부터 자격 취득·운영까지",
    description:
      "첨단산업·청년도약 AI 부트캠프를 대학의 학사 일정과 학생 수준에 맞춰 설계하고, 자격 취득과 프로젝트까지 함께 운영합니다.",
  },
  nav: [
    // href는 camp 서브도메인이 켜지면 그 주소로 바뀝니다(src/lib/subsites.ts). match: 이 경로로 시작하는 페이지에서 메뉴를 선택된 상태로 보여 줍니다.
    { href: subsiteHref("/bootcamp"), match: "/bootcamp", label: "부트캠프 홈", mobileLabel: "홈" },
    { href: subsiteHref("/bootcamp/schools"), match: "/bootcamp/schools", label: "학교별 제안" },
    { href: subsiteHref("/bootcamp/universities"), match: "/bootcamp/universities", label: "참여대학" },
    { href: subsiteHref("/bootcamp/companies"), match: "/bootcamp/companies", label: "참여기업" },
  ],
  consult: { label: "부트캠프 제안 상담", shortLabel: "제안 상담", href: subsiteHref("/bootcamp/consult") },
  programsTitle: "두 가지 부트캠프 사업",
  programsDescription: "대상에 따라 첨단산업과 청년도약으로 나뉘고, 사업마다 첨단인재형과 실전인재형이 있습니다. 유형을 누르면 공통 제안서를 볼 수 있습니다.",
  schools: {
    eyebrow: "학교별 제안",
    title: "학교별 맞춤 제안",
    description: "학교를 고르면 그 학교에 맞춘 사업과 유형별 구성안을 볼 수 있습니다.",
  },
  soonLabel: "제안서 준비 중",
  compareTitle: "두 사업은 무엇이 다른가요?",
  compareNote: "대상과 목적이 다른 두 사업이며, 그에 맞춰 교육과정과 운영 방식을 구성합니다.",
  /** 두 사업 공통 참여기업 요건 (허브 비교표 아래) */
  companyCommon: {
    title: "참여기업 공통 요건",
    description: "두 사업 공통 요건이며, 유형별 직무 범위는 각 제안서에 있습니다.",
    items: [
      "직무분석, 교육과정 개발·운영, 인증 등 운영 전반에 참여할 수 있는 기업",
      "기업의 인력 채용 계획을 대학 및 협업기관 등에 공유할 수 있는 기업",
    ],
    cta: "기업·기관 참여 안내",
  },
  /** 제안서 상단 유형 탭 */
  typeTabsLabel: "유형",
  soonShort: "준비 중",
  typeConsult: "이 유형으로 상담",
  whyTitle: "대학이 더에이아이랩을 선택하는 이유",
  why: [
    {
      title: "대학 맞춤형 설계",
      body: "학사 일정, 학점 체계, 수강생 수준에 맞춰 AI 기초부터 ML·생성형 AI까지 과정을 설계합니다.",
    },
    {
      title: "실습 중심 운영 (강의 3 : 실습 7)",
      body: "노코드 툴(AIDU), Python, 생성형 AI 도구를 직접 다루는 프로젝트형 학습입니다.",
    },
    {
      title: "AICE 자격 취득 연계",
      body: "AICE Basic·Associate·Generative 자격검정과 연계해 교육 성과를 객관적으로 인증합니다.",
    },
    {
      title: "온·오프라인 병행",
      body: "사전 녹화 VOD와 오프라인 실강을 함께 운영해 접근성과 몰입도를 모두 확보합니다.",
    },
    {
      title: "석·박사급 실무 전문가 강사진",
      body: "AICE·머신러닝·데이터 분석·AI 에이전트 개발 분야 석·박사급 강사가 과정별로 맡습니다.",
    },
    {
      title: "수준별 실습 운영",
      body: "사전 설문으로 수준을 나누고, 같은 실습 안에서 입문·활용·심화 과제를 함께 제공합니다.",
    },
  ],
  lms: {
    eyebrow: "운영 관리",
    title: "대학별 전용 연수원(LMS) 제공 · 관리자 계정 지급",
    description: "사업단·대학 담당자가 학습 현황을 실시간으로 직접 확인하고, 사업 성과 보고에 바로 활용할 수 있습니다.",
    items: [
      { title: "대시보드", body: "과정별 운영 현황을 한눈에 확인" },
      { title: "학습 이력 관리", body: "수강생별 학습 기록 자동 축적" },
      { title: "진도율 관리", body: "이수 기준 대비 진도 실시간 추적" },
      { title: "성적 산출", body: "평가 결과 자동 산출과 리포트" },
      { title: "회원 관리", body: "수강생 등록·변경을 손쉽게" },
    ],
  },
  universities: {
    title: "첨단산업·청년도약 AI 부트캠프를 함께한 대학",
    // 가나다 순
    names: [
      "가천대학교",
      "국립군산대학교",
      "국립창원대학교",
      "아주대학교",
      "영남대학교",
      "조선이공대학교",
      "한양대학교",
      "한양대학교 ERICA",
    ],
    /** 참여대학 페이지에 보이는 로고 (public/images/universities). campus는 로고 옆에 붙는 캠퍼스 표기 */
    logos: {
      가천대학교: { src: "/images/universities/gachon.png" },
      국립군산대학교: { src: "/images/universities/kunsan.png" },
      국립창원대학교: { src: "/images/universities/changwon.svg" },
      // 부산대학교는 학교별 제안 카드에만 씁니다(운영 대학 목록 names에는 없음).
      부산대학교: { src: "/images/universities/pusan.png" },
      아주대학교: { src: "/images/universities/ajou.png" },
      영남대학교: { src: "/images/universities/yeungnam.png" },
      조선이공대학교: { src: "/images/universities/cst.png" },
      한양대학교: { src: "/images/universities/hanyang.png", campus: "서울캠퍼스" },
      "한양대학교 ERICA": { src: "/images/universities/hanyang.png", campus: "ERICA캠퍼스" },
    } as Record<string, { src: string; campus?: string }>,
  },
  partnerBand: {
    title: "수료생 인턴과 기업 과제를 함께할 기업·기관을 모으고 있습니다",
    body: "인턴 수용, 문제해결형 과제 제시, 캡스톤 멘토·심사로 참여하실 수 있습니다.",
    cta: "기업·기관 참여 신청",
    href: subsiteHref("/bootcamp/companies/apply"),
  },
  ctaTitle: "우리 대학에 맞는 부트캠프 구성을 제안받아 보세요",
  ctaBody: "사업 유형, 예산, 학사 일정, 학생 수준을 알려 주시면 과목 단위로 조합한 제안서와 상세 견적을 드립니다.",
}

/** 첨단산업 부트캠프 · 첨단인재형 제안서 */
export const bootcampAdvanced = {
  draft: true, // [확정 필요] 고급 과정 120h 기준 세부 모듈, 일차별 시간표
  eyebrow: "첨단산업 부트캠프 · 첨단인재형",
  title: "분석형 AI와 생성형 AI,\n두 트랙을 초급부터 캡스톤까지",
  description:
    "수강생의 전공과 진로에 따라 트랙을 고르고 초급 → 중급 → 고급으로 단계적으로 심화합니다. 초·중급은 AICE 자격으로, 고급은 프로젝트와 캡스톤 결과물로 역량을 확인합니다.",
  facts: [
    { label: "구성", value: "2트랙 × 3단계" },
    { label: "교육 시간", value: "트랙별 210시간" },
    { label: "운영 방식", value: "강의 3 : 실습 7" },
    { label: "자격 연계", value: "AICE 4종" },
  ],
  structureTitle: "과정 구성 한눈에 보기",
  structureDescription: "초급·중급은 자격과 연계하고, 고급은 실전 과목과 캡스톤디자인으로 구성합니다. 과목 단위로 골라 운영할 수 있습니다.",
  detailTitle: "트랙별 세부 구성",
  detailDescription: "단계마다 앞 단계의 결과물과 역량이 다음 단계의 출발점이 되도록 연결했습니다.",
  capstoneNote: "캡스톤디자인(60h)은 두 트랙 공통 일정으로 개최합니다.",
  tracks: [
    {
      key: "analytic",
      name: "분석형 AI",
      subtitle: "데이터 기반 AI 모델링·분석 실무 AI 개발자 과정",
      levels: [
        {
          level: "초급",
          hours: 45,
          courses: [{ title: "기초 기계학습", hours: 45 }],
          format: "온라인 VOD 15h + 오프라인 실강 30h",
          cert: "AICE Basic",
          certNote: "국가공인",
          topics: [
            "인공지능 기초와 AI 구현 프로세스",
            "AIDU 노코드 데이터 분석·전처리",
            "분류·회귀·딥러닝 모델링과 평가",
            "조별 데이터 분석 AI 프로젝트",
          ],
          tools: ["AIDU"],
        },
        {
          level: "중급",
          hours: 45,
          courses: [{ title: "실전 기계학습", hours: 45 }],
          format: "온라인 VOD 15h + 오프라인 실강 30h",
          cert: "AICE Associate",
          certNote: "국가공인",
          topics: [
            "Python 기초",
            "NumPy·Pandas 데이터 분석과 시각화(EDA)",
            "결측치·이상치 처리 등 데이터 전처리",
            "머신러닝(랜덤포레스트·XGBoost 등)과 딥러닝 모델링",
          ],
          tools: ["Python", "Jupyter·Colab", "scikit-learn", "TensorFlow/Keras"],
        },
        {
          level: "고급",
          hours: 120,
          courses: [
            { title: "실전 AI개발", hours: 30 },
            { title: "실전 LLM개발", hours: 30 },
            { title: "AI개발 캡스톤디자인", hours: 60 },
          ],
          format: "오프라인 실강",
          cert: "프로젝트·캡스톤 평가",
          topics: [
            "머신러닝 심화와 비지도학습",
            "이미지(CNN)·시계열·자연어 처리",
            "LLM을 활용한 AI 개발",
            "개인 프로젝트와 캡스톤 결과 발표",
          ],
          tools: ["Python", "TensorFlow/Keras", "LLM API"],
        },
      ],
    },
    {
      key: "generative",
      name: "생성형 AI",
      subtitle: "생성형 AI 기반 서비스 기획·구현 실무 전문가 과정",
      levels: [
        {
          level: "초급",
          hours: 45,
          courses: [{ title: "기초 생성형 AI 활용", hours: 45 }],
          format: "온라인 VOD 15h + 오프라인 실강 30h",
          cert: "AICE Generative 2급",
          topics: [
            "생성형 AI·LLM 원리와 한계, AI 윤리·저작권",
            "프롬프트 엔지니어링",
            "문서·조사·데이터·콘텐츠 업무 활용",
            "멀티모달 활용과 반복 업무 자동화",
          ],
          tools: ["ChatGPT", "Gemini", "Claude", "Perplexity"],
        },
        {
          level: "중급",
          hours: 45,
          courses: [{ title: "실전 생성형 AI 활용(바이브코딩)", hours: 45 }],
          format: "온라인 VOD 15h + 오프라인 실강 30h",
          cert: "AICE Generative 1급",
          topics: [
            "바이브코딩으로 웹 서비스 기획·개발·배포",
            "LLM API를 연동한 AI 기능 웹 도구",
            "챗봇 개발과 MCP 기반 기능 테스트",
            "DB 연동, 로그인·보안",
          ],
          tools: ["코딩 에이전트", "GitHub", "Vercel", "Supabase"],
        },
        {
          level: "고급",
          hours: 120,
          courses: [
            { title: "AI 서비스 자동화 에이전트 개발", hours: 30 },
            { title: "바이브코딩 활용 서비스 구현", hours: 30 },
            { title: "생성형 AI 캡스톤디자인", hours: 60 },
          ],
          format: "오프라인 실강",
          cert: "프로젝트·캡스톤 평가",
          topics: [
            "LLM API·LangChain 기반 AI 에이전트와 Tool Calling",
            "RAG·Vector Store 검색 에이전트",
            "가드레일을 적용한 안전한 에이전트",
            "에이전트 서비스 배포와 캡스톤 발표",
          ],
          tools: ["Python", "LangChain", "Streamlit", "MCP"],
        },
      ],
    },
  ] satisfies BootcampTrack[],
  evaluation: {
    title: "이수평가",
    description: "출결은 사업단 기준을 따르고, 과정별 평가 총점 60점 이상이면 이수 처리합니다.",
    columns: ["평가 항목", "초급·중급", "고급"],
    rows: [
      ["실습 과제", "30%", "40%"],
      ["프로젝트", "30%", "60%"],
      ["주관식 시험", "40%", "-"],
    ],
    note: "자격시험은 해당 과정 수강생 전원이 응시하고 결과를 따로 관리합니다.",
  },
  practice: {
    title: "수준별 실습 운영",
    description: "같은 실습 안에서 과제 난이도를 달리해, 수강생 전원이 결과물을 완성하도록 합니다.",
    levels: [
      { name: "입문", target: "해당 분야 경험이 적은 수강생", body: "예제·템플릿을 자기 주제로 바꿔 완성하는 기본 과제, 보조강사 우선 지원" },
      { name: "활용", target: "관련 수업·도구 경험이 있는 수강생", body: "기본 과제에 분석 관점과 기능을 더하는 과제" },
      { name: "심화", target: "코딩·개발 경험자", body: "다단계 분석·모델 개선, 서비스 기능 확장 과제" },
    ],
    support: "주강사가 강의·시연하는 동안 보조강사가 개별 실습과 오류 해결을 맡습니다.",
  },
  goals: {
    title: "운영 목표",
    items: [
      { label: "교육 만족도", value: "4.5점 이상", note: "5점 만점" },
      { label: "수료율", value: "80% 이상" },
      { label: "자격시험 응시율", value: "90% 이상", note: "초·중급" },
    ],
  },
}

/** 첨단산업 부트캠프 · 실전인재형 제안 (비전공 재학생 대상 AI 융합 실전 직무교육과정) */
export const bootcampPractical = {
  draft: true, // [확정 필요] 2027 공고 확정 후 시간·자격·과제 문구 최종 확인
  eyebrow: "첨단산업 부트캠프 · 실전인재형",
  title: "전공 직무에 AI를 더해,\n바로 일할 수 있는 실전 인재로",
  description:
    "인문·사회·예술·서비스 계열 등 비전공자가 자기 전공 직무에 AI를 결합해 직무 포트폴리오를 만들고, 기업 과제를 융합팀으로 해결합니다.",
  facts: [
    { label: "대상", value: "비전공자" },
    { label: "교육 시간", value: "총 225시간" },
    { label: "직무 트랙", value: "3개 중 2개 개설" },
    { label: "결과물", value: "포트폴리오 + 기업 과제" },
  ],
  principlesTitle: "설계 원칙",
  principles: [
    { title: "직무 단위 설계", body: "마케팅&콘텐츠, 사회조사·데이터분석, 경영기획·HR 업무혁신 3개 직무 트랙 중 대학이 2개를 골라 개설합니다." },
    { title: "비전공자 친화", body: "초급은 노코드 중심으로 시작하고, 코드 기반 분석은 사회조사 트랙의 중급에만 둡니다." },
    { title: "자격 연계", body: "초급에서 AICE Basic과 AICE Generative 2급에 응시하고, 사회조사 트랙은 AICE Associate(국가공인)에 선택 응시합니다." },
    { title: "융합팀 캡스톤", body: "고급은 트랙이 섞인 3~5명 팀이 기업 과제를 풀고 경진대회로 마무리합니다." },
  ],
  structureTitle: "전체 구성",
  structureDescription: "초급 45h + 중급 60h + 고급 120h = 225시간. 단계마다 운영 시기와 결과물이 다릅니다.",
  stages: [
    {
      level: "초급",
      name: "AI 융합 공통 기초",
      hours: 45,
      target: "전체",
      schedule: "정규학기 중 · VOD 22h + 오프라인 23h",
      outputs: ["AICE Basic", "AICE Generative 2급", "AI 활용 기초"],
    },
    {
      level: "중급",
      name: "직무 적용 심화",
      hours: 60,
      target: "트랙별",
      schedule: "계절학기 또는 4주 집중(몰입형)",
      outputs: ["직무 포트폴리오 1건", "AICE Associate 응시(선택)"],
    },
    {
      level: "고급",
      name: "AI 융합 실전 프로젝트 캡스톤",
      hours: 120,
      target: "중급 이수자",
      schedule: "방학 집중 + 캡스톤 연계",
      outputs: ["기업 과제 결과물", "경진대회 발표"],
    },
  ],
  basic: {
    title: "초급 · AI 융합 공통 기초 (45h)",
    description: "전공과 관계없이 생성형·분석형 AI를 이해하고, 노코드로 데이터를 분석하며, 책임 있게 활용하는 기본 역량을 갖춥니다.",
    rows: [
      { area: "생성형 AI 기초", body: "생성형 AI 원리와 활용", hours: 10, mode: "온라인 VOD", note: "" },
      { area: "분석형 AI 기초", body: "데이터와 머신러닝 기초", hours: 10, mode: "온라인 VOD", note: "" },
      { area: "AI와 윤리·법·저작권", body: "AI 윤리, 관련 법, 저작권 쟁점", hours: 2, mode: "온라인 VOD", note: "" },
      { area: "노코드 데이터 분석 + 자격검정", body: "노코드 툴(AIDU) 분석 실습, 자격 대비와 응시", hours: 18, mode: "오프라인", note: "AICE Basic · 국가공인" },
      { area: "생성형 AI 자격검정", body: "보고서·데이터 분석·AI 에이전트 입문 실습, 자격 대비와 응시", hours: 5, mode: "오프라인", note: "AICE Generative 2급" },
    ],
  },
  tracksTitle: "중급 · 직무 적용 심화 (60h, 트랙 선택)",
  tracksDescription: "전공 지식에 AI를 결합해 직무 과제를 직접 수행하고, 트랙별로 직무 포트폴리오 1건을 완성합니다.",
  tracks: [
    {
      key: "marketing",
      name: "마케팅&콘텐츠",
      rows: [
        { area: "생성형 AI 콘텐츠 기획·제작", body: "카피, 이미지, 숏폼 영상 제작", hours: 18, mode: "오프라인 실습" },
        { area: "데이터 기반 마케팅 분석", body: "고객·캠페인 데이터 노코드 분석, 시장 구조 분석", hours: 18, mode: "오프라인 실습" },
        { area: "퍼포먼스·SNS 운영 AI 활용", body: "광고 소재 A/B 테스트, 콘텐츠 캘린더 자동화", hours: 12, mode: "오프라인 실습" },
        { area: "바이브코딩 AI 에이전트 입문", body: "반복 업무 자동화", hours: 6, mode: "오프라인 실습" },
        { area: "현직자 특강·포트폴리오 리뷰", body: "현업 사례 공유, 결과물 피드백", hours: 6, mode: "특강·멘토링" },
      ],
      output: "가상 브랜드 캠페인 기획서 + AI로 제작한 콘텐츠 포트폴리오",
    },
    {
      key: "research",
      name: "사회조사·데이터분석",
      rows: [
        { area: "조사 설계와 AI", body: "설문 설계, 표본, 자유응답 LLM 분석", hours: 12, mode: "오프라인 실습" },
        { area: "코드 기반 데이터 분석", body: "Python 기초, 데이터 정리·시각화", hours: 24, mode: "오프라인 실습", note: "AICE Associate 응시 선택" },
        { area: "텍스트·여론 분석", body: "뉴스·SNS 텍스트마이닝, 감성 분석, LLM 요약", hours: 6, mode: "오프라인 실습" },
        { area: "인사이트 리포트·데이터 스토리텔링", body: "AI 시각화, 대시보드 제작", hours: 12, mode: "오프라인 실습" },
        { area: "현직자 특강·포트폴리오 리뷰", body: "현업 사례 공유, 결과물 피드백", hours: 6, mode: "특강·멘토링" },
      ],
      output: "사회·시장 조사 인사이트 리포트 (데이터 수집 → 분석 → 제언)",
    },
    {
      key: "planning",
      name: "경영기획·HR 업무혁신",
      rows: [
        { area: "AI 기반 인력·채용 데이터 분석", body: "노코드 인력·채용 분석, 채용 AI의 편향·공정성 쟁점", hours: 12, mode: "오프라인 실습" },
        { area: "경영기획 AI 활용", body: "KPI·재무 데이터 분석, 사업계획서·보고서 작성 자동화", hours: 18, mode: "오프라인 실습" },
        { area: "바이브코딩 AI 에이전트 구축", body: "사내 지식 챗봇, 업무 자동화 프로토타입 제작", hours: 12, mode: "오프라인 실습" },
        { area: "직무 시나리오 실습", body: "직무 상황별 과제 수행", hours: 12, mode: "실습·멘토링" },
        { area: "현직자 특강·포트폴리오 리뷰", body: "현업 사례 공유, 결과물 피드백", hours: 6, mode: "특강·멘토링" },
      ],
      output: "업무 자동화 프로토타입 + 경영기획·HR 개선안",
    },
  ],
  trackExpansion: "추가 직무 트랙 후보: 금융·재무 분석, 서비스·CS 운영 자동화",
  capstone: {
    title: "고급 · AI 융합 실전 프로젝트 캡스톤 (120h)",
    description: "참여 기업이 제시한 실제 과제를 융합팀으로 해결하고, 경진대회 형식으로 성과를 검증합니다.",
    team: "트랙이 섞인 3~5명 팀 (예: 마케팅 1~2명 + 분석 1~2명 + 기획 1명). 실무의 협업 구조를 재현하고 직무 간 이해를 높입니다.",
    steps: [
      { name: "킥오프", body: "기업 과제 발표, 팀 빌딩, 과제 선택, 멘토 배정", hours: 12 },
      { name: "문제 정의·설계", body: "현황 분석, 데이터 확보, 해결안 설계, 중간 멘토링", hours: 24 },
      { name: "구현", body: "AI 솔루션·콘텐츠·분석 모델 프로토타입 제작", hours: 48 },
      { name: "검증·고도화", body: "기업 피드백, 현장 검증, 개선", hours: 20 },
      { name: "경진대회", body: "최종 발표, 기업 심사, 시상, 성과 공유회", hours: 16 },
    ],
    topicsTitle: "과제 예시 (참여 기업과 협의)",
    topics: [
      { track: "마케팅&콘텐츠", body: "지역 기업·소상공인 대상 AI 콘텐츠 마케팅 캠페인 설계와 성과 측정" },
      { track: "사회조사", body: "고객 설문·리뷰·여론 데이터 분석으로 서비스 개선안 도출" },
      { track: "경영기획·HR", body: "신입 온보딩·사내 문의 대응 AI 챗봇 구축, 이직 요인 분석" },
      { track: "융합 과제", body: "금융·유통·문화 분야 산업 연계 AX 프로젝트" },
    ],
    evaluationTitle: "평가 (기업 멘토·교수·외부 심사위원 공동 심사)",
    evaluation: [
      { item: "문제 정의", weight: 20 },
      { item: "데이터·AI 활용의 적절성", weight: 25 },
      { item: "결과물 완성도", weight: 25 },
      { item: "실무 적용성", weight: 20 },
      { item: "협업·발표", weight: 10 },
    ],
    incentive: "우수팀 시상, 참여 기업 인턴·채용 연계",
  },
  partnerNote: {
    title: "캡스톤 과제를 함께 낼 기업·기관을 미리 모읍니다",
    body: "참여 기업 풀이 넓을수록 학생들의 과제 선택과 인턴 기회가 늘어납니다. 기업 과제 발굴과 매칭까지 더에이아이랩이 함께합니다.",
  },
}

type BootcampPracticalBase = typeof bootcampPractical
type BootcampPracticalBaseTrack = BootcampPracticalBase["tracks"][number]

/** 초급·중급 공통 커리큘럼 표의 한 행 (영역 / 내용 / 시간 / 방식 / 자격) */
export interface BootcampCurriculumRow {
  area: string
  body: string
  hours: number
  mode?: string
  /** 자격 */
  note?: string
  /** 과목이 나뉘는 트랙에서 그 과목의 첫 행에만 씁니다. */
  group?: string
}

export interface BootcampPracticalTrack extends Omit<BootcampPracticalBaseTrack, "rows"> {
  /** 수강 대상 (선수 과목이 있는 트랙만) */
  audience?: string
  rows: BootcampCurriculumRow[]
}

export type BootcampPracticalPlan = Omit<BootcampPracticalBase, "tracks"> & { tracks: BootcampPracticalTrack[] }

/**
 * 학교별 제안 페이지(/bootcamp/{key}). 학교를 더하면 src/lib/subsites.ts의 routes에도 key를 넣습니다.
 * logo는 bootcamp.universities.logos의 이름입니다.
 */
export const bootcampSchools = [
  { key: "ajou", name: "아주대학교", logo: "아주대학교" },
  { key: "hanyang-erica", name: "한양대학교 ERICA", logo: "한양대학교 ERICA" },
  { key: "pusan", name: "부산대학교", logo: "부산대학교" },
] as const

export type BootcampSchoolKey = (typeof bootcampSchools)[number]["key"]

/**
 * 실전인재형 학과별 구성안. 기본안과 같은 틀(설계 원칙 → 구성 → 초급 → 중급 → 고급)에 내용만 바꿉니다.
 * 학교 페이지(/bootcamp/{school})에 사업별로 붙습니다. 학교의 첫 구성안이 그 학교의 첫 화면입니다.
 * 비용 산정 기준(견적)은 넣지 않습니다.
 */
export const bootcampPracticalVariants: {
  biz: "hightech" | "youth"
  key: string
  label: string
  school: BootcampSchoolKey
  /** 학교 안의 학과·계열 이름 */
  dept: string
  /** 이 구성안에서만 바꾸는 유형 문구 (교육 대상, 참여기업 직무) */
  typeOverrides?: { target?: string; industry?: string }
  plan: BootcampPracticalPlan
}[] = [
  {
    biz: "hightech",
    key: "ajou-v4",
    label: "아주대 경영인문사회 v4",
    school: "ajou",
    dept: "경영·인문·사회 계열",
    typeOverrides: {
      target: "경영학과·금융공학과·경영인텔리전스학과·인문대 등 경영·인문·사회 계열 재학생",
      industry: "마케팅·서비스기획, HR·운영관리, 데이터 분석, 금융·여신심사, 콘텐츠 기획 등에서 AI를 활용하는 기업의 직무",
    },
    plan: {
      ...bootcampPractical,
      draft: true, // [확정 필요] 아주대 제안서 v4.7(2027-01-01) 기준. 학점·운영 시기는 학교 협의 중, 트랙 E(인문콘텐츠)는 인문대 확인 전
      description:
        "경영·인문·사회 계열 학생이 전공 직무에 AI를 결합해 직무 포트폴리오를 만들고, 기업 과제를 융합팀으로 해결합니다. 5개 직무 트랙 가운데 하나를 골라 이수합니다.",
      facts: [
        { label: "대상", value: "경영·인문·사회 계열 재학생" },
        { label: "교육 시간", value: "총 225시간" },
        { label: "직무 트랙", value: "5개 중 1개 선택" },
        { label: "결과물", value: "포트폴리오 + 기업 과제" },
      ],
      principles: [
        { title: "직무 단위 설계", body: "마케팅·경영전략·서비스기획, HR·운영관리·업무혁신, 시장조사·데이터분석, 비즈니스 금융 머신러닝, 인문콘텐츠 5개 직무 트랙을 열고, 학생은 하나를 골라 이수합니다." },
        { title: "수준별 설계", body: "초급과 트랙 A·B·E는 노코드 중심, 트랙 C는 Python 입문부터 시작합니다. 트랙 D는 통계·기계학습을 배운 학생을 위한 코드 기반 심화 과정입니다." },
        { title: "자격 연계", body: "초급에서 AICE Basic과 AICE Generative 2급에 응시하고, 중급에서는 AICE Associate(국가공인)를 트랙 C·D는 필수, 트랙 A·B는 선택으로 응시합니다." },
        { title: "융합팀 캡스톤", body: "고급은 트랙이 섞인 3~5명 팀이 기업 과제를 풀고 경진대회로 마무리합니다." },
      ],
      stages: [
        { ...bootcampPractical.stages[0], name: "실전 AX 기초", schedule: "봄코스 · 3학점(안) · VOD 22h + 오프라인 23h" },
        { ...bootcampPractical.stages[1], name: "실전 AX 직무심화", target: "5개 트랙 중 택 1", schedule: "여름학기 · 3학점(안) · 4주 집중(몰입형)", outputs: ["직무 포트폴리오 1건", "AICE Associate 응시 (C·D 필수, A·B 선택)"] },
        { ...bootcampPractical.stages[2], name: "실전 AX 캡스톤", schedule: "여름학기 · 트랙 융합팀 프로젝트" },
      ],
      basic: { ...bootcampPractical.basic, title: "초급 · 실전 AX 기초 (45h, 전체 공통)" },
      tracksTitle: "중급 · 실전 AX 직무심화 (60h, 5개 트랙 중 택 1)",
      tracks: [
        {
          key: "market-customer",
          name: "실전 AX 마케팅, 경영전략 및 서비스기획",
          rows: [
            { area: "AI 기반 시장·고객·경쟁 분석", body: "AI 리서치로 산업·경쟁사 조사, 고객 데이터 노코드 분석, 시장 규모 추정, 출처 검증", hours: 12, mode: "오프라인 실습", note: "AICE Associate 응시 선택" },
            { area: "전략·비즈니스 모델과 AI 서비스 기획", body: "고객 문제 정의, 비즈니스 모델 캔버스, 수익 구조와 KPI 설정, 요구사항 정의서·화면 설계", hours: 12, mode: "오프라인 실습" },
            { area: "바이브코딩 프로토타입 제작·검증", body: "AI 기능을 넣은 최소기능제품(MVP) 제작, 사용자 테스트와 개선", hours: 12, mode: "오프라인 실습" },
            { area: "생성형 AI 콘텐츠와 출시 캠페인", body: "브랜드 메시지, 카피·이미지 중심 홍보물 제작, 출시 캠페인 기획 (숏폼 영상·광고 소재 A/B 테스트는 기초 실습)", hours: 12, mode: "오프라인 실습" },
            { area: "사업계획서 작성·발표", body: "AI 활용 사업계획서와 발표 자료 작성, 모의 투자 발표", hours: 6, mode: "실습·멘토링" },
            { area: "현직자 특강·포트폴리오 리뷰", body: "현업 사례 공유, 결과물 피드백", hours: 6, mode: "특강·멘토링" },
          ],
          output: "AI 서비스 프로토타입 + 사업계획서 (출시 캠페인 기획·홍보 콘텐츠 포함)",
        },
        {
          key: "operation-organization",
          name: "실전 AX HR, 운영관리 및 업무혁신",
          rows: [
            { area: "AI 기반 인력·채용 데이터 분석", body: "노코드 인력·채용 분석, 이직 요인 분석, 채용 AI의 편향·공정성 쟁점", hours: 12, mode: "오프라인 실습" },
            { area: "AI 기반 생산·운영 데이터 분석", body: "노코드 수요예측, 재고·발주 계획, 품질·공정 데이터의 이상 징후 분석", hours: 18, mode: "오프라인 실습", note: "AICE Associate 응시 선택" },
            { area: "바이브코딩 AI 에이전트 구축", body: "사내 규정·업무 매뉴얼 챗봇, 재고 알림·보고 자동화", hours: 12, mode: "오프라인 실습" },
            { area: "직무 시나리오 실습", body: "HR(채용·온보딩)과 운영(수요 급변·납기 지연) 중 하나를 골라 과제 수행", hours: 12, mode: "실습·멘토링" },
            { area: "현직자 특강·포트폴리오 리뷰", body: "현업 사례 공유, 결과물 피드백", hours: 6, mode: "특강·멘토링" },
          ],
          output: "업무 자동화 프로토타입 + HR·운영 개선안",
        },
        {
          key: "data",
          name: "실전 AX 시장조사 및 데이터분석",
          rows: [
            { area: "조사 설계와 AI", body: "설문 설계, 표본, 자유응답 LLM 분석", hours: 12, mode: "오프라인 실습" },
            { area: "코드 기반 데이터 분석", body: "Python 기초, 데이터 정리·시각화", hours: 24, mode: "오프라인 실습", note: "AICE Associate 응시 필수" },
            { area: "텍스트·고객 반응 분석", body: "리뷰·뉴스·SNS 텍스트마이닝, 감성 분석, LLM 요약", hours: 6, mode: "오프라인 실습" },
            { area: "인사이트 리포트·데이터 스토리텔링", body: "AI 시각화, 대시보드 제작", hours: 12, mode: "오프라인 실습" },
            { area: "현직자 특강·포트폴리오 리뷰", body: "현업 사례 공유, 결과물 피드백", hours: 6, mode: "특강·멘토링" },
          ],
          output: "시장·고객 조사 인사이트 리포트 (데이터 수집 → 분석 → 제언)",
        },
        {
          key: "business-finance",
          name: "실전 AX 비즈니스 금융 머신러닝",
          audience: "통계(데이터애널리틱스)와 머신러닝 과목을 이수했거나 동등한 수준의 학생",
          rows: [
            { group: "과목 1. 실전 데이터분석 (30h)", area: "재무제표 읽기와 AI 수치 검증", body: "재무상태표·손익계산서·현금흐름표 핵심 읽기, AI가 뽑은 수치를 전자공시(DART) 원문과 대조", hours: 9, mode: "오프라인 실습" },
            { area: "금융 데이터 구축과 탐색", body: "공시·경제통계·공개 신용 데이터 수집과 결합(Python·SQL), 연체 고객 특성 분석", hours: 9, mode: "오프라인 실습" },
            { area: "기업 신용 분석", body: "동종업계 비교, 상환 능력과 부실 징후 판단, 심사 의견서 작성", hours: 6, mode: "오프라인 실습" },
            { area: "고객 분석과 상담 설계", body: "고객 유형 분류, 상담 스크립트 작성, 설명의무·불완전판매 점검", hours: 6, mode: "오프라인 실습" },
            { group: "과목 2. 실전 기계학습 (30h)", area: "신용위험 예측 모델 고도화", body: "부스팅 모델 튜닝, 불균형 데이터 처리, 기간별 검증, 확률 보정, 손익 기준 승인선 설정", hours: 12, mode: "오프라인 실습", note: "AICE Associate 응시 필수" },
            { area: "설명 가능한 AI와 모델 검증", body: "SHAP으로 거절 사유 설명, 공정성·안정성 점검, 모델 검증 보고서 작성", hours: 6, mode: "오프라인 실습" },
            { area: "심사 보조 AI 에이전트", body: "예측 모델과 LLM을 연결해 공시 검색과 의견서 초안 작성 자동화, 담당자 최종 승인 절차 설계", hours: 6, mode: "오프라인 실습" },
            { area: "현직자 특강·모의 심사위원회", body: "금융권 현업 사례 공유, 심사 의견서 발표와 질의응답", hours: 6, mode: "특강·멘토링" },
          ],
          output: "심사 의견서 + 고객 상담 스크립트 + 신용위험 모델 검증 보고서",
        },
        {
          key: "humanities-content",
          name: "실전 AX 인문콘텐츠 제작·유통·서비스",
          audience: "인문대 전 전공 (다른 전공도 선택 가능)",
          rows: [
            { area: "AX 인문콘텐츠 기획", body: "인문콘텐츠 산업과 AX 활용 사례 분석, 인문 소재 발굴, 시장·사용자 분석, 스토리텔링·시나리오 설계", hours: 12, mode: "오프라인 실습" },
            { area: "AI 멀티모달 콘텐츠 제작·자동화", body: "프롬프트 엔지니어링, 텍스트·전자출판·이미지·인포그래픽·영상·음성 콘텐츠 제작, AI 에이전트·노코드 제작 자동화, RAG 기반 인문 지식 질의응답 서비스 구현", hours: 18, mode: "오프라인 실습" },
            { area: "AI 콘텐츠 유통·서비스", body: "플랫폼·채널별 유통 전략 수립, 콘텐츠 마케팅·브랜딩과 성과 분석, 챗봇·큐레이션 서비스 구현", hours: 12, mode: "오프라인 실습" },
            { area: "실전 AX 프로젝트", body: "팀별 서비스 주제 선정과 기획, 콘텐츠 제작·서비스 통합 구현과 고도화, 결과물 발표·시연과 평가", hours: 12, mode: "오프라인 실습" },
            { area: "현직자 특강·포트폴리오 리뷰", body: "현업 사례 공유, 결과물 피드백", hours: 6, mode: "특강·멘토링" },
          ],
          output: "인문콘텐츠 1종 + 유통 계획서 + 콘텐츠 서비스 프로토타입",
        },
      ],
      trackExpansion: "추가 직무 트랙 후보: 재무·회계 업무 자동화, 서비스·CS 운영 자동화",
      capstone: {
        ...bootcampPractical.capstone,
        title: "고급 · 실전 AX 캡스톤 (120h, 융합팀 프로젝트)",
        team: "트랙이 섞인 3~5명 팀 (예: 트랙 A 1~2명 + 트랙 C 1명 + 트랙 B·D·E 중 1~2명). 실무의 협업 구조를 재현하고 직무 간 이해를 높입니다.",
        topics: [
          { track: "마케팅·경영전략·서비스기획", body: "신사업 기회 발굴과 AI 서비스 프로토타입 제안, 지역 기업·소상공인 AI 마케팅 캠페인 설계" },
          { track: "HR·운영관리·업무혁신", body: "신입 온보딩·사내 문의 대응 AI 챗봇 구축, 수요예측 기반 재고 운영 개선" },
          { track: "시장조사·데이터분석", body: "고객 설문·리뷰·여론 데이터 분석으로 서비스 개선안 도출" },
          { track: "비즈니스 금융 머신러닝", body: "중소기업 신용평가 모델 개선, 이상 거래 탐지, 심사 보조 AI 에이전트 구축" },
          { track: "인문콘텐츠", body: "지역 역사·문화 자원 콘텐츠와 AI 해설 서비스 제작, 출판·문화기관 콘텐츠 유통 전략 제안" },
          { track: "융합 과제", body: "금융·유통·문화 분야 산업 연계 AX 프로젝트" },
        ],
      },
    },
  },
  {
    biz: "youth",
    key: "ajou",
    label: "아주대 청년도약",
    school: "ajou",
    dept: "비재학 청년",
    typeOverrides: {
      target: "만 18~39세 일자리 밖 청년(비재학생)",
      industry: "콘텐츠·온라인 판매, 사무·운영 지원, 리서치·기획 지원 등에서 AI를 활용하는 기업의 직무",
    },
    plan: {
      ...bootcampPractical,
      draft: true, // [확정 필요] 아주대 청년도약 제안서 v1.1(2027-01-01) 기준 가안. 주관학과·참여기업·운영 시기, 공통필수 과목 인정 여부 확인 전
      title: "사무와 콘텐츠 실무에 AI를 더해,\n취업으로 이어지는 실전 인재로",
      description:
        "만 18~39세 일자리 밖 청년이 채용공고에 나오는 실무를 직접 해 보며 개인 포트폴리오를 만들고, 기업 프로젝트와 현장 실무를 거쳐 취업을 준비합니다. 학교와 협의 중인 가안으로, 내용이 바뀔 수 있습니다.",
      facts: [
        { label: "대상", value: "만 18~39세 일자리 밖 청년" },
        { label: "교육 시간", value: "225시간 + 공통필수" },
        { label: "직무 트랙", value: "3개 중 1개 선택" },
        { label: "결과물", value: "개인 포트폴리오 + 지원 서류" },
      ],
      principles: [
        { title: "취업 전환 중심", body: "전공 이론보다 채용공고에 나오는 실무를 기준으로 과정을 구성하고, 수료할 때 제출할 수 있는 개인 포트폴리오를 완성합니다." },
        { title: "노코드 중심 설계", body: "전공과 학력에 관계없이 참여할 수 있도록 3개 직무 트랙을 모두 노코드 중심으로 운영합니다." },
        { title: "자격 연계", body: "초급에서 AICE Basic과 AICE Generative 2급에 응시하고, 중·고급은 실무 결과물로 역량을 증명합니다." },
        { title: "취업 연계 고급 과정", body: "직무 진단부터 개인 과제, 기업 프로젝트, 현장 실무, 취업 준비, 채용 연계 발표회까지 이어집니다." },
      ],
      structureDescription: "초급 45h + 중급 60h + 고급 120h = 225시간. 교양·사회 공통필수 120시간은 온라인으로 함께 이수합니다.",
      stages: [
        { ...bootcampPractical.stages[0], name: "AI 사무 기초", schedule: "시기 협의 중 · VOD 22h + 오프라인 23h", outputs: ["AICE Basic", "AICE Generative 2급"] },
        { ...bootcampPractical.stages[1], name: "AI 직무 실무", target: "3개 트랙 중 택 1", schedule: "시기 협의 중 · 오프라인 실습", outputs: ["직무 포트폴리오 1건"] },
        { ...bootcampPractical.stages[2], name: "실무·취업 프로젝트", schedule: "시기 협의 중 · 개인 과제 + 기업 프로젝트", outputs: ["개인 실무 포트폴리오", "입사 지원 서류"] },
      ],
      basic: {
        title: "초급 · AI 사무 기초 (45h, 전체 공통)",
        description: "처음 배우는 청년도 생성형·분석형 AI를 이해하고, 사무 업무에 바로 활용하는 기본 역량을 갖춥니다.",
        rows: [
          ...bootcampPractical.basic.rows.slice(0, 3),
          { area: "노코드 데이터 분석 + 자격검정", body: "매출·재고·고객 응대 기록 등 사무 데이터로 노코드 툴(AIDU) 분석 실습, 자격 대비와 응시", hours: 18, mode: "오프라인", note: "AICE Basic · 국가공인" },
          { area: "생성형 AI 자격검정", body: "보고서·이메일·회의록 작성, 표 정리, AI 에이전트 입문 실습, 자격 대비와 응시", hours: 5, mode: "오프라인", note: "AICE Generative 2급" },
        ],
      },
      tracksTitle: "중급 · AI 직무 실무 (60h, 3개 트랙 중 택 1)",
      tracksDescription: "채용공고에 자주 나오는 업무를 직접 수행하고, 트랙별로 직무 포트폴리오 1건을 완성합니다.",
      tracks: [
        {
          key: "content",
          name: "AI 마케팅·콘텐츠 실무",
          rows: [
            { area: "마케팅 실무 이해와 AI 리서치", body: "채용공고로 보는 담당 업무, 경쟁 브랜드와 고객 반응 조사, 출처 확인", hours: 12, mode: "오프라인 실습" },
            { area: "AI 카피·이미지 콘텐츠 제작", body: "카피, 카드뉴스, 상세페이지, 배너 제작, 저작권과 광고 표시 점검", hours: 18, mode: "오프라인 실습" },
            { area: "AI 숏폼 영상 제작", body: "콘티 작성, 영상·자막·음성 제작과 편집, 채널별 규격 맞추기", hours: 12, mode: "오프라인 실습" },
            { area: "채널 운영과 성과 보고", body: "콘텐츠 일정표 작성, 게시와 댓글 대응, 조회·클릭·전환 지표 정리, 개선안 보고", hours: 12, mode: "오프라인 실습" },
            { area: "현직자 특강·포트폴리오 리뷰", body: "현업 사례 공유, 결과물 피드백", hours: 6, mode: "특강·멘토링" },
          ],
          output: "브랜드 콘텐츠 세트(카드뉴스·상세페이지·숏폼) + 채널 운영안과 성과 보고서",
        },
        {
          key: "office",
          name: "AI 사무·운영 자동화",
          rows: [
            { area: "AI 문서·보고 실무", body: "보고서, 회의록, 이메일, 안내문 작성, 긴 문서 요약, 사실 확인과 문장 다듬기", hours: 12, mode: "오프라인 실습" },
            { area: "AI 스프레드시트 실무", body: "자료 정리, 함수와 피벗 집계, 매출·재고·비용 현황표 작성", hours: 12, mode: "오프라인 실습" },
            { area: "노코드 업무 자동화", body: "메일·일정·문서·시트를 연결한 자동 처리, 정기 보고와 알림 자동화, 오류 점검", hours: 18, mode: "오프라인 실습" },
            { area: "업무 안내 챗봇과 매뉴얼", body: "자주 묻는 질문 챗봇 제작, 개인정보·보안 점검, 인수인계용 업무 매뉴얼 작성", hours: 12, mode: "오프라인 실습" },
            { area: "현직자 특강·포트폴리오 리뷰", body: "현업 사례 공유, 결과물 피드백", hours: 6, mode: "특강·멘토링" },
          ],
          output: "업무 자동화 결과물 1건 + 업무 매뉴얼",
        },
        {
          key: "reporting",
          name: "데이터 리서치·리포팅",
          rows: [
            { area: "조사 기획과 자료 수집", body: "조사 질문 정하기, 공공데이터·통계 찾기, 온라인 설문 작성, 출처 기록", hours: 12, mode: "오프라인 실습" },
            { area: "노코드 데이터 정리·분석", body: "누락·중복 정리, 집계와 비교, 노코드 툴로 추세와 차이 확인", hours: 18, mode: "오프라인 실습" },
            { area: "고객 의견·텍스트 분석", body: "리뷰와 설문 답변 분류, 생성형 AI 요약과 결과 검증", hours: 6, mode: "오프라인 실습" },
            { area: "대시보드와 보고서 작성", body: "차트 선택, 노코드 대시보드 제작, 핵심 요약과 제안을 담은 보고서 작성", hours: 18, mode: "오프라인 실습" },
            { area: "현직자 특강·포트폴리오 리뷰", body: "현업 사례 공유, 결과물 피드백", hours: 6, mode: "특강·멘토링" },
          ],
          output: "조사 리포트 + 노코드 대시보드",
        },
      ],
      trackExpansion: "",
      capstone: {
        ...bootcampPractical.capstone,
        title: "고급 · 실무·취업 프로젝트 (120h)",
        description: "개인별 실무 포트폴리오를 완성하고, 기업 프로젝트와 현장 실무를 거쳐 채용 기회로 연결합니다.",
        team: "개인 과제로 기본 실무를 익힌 뒤 소규모 팀으로 기업 과제를 수행합니다. 개인별 담당 업무와 결과물은 구분해 기록합니다.",
        steps: [
          { name: "직무 진단", body: "구직준비도 검사 결과 확인, 희망 직무와 채용공고 분석, 개인별 보완 계획 수립", hours: 8 },
          { name: "개인 실무 과제", body: "트랙별 실무 과제를 처음부터 끝까지 혼자 수행, 멘토 피드백과 수정", hours: 32 },
          { name: "기업 프로젝트", body: "기업이 제시한 과제 분석, 결과물 제작, 기업 담당자 피드백 반영", hours: 40 },
          { name: "현장 실무", body: "기업 현장에서 담당 업무 관찰과 수행, 업무 일지 작성, 현장 담당자 평가", hours: 16 },
          { name: "취업 준비", body: "이력서·자기소개서·포트폴리오 완성, 모의 면접과 피드백", hours: 16 },
          { name: "채용 연계 발표회", body: "기업 인사·실무 담당자 대상 개인 발표, 질의응답, 채용 상담", hours: 8 },
        ],
        topics: [
          { track: "AI 마케팅·콘텐츠 실무", body: "지역 기업·소상공인의 채널 콘텐츠 제작과 운영 개선" },
          { track: "AI 사무·운영 자동화", body: "반복되는 보고·집계·안내 업무의 자동화와 매뉴얼 작성" },
          { track: "데이터 리서치·리포팅", body: "고객 의견과 공개 자료를 활용한 현황 보고서와 대시보드 제작" },
        ],
        evaluationTitle: "평가 (멘토·교수·기업 담당자 공동 평가)",
        evaluation: [
          { item: "개인 실무 과제", weight: 30 },
          { item: "기업 프로젝트", weight: 35 },
          { item: "현장 실무", weight: 15 },
          { item: "취업 준비와 발표", weight: 20 },
        ],
        incentive: "대학·기업 공동 수료증, 참여 기업 채용 연계 (학교·기업과 협의)",
      },
      partnerNote: {
        title: "프로젝트와 현장 실무를 함께할 기업·기관을 모읍니다",
        body: "기업 과제, 현장 실무, 채용 연계 발표회에 함께할 기업·기관을 찾습니다. 과제 발굴과 매칭은 더에이아이랩이 돕습니다.",
      },
    },
  },
  {
    biz: "hightech",
    key: "hanyang-erica",
    label: "한양대 ERICA 첨단산업",
    school: "hanyang-erica",
    dept: "광고홍보학과",
    typeOverrides: {
      target: "광고홍보학과 주관, 인문·사회·예술·서비스 계열 재학생",
      industry: "광고·마케팅·브랜드·미디어 등 AI를 활용하는 기업의 마케팅·리서치 직무",
    },
    plan: {
      ...bootcampPractical,
      draft: true, // [확정 필요] 한양대 ERICA 광고홍보학과 과정(안) 기준
      title: "광고홍보 전공에 AI를 더해,\n데이터로 기획하고 성과로 증명하는 마케터로",
      description:
        "광고홍보학과 주관으로 AI 퍼포먼스 마케팅&미디어 전략, AI 데이터·리서치 기반 브랜드 기획 2개 트랙을 집중 운영하고, 기업 과제를 융합팀으로 해결합니다.",
      facts: [
        { label: "대상", value: "광고홍보학과 중심 비전공자" },
        { label: "교육 시간", value: "총 225시간" },
        { label: "직무 트랙", value: "2개 트랙" },
        { label: "결과물", value: "포트폴리오 + 경진대회" },
      ],
      principles: [
        { title: "직무 단위 설계", body: "광고홍보학과 주관으로 AI 퍼포먼스 마케팅&미디어 전략, AI 데이터·리서치 기반 브랜드 기획 2개 트랙을 집중 운영합니다." },
        { title: "비전공자 친화", body: "초급은 기보유 VOD와 노코드(AIDU) 분석 중심이라 비전공자도 쉽게 시작합니다." },
        { title: "자격 연계", body: "초급에서 AICE Basic(노코드 AIDU 분석)과 AICE Generative에 응시하고, 직무별 캠페인·리서치 포트폴리오를 만듭니다." },
        { title: "융합팀 캡스톤", body: "고급은 트랙이 섞인 3~5명 융합팀이 참여기업 과제를 분석·기획·실행하고 캡스톤 경진대회로 마무리합니다." },
      ],
      stages: [
        { ...bootcampPractical.stages[0], outputs: ["AICE Basic", "AICE Generative", "AI 활용 기초"] },
        { ...bootcampPractical.stages[1], name: "광고홍보 직무 적용 심화", outputs: ["직무 포트폴리오 1건"] },
        bootcampPractical.stages[2],
      ],
      basic: {
        ...bootcampPractical.basic,
        rows: [
          { area: "생성형 AI 기초", body: "생성형 AI 원리와 활용", hours: 10, mode: "온라인 VOD", note: "" },
          { area: "분석형 AI 기초", body: "데이터와 머신러닝 기초", hours: 10, mode: "온라인 VOD", note: "" },
          { area: "AI와 윤리·법·저작권", body: "AI 윤리, 관련 법, 저작권 쟁점", hours: 2, mode: "온라인 VOD", note: "" },
          { area: "노코드 데이터 분석 + 자격검정", body: "노코드 툴(AIDU) 분석 실습, 자격 대비와 응시", hours: 18, mode: "오프라인", note: "AICE Basic" },
          { area: "생성형 AI 자격검정", body: "보고서·데이터 분석·AI 에이전트 입문 실습, 자격 대비와 응시", hours: 5, mode: "오프라인", note: "AICE Generative" },
        ],
      },
      tracksTitle: "중급 · 광고홍보 직무 적용 심화 (60h, 2개 트랙 선택)",
      tracks: [
        {
          key: "performance",
          name: "AI 퍼포먼스 마케팅&미디어 전략",
          rows: [
            { area: "오디언스·매체 믹스 설계", body: "타깃 세그먼트 정의, 매체 믹스 설계와 예산 배분 시뮬레이션", hours: 18 },
            { area: "AI 소재 베리에이션·성과 분석", body: "광고 소재 변형 기획, CTR·CVR·ROAS 등 성과 지표 분석과 개선안 도출", hours: 18 },
            { area: "캠페인 운영·리포팅 자동화", body: "광고 운영 워크플로우·리포팅 템플릿 구성, 법·저작권 준수 점검", hours: 12 },
            { area: "현직자 특강·포트폴리오 리뷰", body: "현업 미디어·퍼포먼스 사례 공유, 산출물 피드백과 점검", hours: 12 },
          ],
          output: "퍼포먼스 마케팅·미디어 플래닝 제안서 + 캠페인 운영 포트폴리오 1건",
        },
        {
          key: "brand-research",
          name: "AI 데이터·리서치 기반 브랜드 기획",
          rows: [
            { area: "소비자·시장 데이터 리서치", body: "조사·리뷰·트렌드 데이터 구조화, 노코드·AI 기반 인사이트 도출", hours: 18 },
            { area: "브랜드 포지셔닝·전략 기획", body: "시장·경쟁 구조 분석 기반 브랜드 포지셔닝과 커뮤니케이션 전략 수립", hours: 18 },
            { area: "AI 워크플로우·리포트 고도화", body: "리서치·기획 보조 AI 워크플로우 구성, 데이터 윤리·개인정보 점검", hours: 12 },
            { area: "현직자 특강·포트폴리오 리뷰", body: "현업 전략·리서치 사례 공유, 산출물 피드백과 점검", hours: 12 },
          ],
          output: "데이터·리서치 기반 브랜드 전략 기획서 + 인사이트 포트폴리오 1건",
        },
      ],
      trackExpansion: "",
      capstone: {
        ...bootcampPractical.capstone,
        description: "참여기업이 제시한 실제 과제를 융합팀으로 해결하고, 경진대회 형식으로 성과를 검증합니다.",
        team: "트랙이 섞인 3~5명 팀 (예: 미디어·퍼포먼스 1~2명 + 리서치·브랜드 기획 1~2명 + 실행·분석 1명). 실무의 협업 구조를 재현하고 직무 간 이해를 높입니다.",
        topicsTitle: "과제 예시 (참여 기업과 협의)",
        topics: [
          { track: "퍼포먼스·미디어", body: "디지털·퍼포먼스 캠페인 전략과 매체 효율화" },
          { track: "브랜드 기획", body: "소비자·시장 데이터 기반 신규 브랜드·제품 커뮤니케이션 기획" },
          { track: "리서치", body: "조사·리뷰·트렌드 데이터로 브랜드 인사이트 리포트 도출" },
          { track: "융합 과제", body: "산업 연계 AX 마케팅·리서치 프로젝트" },
        ],
        incentive: "우수팀 시상, 참여기업 인턴·채용 연계",
      },
    },
  },
  {
    biz: "youth",
    key: "hanyang-erica",
    label: "한양대 ERICA 청년도약",
    school: "hanyang-erica",
    dept: "광고홍보학과",
    typeOverrides: {
      target: "광고홍보학과 주관, 만 18~39세 일자리 밖 청년(비재학생)",
      industry: "광고·PR·브랜드·미디어 등 AI를 활용하는 기업의 크리에이티브·커뮤니케이션 직무",
    },
    plan: {
      ...bootcampPractical,
      draft: true, // [확정 필요] 한양대 ERICA 광고홍보학과 청년도약 과정(안) 기준
      title: "광고홍보 실무에 AI를 더해,\n바로 일할 수 있는 크리에이티브·PR 인재로",
      description:
        "만 18~39세 일자리 밖 청년이 AI 융합 실전 직무역량과 포트폴리오를 갖추도록 초급·중급(2개 트랙)·고급(융합팀 캡스톤 경진대회) 체계로 구성했습니다.",
      facts: [
        { label: "대상", value: "만 18~39세 일자리 밖 청년" },
        { label: "교육 시간", value: "총 225시간" },
        { label: "직무 트랙", value: "2개 트랙" },
        { label: "결과물", value: "포트폴리오 + 공동 수료증" },
      ],
      principles: [
        { title: "대상 맞춤형 직무 설계", body: "일자리 밖 청년 대상 단기 집중교육으로, 광고홍보학과 특화 AI 크리에이티브&콘텐츠 제작, AI 브랜드 커뮤니케이션&PR 실무 2개 트랙을 집중 운영합니다." },
        { title: "비전공·기초 친화", body: "초급은 기보유 VOD와 노코드(AIDU) 분석 중심이라 코딩·이론 부담 없이 시작합니다." },
        { title: "자격·인증 연계", body: "초급에서 AICE Basic(노코드 AIDU 분석)과 AICE Generative에 응시하고, 대학·기업 공동 수료증·디지털 배지·포트폴리오 검증을 지원합니다." },
        { title: "융합팀 캡스톤 경진대회", body: "고급은 트랙이 섞인 3~5명 융합팀이 광고·PR·브랜드·미디어 기업의 브리프를 해결하고, 경진대회와 취업 연계로 마무리합니다." },
      ],
      structureDescription: "초급 45h + 중급 60h + 고급 120h = 225시간. 중·고급 이수 비율 60% 이상을 목표로 합니다.",
      stages: [
        {
          level: "초급",
          name: "AI 융합 공통 기초",
          hours: 45,
          target: "일자리 밖 청년 전체",
          schedule: "기보유 VOD 22h + 오프라인·집중 실습 23h (기초 진단·보완 연계)",
          outputs: ["AICE Basic", "AICE Generative", "AI 활용 기초"],
        },
        {
          level: "중급",
          name: "광고홍보 직무 적용 심화",
          hours: 60,
          target: "초급 이수자 (트랙 택1)",
          schedule: "2개 직무 트랙별 단기 집중 실습·현직 멘토링",
          outputs: ["트랙별 직무 포트폴리오 1건"],
        },
        {
          level: "고급",
          name: "AI 융합 실전 프로젝트 캡스톤",
          hours: 120,
          target: "중급 이수자",
          schedule: "기업 공동 과제 수행 + 융합팀 캡스톤 경진대회 + 취업·진로 지원 연계",
          outputs: ["기업 브리프 결과물", "경진대회 PT", "공동 수료증·배지"],
        },
      ],
      basic: {
        title: "초급 · AI 융합 공통 기초 (45h)",
        description: "비전공·일자리 밖 청년도 부담 없이 참여하도록 생성형·분석형 AI 기초, AI와 법·저작권, 노코드(AIDU) 분석과 자격 연계를 함께 운영합니다.",
        rows: [
          { area: "생성형 AI 기초", body: "생성형 AI 원리, 프롬프트 작성 기초, 커뮤니케이션 활용 사례", hours: 10, mode: "온라인 VOD", note: "" },
          { area: "분석형 AI 기초", body: "데이터와 머신러닝 기초, 여론·소비·반응 데이터 이해", hours: 10, mode: "온라인 VOD", note: "" },
          { area: "AI와 법·저작권", body: "AI 윤리, AI와 법, 저작권·초상권·개인정보보호 핵심 쟁점", hours: 2, mode: "온라인 VOD", note: "" },
          { area: "노코드 데이터 분석 + 자격검정", body: "노코드 툴(AIDU) 기반 데이터 분석·시각화 실습, 자격 대비와 응시", hours: 18, mode: "오프라인", note: "AICE Basic" },
          { area: "생성형 AI 활용·자격검정", body: "기획서·리포트·AI 워크플로우 기초 실습, 자격 대비와 응시", hours: 5, mode: "오프라인", note: "AICE Generative" },
        ],
      },
      tracksTitle: "중급 · 광고홍보 직무 적용 심화 (60h, 2개 트랙 선택)",
      tracksDescription: "취업·포트폴리오 목적에 맞춰 중복을 줄이고 2개 트랙으로 집중 운영합니다. 트랙별로 실전 직무 포트폴리오 1건을 완성합니다.",
      tracks: [
        {
          key: "creative",
          name: "AI 크리에이티브&콘텐츠 제작",
          rows: [
            { area: "AI 카피·키비주얼 제작", body: "브랜드 컨셉 도출, 광고 헤드라인·카피와 키비주얼 시안 생성", hours: 18 },
            { area: "AI 숏폼·영상/사운드 제작", body: "스토리보드 구성, 숏폼 영상·모션·사운드 시안 제작과 편집", hours: 18 },
            { area: "저작권·심의·톤앤매너 점검", body: "AI 생성물의 저작권·초상권·상표권·광고심의 리스크 점검", hours: 12 },
            { area: "현직 크리에이터 멘토링·리뷰", body: "현직 CD·콘텐츠 디렉터 피드백, 포트폴리오 완성", hours: 12 },
          ],
          output: "AI 크리에이티브 시안집(카피·이미지·숏폼 영상) + 콘텐츠 제작 포트폴리오 1건",
        },
        {
          key: "pr",
          name: "AI 브랜드 커뮤니케이션&PR 실무",
          rows: [
            { area: "여론·이슈·평판 인텔리전스", body: "보도·커뮤니티·SNS·리뷰 반응 분류, 감성·이슈 흐름 분석과 조기 포착", hours: 18 },
            { area: "PR 메시지·위기대응 기획", body: "보도자료·스피치·Q&A 초안 작성, 이해관계자 소통과 위기 대응 시나리오", hours: 18 },
            { area: "사실검증·윤리·리스크 관리", body: "AI 요약·생성 정보의 오정보·편향 검증, PR 윤리·공정성 관리", hours: 12 },
            { area: "현직 PR 전문가 멘토링·리뷰", body: "현업 PR·커뮤니케이션 실무자 피드백, 포트폴리오 완성", hours: 12 },
          ],
          output: "여론·평판 인텔리전스 리포트 + 브랜드 PR·위기대응 전략 포트폴리오 1건",
        },
      ],
      trackExpansion: "",
      capstone: {
        ...bootcampPractical.capstone,
        description: "참여기업이 제시한 실제 커뮤니케이션·브랜드·PR 과제를 융합팀으로 해결하고, 캡스톤 경진대회와 취업·진로 지원으로 이어갑니다.",
        team: "크리에이티브·콘텐츠 트랙과 PR·여론 인텔리전스 트랙 수강생이 섞인 3~5명 융합팀.",
        steps: [
          { name: "킥오프·진단", body: "기업 브리프 발표, 팀 빌딩, 과제 선택, 멘토 배정, 구직준비도·역량 사전 점검", hours: 12 },
          { name: "여론·시장 분석과 전략 설계", body: "이슈·타깃·브랜드 현황 분석, 콘텐츠·PR 통합 전략 수립, 중간 멘토링", hours: 24 },
          { name: "제작·솔루션 구현", body: "AI 기반 캠페인 시안·콘텐츠 제작, 모니터링·메시지·대응 프로토타입 구현", hours: 48 },
          { name: "피드백 반영·고도화", body: "기업 실무진 피드백 반영, 저작권·심의·윤리 최종 검증, 포트폴리오·PT 고도화", hours: 20 },
          { name: "경진대회·사후 연계", body: "경쟁 PT 발표, 기업·교수·외부 심사위원 심사, 시상, 수료증·배지와 취업 연계", hours: 16 },
        ],
        topicsTitle: "과제 예시 (참여 기업과 협의)",
        topics: [
          { track: "브랜드 캠페인", body: "브랜드 런칭·리브랜딩 AI 콘텐츠 캠페인" },
          { track: "PR·평판", body: "이슈·평판 리스크 대응과 PR 커뮤니케이션 전략" },
          { track: "지역·중소기업", body: "지역·중소기업과 서비스 브랜드 인지도 제고 프로젝트" },
          { track: "융합 과제", body: "콘텐츠 제작과 여론 분석을 묶은 통합 커뮤니케이션 프로젝트" },
        ],
        evaluation: [
          { item: "문제 정의·인사이트 도출", weight: 20 },
          { item: "AI·데이터 활용의 적절성", weight: 25 },
          { item: "크리에이티브·결과물 완성도", weight: 25 },
          { item: "실무 적용성", weight: 20 },
          { item: "협업·발표", weight: 10 },
        ],
        incentive: "우수팀 시상, 참여기업 인턴·채용 연계, 대학·기업 공동 수료증·디지털 배지, 구직준비도(사전·사후) 점검과 진로·마음건강·생활문해력 지원 연계",
      },
    },
  },
  {
    biz: "hightech",
    key: "bu-sociology",
    label: "부산대 사회학과",
    school: "pusan",
    dept: "사회학과",
    typeOverrides: {
      target: "사회학과를 중심으로 한 인문·사회·예술·서비스 계열 재학생",
      industry: "금융·사회복지·교육 등 AI 활용 기업 및 기관과 연계한 사회영향 직무군",
    },
    plan: {
      ...bootcampPractical,
      draft: true, // [확정 필요] 학과 협의안(안) 기준
      title: "사회학 전공에 AI를 더해,\n사회영향 직무 전문가로",
      description:
        "인사·노무·인권·ESG 등 기존 직무에서 AI 운영·점검을 거쳐 소셜 FDE, 사회적 적용 평가, 고영향 AI 관리, 신뢰·안전 운영으로 이어지는 단계형 진로·취업·창업 경로를 반영했습니다.",
      facts: [
        { label: "대상", value: "사회학 전공 재학생" },
        { label: "교육 시간", value: "총 225시간" },
        { label: "직무 트랙", value: "2개 트랙" },
        { label: "결과물", value: "포트폴리오 + 경진대회" },
      ],
      principles: [
        { title: "직무 단위 설계", body: "사회영향 직무군을 AI HR·노무·인권/ESG 실무, AI 사회영향 평가·신뢰/안전·소셜 FDE 2개 트랙으로 집중 운영합니다." },
        { title: "비전공·기초 친화", body: "초급은 기보유 VOD와 노코드(AIDU) 분석 중심이라 코딩·수학 부담 없이 시작합니다." },
        { title: "자격·인증 연계", body: "초급에서 AICE Basic(노코드 AIDU 분석)과 AICE Generative에 응시하고, 직무별 실전 포트폴리오를 1건 이상 만듭니다." },
        { title: "융합팀 캡스톤 경진대회", body: "고급은 트랙이 섞인 3~5명 융합팀이 참여기업 과제를 풀고, 캡스톤 경진대회로 성과를 검증합니다." },
        { title: "진로·일자리 확장", body: "기존 인사·노무·ESG 직무 진입, 고영향 AI 관리·소셜 FDE 등 신생 직무, 현장 배치 후 채용 전환, 작은 조직 공동 담당자, 창업으로 이어집니다." },
      ],
      structureDescription: "초급 45h + 중급 60h + 고급 120h = 225시간. 중·고급 이수 비율 60% 이상을 목표로 합니다.",
      stages: [
        {
          level: "초급",
          name: "AI 융합 공통 기초",
          hours: 45,
          target: "전체",
          schedule: "기보유 VOD 22h + 오프라인 강의·실습 23h",
          outputs: ["AICE Basic(AIDU)", "AICE Generative", "AI 활용 기초"],
        },
        {
          level: "중급",
          name: "사회영향 직무 적용 심화",
          hours: 60,
          target: "트랙별",
          schedule: "단기 집중(몰입형) 또는 학기·계절제 실습·멘토링",
          outputs: ["트랙별 직무 포트폴리오 1건"],
        },
        {
          level: "고급",
          name: "AI 융합 실전 프로젝트 캡스톤",
          hours: 120,
          target: "중급 이수자 등",
          schedule: "기업 공동 과제 수행 + 융합팀 캡스톤 경진대회",
          outputs: ["기업 과제 결과물", "경진대회 PT 발표", "포트폴리오"],
        },
      ],
      basic: {
        title: "초급 · AI 융합 공통 기초 (45h)",
        description: "인문·사회 전공생이 코딩·수학 지식 없이도 데이터와 생성형 AI를 다루고, AI 시대의 법·저작권·윤리 기준을 익힙니다.",
        rows: [
          { area: "생성형 AI 기초", body: "생성형 AI 원리, 프롬프트 작성 기초, 문서·리서치 활용", hours: 10, mode: "온라인 VOD", note: "" },
          { area: "분석형 AI 기초", body: "데이터와 머신러닝 기초, 조직·사회·여론 데이터 이해", hours: 10, mode: "온라인 VOD", note: "" },
          { area: "AI와 법·저작권", body: "AI 윤리, AI와 법, 저작권·개인정보보호·권리 쟁점", hours: 2, mode: "온라인 VOD", note: "" },
          { area: "노코드 데이터 분석 + 자격검정", body: "노코드 툴(AIDU) 기반 정형·텍스트 기초 분석 실습, 자격 대비와 응시", hours: 18, mode: "오프라인", note: "AICE Basic" },
          { area: "생성형 AI 활용·자격검정", body: "보고서·데이터 분석·AI 워크플로우 기초 실습, 자격 대비와 응시", hours: 5, mode: "오프라인", note: "AICE Generative" },
        ],
      },
      tracksTitle: "중급 · 사회영향 직무 적용 심화 (60h, 2개 트랙 선택)",
      tracksDescription: "기존 직무 이해 → AI 운영·점검 결합 → 신규 직무·현장 적용이 자연스럽게 이어지도록 모듈 중심으로 구성합니다.",
      tracks: [
        {
          key: "hr-esg",
          name: "AI HR·노무·인권/ESG 실무",
          rows: [
            { area: "HR·노무·인권/ESG 직무와 AI 기초", body: "채용·인사운영·노무·인권경영·ESG·다양성/포용·안전보건 직무 맥락 이해, AI 활용 과업 파악", hours: 12 },
            { area: "AI 채용·평가·조직 운영과 편향 점검", body: "AI 활용 스크리닝·면접/평가 보조 실습, 채용·평가 알고리즘의 편향·공정성·차별 점검", hours: 18 },
            { area: "노무·인권·ESG/안전 데이터 분석·점검", body: "근로·민원·ESG·기후/안전보건 텍스트·지표 분석, 현장 리스크 점검 체크리스트 설계", hours: 18 },
            { area: "현직자 멘토링·포트폴리오 리뷰", body: "HR·노무·ESG·스타트업 운영 사례 공유, 소규모 조직 공동 담당자·취업 포트폴리오 완성", hours: 12 },
          ],
          output: "AI 기반 HR·노무·인권/ESG 리스크 점검·운영 개선 포트폴리오 1건 (인사·노무·ESG 직무 진입, 중소·스타트업 공동 담당자·채용 전환 연계)",
        },
        {
          key: "social-impact",
          name: "AI 사회영향 평가·신뢰/안전·소셜 FDE",
          rows: [
            { area: "사회적 적용 평가와 리스크 진단", body: "AI·서비스 도입이 이용자·취약계층·사회 현장에 미치는 영향 분석, 사회영향평가 프레임 실습", hours: 14 },
            { area: "신뢰·안전 운영과 고영향 AI 점검", body: "AI 오류·환각·차별·개인정보/권리 침해 점검, 신뢰·안전 운영 기준과 가드레일 설계", hours: 16 },
            { area: "소셜 FDE 현장 적용·워크플로우 설계", body: "기업·기관·지역 현장 과제 진단, AI·데이터 기반 대응 절차와 점검 도구 프로토타이핑", hours: 18 },
            { area: "현직자 멘토링·포트폴리오 리뷰", body: "현업 AI 거버넌스·서비스/사회혁신 사례 공유, 신생 직무·창업/프로젝트 포트폴리오 완성", hours: 12 },
          ],
          output: "사회적 적용 평가·신뢰/안전 운영안과 소셜 FDE 현장 적용 포트폴리오 1건 (고영향 AI 관리·신뢰/안전 직무, 소셜 FDE, 창업·프로젝트 연계)",
        },
      ],
      trackExpansion: "",
      capstone: {
        ...bootcampPractical.capstone,
        description: "참여기업·기관이 제시한 실제 사회영향·조직·AI 신뢰 과제를 융합팀으로 해결하고, 캡스톤 경진대회로 성과를 검증합니다.",
        team: "트랙 ①과 트랙 ② 수강생이 섞인 3~5명 융합팀 (예: HR·노무/ESG 1~2명 + 사회영향·신뢰/안전 1~2명 + 소셜 FDE·운영기획 1명).",
        steps: [
          { name: "킥오프", body: "기업·기관 과제 발표, 팀 빌딩, 과제 선택, 멘토 배정", hours: 12 },
          { name: "문제 정의·설계", body: "현장·조직·사회영향 진단, 데이터 확보, 점검·운영안 설계, 중간 멘토링", hours: 24 },
          { name: "구현", body: "소셜 FDE 워크플로우, 편향·안전 점검 체크리스트, 리포트·프로토타입 제작", hours: 48 },
          { name: "검증·고도화", body: "기업 피드백, 법·윤리·신뢰성 현장 검증과 결과물 개선", hours: 20 },
          { name: "경진대회", body: "최종 발표, 기업·교수·외부 심사위원 심사, 시상, 성과 공유회", hours: 16 },
        ],
        topicsTitle: "과제 예시 (참여 기업과 협의)",
        topics: [
          { track: "HR·노무", body: "AI 채용·평가 공정성 점검 체계" },
          { track: "ESG·인권", body: "ESG·인권·안전보건 리스크 모니터링과 보고서 자동화" },
          { track: "사회영향·소셜 FDE", body: "고영향 AI·서비스 사회영향평가와 소셜 FDE 현장 적용 모델" },
          { track: "융합 과제", body: "중소·스타트업 공동 운영·창업 프로젝트" },
        ],
        incentive: "우수팀 시상, 참여기업 인턴·채용 전환 연계, 소규모 조직 공동 담당자·창업 멘토링 연계",
      },
    },
  },
]

export const getSchoolPlans = (school: string) => bootcampPracticalVariants.filter((v) => v.school === school)

export const getPracticalVariant = (biz: "hightech" | "youth", key: string) =>
  bootcampPracticalVariants.find((v) => v.biz === biz && v.key === key)

/** 청년도약 부트캠프 제안 (직무 과정은 첨단인재형과 같은 2트랙을 쓰고, 공통필수를 더함) */
export const bootcampYouth = {
  draft: true, // [확정 필요] 청년도약 공고 기준 이수 요건 (공통필수는 두 유형 모두 적용 - 확정)
  commonTitle: "공통필수 과정 (청년도약)",
  commonDescription: "모두 온라인 VOD로 운영해 직무 과정과 병행해 이수할 수 있습니다.",
  common: [
    { level: "초급", kind: "교양", title: "자기이해와 회복탄력성", hours: 30, format: "VOD 30차시" },
    { level: "초급", kind: "사회", title: "AI와의 일자리 경쟁 그리고 공존", hours: 30, format: "VOD 30차시" },
    { level: "중급", kind: "교양", title: "AI 이해와 활용", hours: 30, format: "VOD 30차시" },
    { level: "중급", kind: "사회", title: "AI와 사회변화", hours: 30, format: "VOD 30차시" },
  ],
  careerTitle: "수료 후 취업으로 이어지도록",
  career: [
    { title: "자격으로 증명", body: "AICE 자격에 응시해, 이력서에 쓸 수 있는 객관적인 역량 증빙을 남깁니다." },
    { title: "프로젝트 포트폴리오", body: "고급 과정의 프로젝트와 캡스톤 결과물이 그대로 취업용 포트폴리오가 됩니다." },
    { title: "인턴 기업·기관 연결", body: "수료생 인턴을 받을 참여 기업·기관 풀을 미리 모아, 맞는 수료생과 연결합니다." },
  ],
}

export type BootcampBizKey = "hightech" | "youth"
export type BootcampTypeSlug = "advanced" | "practical" | "problem"

export interface BootcampBizType {
  slug: BootcampTypeSlug
  name: string
  /** ready: 제안서 페이지 있음 / soon: 준비 중 */
  status: "ready" | "soon"
  soonNote?: string
  target: string
  summary: string
  hours: string
  /** 이 사업·유형의 참여대학 요건 */
  university?: string
  /** 참여기업 직무 범위 */
  industry?: string
  /** 이 사업·유형의 운영 초점 (공고 '주요내용' 요약) */
  focus?: string
  /** 제안서 상단 핵심 숫자의 '대상' 값 (짧게) */
  factTarget?: string
}

export interface BootcampBusiness {
  key: BootcampBizKey
  name: string
  short: string
  hero: { eyebrow: string; title: string; description: string }
  /** 사업 공통 운영 조건 (사업 비교표와 유형 페이지 '운영 조건'에 씀) */
  conditions: { label: string; value: string }[]
  /** 모든 사업의 공통 참여기업 요건 */
  types: BootcampBizType[]
}

/** 부트캠프 사업 2개 (사업 → 유형 구조). 유형별 커리큘럼은 bootcampAdvanced·bootcampPractical 하나를 함께 씁니다. */
export const bootcampBusinesses: BootcampBusiness[] = [
  {
    key: "hightech",
    name: "첨단산업 부트캠프",
    short: "첨단산업",
    hero: {
      eyebrow: "첨단산업 인재양성 부트캠프",
      title: "재학생을 위한 AI 부트캠프,\n학사 일정에 맞춰 설계합니다",
      description:
        "정규학기와 계절학기에 맞춰 운영하고, 학점과 연계할 수 있습니다. 전공과 진로에 따라 첨단인재형과 실전인재형 중에서 고르세요.",
    },
    conditions: [
      { label: "대상", value: "대학 재학생" },
      { label: "학점", value: "학점 부여 가능 (대학 학칙에 따름)" },
      { label: "운영 시기", value: "정규학기·계절학기에 맞춰 운영" },
      { label: "공통필수", value: "없음" },
    ],
    types: [
      {
        slug: "advanced",
        name: "첨단인재형",
        status: "ready",
        target: "이공계·개발 지향 재학생",
        summary: "분석형 AI와 생성형 AI 두 트랙을 초급부터 고급·캡스톤까지 단계별로 운영합니다.",
        hours: "트랙별 210시간",
        industry: "인공지능, 반도체, 이차전지, 디스플레이, 바이오, 항공우주, 미래차, 로봇 등 첨단산업",
      },
      {
        slug: "practical",
        name: "실전인재형",
        status: "ready",
        target: "인문·사회·예술·서비스 계열 재학생",
        summary: "전공 직무에 AI를 결합해 직무 포트폴리오와 기업 과제 결과물을 만듭니다.",
        hours: "225시간",
        industry: "금융, 사회복지, 교육 등 다양한 직무에서 AI를 활용하는 기업",
        factTarget: "비전공 재학생",
      },
    ],
  },
  {
    key: "youth",
    name: "청년도약 부트캠프",
    short: "청년도약",
    hero: {
      eyebrow: "청년도약 인재양성 부트캠프",
      title: "비재학 청년을 위한 AI 부트캠프,\n교육에서 취업까지 잇습니다",
      description:
        "대학의 교육 인프라로 청년(비재학생)에게 AI 직무 교육과 경력설계를 함께 제공합니다. 첨단인재형과 실전인재형 중에서 고르세요.",
    },
    // 확정(2026-12): 공통필수는 두 유형 모두 적용, 비학점(이수증)
    conditions: [
      { label: "대상", value: "청년 (비재학생)" },
      { label: "학점", value: "비학점 (이수증 중심)" },
      { label: "운영 시기", value: "학사 일정과 무관하게 집중 운영 가능" },
      { label: "공통필수", value: "교양·사회 VOD 120시간 (초·중급 각 60시간)" },
    ],
    types: [
      {
        slug: "advanced",
        name: "첨단인재형",
        status: "ready",
        target: "첨단산업 직무를 준비하는 청년(비재학생)",
        summary: "첨단산업 부트캠프 교육 프로그램에 경력설계와 사회활동을 더해 종합 지원합니다.",
        hours: "트랙별 210시간 + 공통필수",
        university: "첨단산업 인재양성 부트캠프 운영대학",
        industry: "인공지능, 반도체, 이차전지, 디스플레이, 바이오, 항공우주, 미래차, 로봇 등 첨단산업",
        focus: "첨단산업 부트캠프 교육 프로그램 + 경력설계·사회활동 등 대학 인프라를 활용한 종합 지원",
      },
      {
        slug: "practical",
        name: "실전인재형",
        status: "ready",
        target: "대학·전문대학 졸업 또는 비재학 청년",
        summary: "기업과 함께 실습 중심 교육과 AX 실전 직무 역량 프로그램을 운영합니다.",
        hours: "225시간 + 공통필수",
        university: "고등교육법 제2조 제1호 대학 및 제4호 전문대학",
        industry: "금융, 사회복지, 교육 등 다양한 직무에서 AI를 활용하는 기업",
        focus: "기업과 함께하는 실습 중심 교육 + AX 실전 직무 역량 제고 프로그램",
        factTarget: "비재학 청년",
      },
    ],
  },
]

export function getBootcampBusiness(key: BootcampBizKey): BootcampBusiness {
  const b = bootcampBusinesses.find((x) => x.key === key)
  if (!b) throw new Error(`unknown bootcamp business: ${key}`)
  return b
}

/** 부트캠프 전용 상담 (/bootcamp/consult) */
export const bootcampConsult = {
  hero: {
    eyebrow: "부트캠프 제안 상담",
    title: "우리 대학에 맞는 부트캠프 구성을\n제안해 드립니다",
    description: "사업과 유형, 예상 인원과 일정을 알려 주시면 과목 단위로 조합한 제안서와 상세 견적을 보내 드립니다.",
  },
  steps: [
    { title: "상담 요청", body: "사업·유형과 일정을 알려 주세요." },
    { title: "담당자 연락", body: "1영업일 안에 전화나 메일로 연락드립니다." },
    { title: "맞춤 제안서", body: "과목 조합, 운영 방식, 견적을 정리해 보내 드립니다." },
    { title: "협의·운영", body: "학사 일정에 맞춰 연수원 개설부터 운영까지 함께합니다." },
  ],
  submit: "부트캠프 상담 요청하기",
  success: {
    title: "부트캠프 상담 요청이 접수되었습니다",
    body: "담당자가 1영업일 안에 연락드리겠습니다. 그동안 유형별 제안서를 둘러보세요.",
    cta: "부트캠프 홈으로",
  },
}

/** 부트캠프 참여기업 목록 (camp /companies) */
export const bootcampCompanies = {
  hero: {
    eyebrow: "참여기업",
    title: "수료생과 함께하는\n기업·기관",
    description:
      "인턴 수용, 문제해결형 과제 제시, 캡스톤 멘토·심사, 채용 연계로 대학 AI 부트캠프에 참여하는 기업·기관입니다.",
  },
  apply: { label: "참여 신청", href: subsiteHref("/bootcamp/companies/apply") },
  listTitle: "참여 기업·기관",
  sampleNote: "지금 보이는 기업은 화면 구성을 보여 드리기 위한 가상 예시입니다.",
  empty: "참여 기업·기관을 모으고 있습니다. 첫 참여 기업이 되어 주세요.",
  waysLabel: "참여 방식",
  rolesLabel: "관심 직무",
  band: {
    title: "우리 회사도 참여할 수 있을까요?",
    body: "한 번 신청하시면 맞는 대학과 과정에 연결해 드립니다. 인턴 수용, 과제 제시, 멘토·심사 중 하나만 하셔도 됩니다.",
  },
  backToList: "참여기업 목록",
}

/** 참여대학과 운영 사례 (camp /universities) */
export const bootcampUniversities = {
  hero: {
    eyebrow: "참여대학",
    title: "더에이아이랩과 함께\nAI 부트캠프를 운영한 대학",
    description: "대학마다 기간 동안 어떤 교육을 했는지, 현장 사진과 학생 결과물로 보여 드립니다.",
  },
  namesTitle: "함께한 대학",
  casesTitle: "운영 사례",
  casesDescription: "대학·회차별 교육 일정과 현장, 결과물을 볼 수 있습니다.",
  casesEmpty: "운영 사례를 정리하고 있습니다. 곧 대학별 교육 현장과 결과물을 보여 드리겠습니다.",
  detail: {
    back: "운영 사례 목록",
    overview: "교육 개요",
    schedule: "교육 일정",
    photos: "교육 현장",
    outputs: "학생 결과물",
    consult: "우리 대학도 상담받기",
    consultBody: "사업 유형과 학사 일정을 알려 주시면 맞는 구성을 제안해 드립니다.",
  },
  facts: {
    period: "기간",
    program: "사업·유형",
    target: "대상",
    participants: "인원",
    hours: "교육 시간",
    certificates: "자격 과정",
  },
}

/* ───────────────────────── AI 챌린지 (aichal.theailab.co → /challenge) ───────────────────────── */

/** 챌린지 구역 공통: 메뉴와 허브 화면 */
export const challengeHub = {
  brand: "AI 챌린지",
  /** 챌린지 홈과 상담 화면의 머리글 메뉴 */
  nav: [
    { href: subsiteHref("/challenge#events"), match: null, label: "대회 목록" },
    { href: subsiteHref("/challenge/consult"), match: "/challenge/consult", label: "대회 운영 상담" },
  ],
  /**
   * 대회 화면의 머리글: 'AI 챌린지 › 대회 이름'과 그 대회 메뉴만 보입니다. 다른 대회는 챌린지 홈에서 고릅니다.
   * 대회를 추가하면 여기에 한 줄 더합니다. my는 내 신청 화면이 있는 대회만 true.
   */
  contests: [
    { slug: "knsu-2026", label: "2026 한국체대 AI 활용 사례 공모전", shortLabel: "2026 한국체대 공모전", my: true },
    { slug: "edu-poten", label: "2026 이노 에듀-포텐", shortLabel: "2026 이노 에듀-포텐", my: true },
    { slug: "knsu-2027", label: "2027 한국체대 AI 경진대회", shortLabel: "2027 한국체대 AI 경진대회", my: false },
  ],
  /** 대회 안내 화면의 섹션 (id는 화면의 섹션 id와 같습니다). 본문 위 탭에서는 앞에 수상작(발표 후)과 개요를 더합니다. */
  winnersTab: { id: "winners", label: "수상작" },
  overviewTab: { id: "overview", label: "개요" },
  contestNav: [
    { id: "tracks", label: "트랙" },
    { id: "schedule", label: "일정" },
    { id: "criteria", label: "심사 기준" },
    { id: "awards", label: "시상" },
    { id: "faq", label: "FAQ" },
  ],
  applyLabel: "참가 신청",
  myLabel: "내 신청 확인",
  /** 휴대폰 머리글의 짧은 이름 */
  myShortLabel: "내 신청",
  others: {
    description: "AI 챌린지에서 진행하는 다른 대회도 살펴보세요.",
    label: "다른 대회 보기",
    href: subsiteHref("/challenge#events"),
  },
  consult: { label: "대회 운영 상담", href: subsiteHref("/challenge/consult") },
  hero: {
    eyebrow: "AI 챌린지",
    title: "경진대회·해커톤·캡스톤,\n기획부터 시상까지 한 곳에서",
    description:
      "AI 활용 역량을 겨루는 교내외 대회를 설계하고, 특강·멘토링·온라인 접수·심사·수상작 공개까지 하나의 플랫폼으로 운영합니다.",
  },
  eventsTitle: "진행 중이거나 준비 중인 대회",
  eventCta: "대회 안내 보기",
  consultBand: {
    title: "우리 기관에 맞는 AI 대회,\n함께 설계해 볼까요?",
    description: "대상과 일정, 원하는 결과물을 알려 주시면 대회 형태와 운영안을 제안해 드립니다. 상담은 무료입니다.",
    benefits: ["기관 상황에 맞는 대회 형태와 트랙 구성", "특강·멘토링·심사를 포함한 운영 일정안", "운영 범위별 예상 비용 안내"],
    cta: "대회 운영 상담 요청하기",
  },
  formatsTitle: "어떤 형태의 대회가 맞을까요?",
  formatsDescription: "기간, 목표, 결과물 수준에 따라 알맞은 형태가 다릅니다. 기관의 일정과 참여자에 맞춰 골라 드립니다.",
  formats: [
    {
      key: "contest",
      name: "AI 활용 경진대회",
      period: "약 1개월 (온라인 접수)",
      goal: "현장에서 AI로 문제를 해결한 실제 결과물을 겨룹니다.",
      output: "업무 자동화·프로토타입·워크플로우와 활용 보고서",
      points: "문제 정의, AI 활용 설계, 완성도, 확산 가능성",
      fit: "교직원·학생 등 구성원 전체 참여, 우수사례 발굴과 확산",
    },
    {
      key: "hackathon",
      name: "AI 해커톤",
      period: "24~48시간 또는 며칠간 집중",
      goal: "짧은 시간 안에 아이디어를 내고 핵심 기능을 구현합니다.",
      output: "핵심 기능만 갖춘 MVP와 아이디어 피칭",
      points: "창의성, 제한 시간 내 구현력, 팀워크, 발표 설득력",
      fit: "학생 동아리·신입생·사내 이벤트처럼 몰입형 행사",
    },
    {
      key: "capstone",
      name: "AI 캡스톤 디자인",
      period: "한 학기(3~4개월) 이상",
      goal: "전공 지식과 AI를 결합해 실제 과제를 끝까지 완성합니다.",
      output: "기획·설계·구현·테스트·문서화까지 갖춘 완성 결과물",
      points: "문제 정의 타당성, 구현 완성도, 지속 가능성, 실용성",
      fit: "학점 연계 교과, 기업 연계 프로젝트, 부트캠프 고급 과정",
    },
  ],
  formatLabels: { period: "기간", goal: "목표", output: "결과물", points: "평가 포인트", fit: "잘 맞는 경우" },
  serviceTitle: "더에이아이랩이 함께하는 일",
  services: [
    { title: "주제·규정 설계", body: "기관 상황에 맞는 트랙, 주제 가이드, 심사 기준, 시상·결격 규정을 만듭니다." },
    { title: "사전 특강", body: "참가 전 AI 활용 특강으로 누구나 결과물을 만들 수 있게 문턱을 낮춥니다." },
    { title: "주제 컨설팅·멘토링", body: "현실적인 과제 선별부터 중간 점검까지 전문 멘토가 함께합니다." },
    { title: "운영 플랫폼", body: "멘토 매칭, 온라인 제출, 트랙별 채점, 수상작 공개를 한 사이트에서 운영합니다." },
    { title: "공정한 심사", body: "항목별 확인 기준과 이해충돌 회피 규칙으로 심사를 진행하고 점수를 집계합니다." },
    { title: "사후 확산", body: "수상작 사례집과 공유회로 우수사례가 실제 업무와 수업으로 퍼지게 합니다." },
  ],
}

/** 2027 한국체육대학교 AI 활용 경진대회 (/challenge/knsu-2027) */
export const knsuChallenge = {
  // 숨김: 메뉴·목록·사이트맵·검색에서 뺐고, 주소를 아는 사람만 볼 수 있습니다. (2026 공모전 다음 대회로 준비)
  draft: true, // [확정 필요] 학교와 협의 후 일정·시상·주관부서·문의처 확정
  slug: "knsu-2027",
  host: "한국체육대학교",
  name: "2027 한국체육대학교 AI 활용 경진대회",
  shortName: "한국체대 AI 경진대회",
  hero: {
    eyebrow: "한국체육대학교 × 더에이아이랩",
    title: "2027 한국체육대학교\nAI 활용 경진대회",
    description: "업무·학업·훈련·캠퍼스 속에서 AI로 문제를 해결한 나만의 실전 사례를 겨뤄 보세요. 교직원과 학생 두 트랙으로 운영합니다.",
    primary: "체험 데모 보기",
    secondary: "일정 보기",
  },
  status: { label: "접수 예정", period: "2027. 1. 4.(월) ~ 1. 24.(일)" },
  card: { period: "접수 1. 4. ~ 1. 24.", target: "교직원 · 학생", prize: "총 상금 100만 원" },
  overviewTitle: "대회 개요",
  overview: [
    { label: "참가 대상", value: "본교 교직원, 학부·대학원 재학생" },
    { label: "참가 형태", value: "개인 또는 최대 4명 팀" },
    { label: "주제", value: "학업·행정·연구·훈련·캠퍼스 생활 속 실질적인 AI 활용사례" },
    { label: "접수 기간", value: "2027. 1. 4.(월) ~ 1. 24.(일), 온라인 제출" },
    { label: "지원", value: "6시간 비대면 특강, 주제 컨설팅, 중간 멘토링" },
    { label: "총 상금", value: "100만 원 (트랙별 50만 원)" },
  ],
  purpose:
    "교내 구성원의 AI 활용 역량을 넓히고, 현장에서 바로 쓸 수 있는 우수 활용사례를 찾아 학교 전체에 공유하기 위해 경진대회를 엽니다.",
  tracksTitle: "교직원·학생 두 트랙",
  tracksDescription: "트랙마다 따로 심사하고 따로 시상합니다. 팀원은 같은 트랙 안에서만 구성합니다.",
  tracks: [
    {
      key: "staff" as const,
      tag: "Track A",
      name: "교직원 트랙",
      target: "본교 교직원 (개인 또는 팀)",
      areas: ["행정·학사·연구지원 문서와 데이터 처리", "반복 업무 자동화", "안내·상담 보조", "안전·시설·행사 운영 효율화"],
      focus: "업무 적용성 · 시간 단축 · 규정과 보안 준수",
    },
    {
      key: "student" as const,
      tag: "Track B",
      name: "학생 트랙",
      target: "본교 학부·대학원 재학생 (개인 또는 팀)",
      areas: ["전공 학습·과제·논문 리서치", "운동·훈련·건강 관리 보조", "스포츠 콘텐츠·미디어 제작", "캠퍼스 문제 해결 프로젝트"],
      focus: "아이디어 창의성 · 문제 해결력 · 결과물 완성도",
    },
  ],
  supportTitle: "누구나 결과물을 만들 수 있도록",
  supportDescription: "AI를 처음 써 보는 분도 참가할 수 있게 특강, 주제 컨설팅, 중간 멘토링을 함께 운영합니다.",
  lecture: {
    title: "사전 특강 (비대면 6시간)",
    // [확정 필요] 시간대·플랫폼. 녹화본은 접수 기간 동안 다시 볼 수 있게 제공
    format: "실시간 비대면 2회 × 3시간, 녹화본 제공",
    sessions: [
      {
        date: "1. 5.(화) 14:00~17:00",
        title: "업무 자동화",
        topics: ["주요 AI 도구와 프롬프트 구조화", "업무 흐름을 워크플로우로 바꾸기", "문서·스프레드시트 자동화"],
      },
      {
        date: "1. 6.(수) 14:00~17:00",
        title: "AI 에이전트 입문",
        topics: ["AI 에이전트의 개념과 노코드 도구", "안내·상담 챗봇 만들어 보기", "개인정보·보안 기준과 결과물 정리"],
      },
    ],
  },
  mentoring: [
    {
      title: "주제 방향성 컨설팅",
      period: "접수 전 ~ 1. 8.(금)",
      body: "주제 가이드를 배포하고 소그룹·개별 상담으로 3주 안에 끝낼 수 있는 현실적인 과제와 범위를 함께 정합니다. 보안·개인정보 문제도 미리 점검합니다.",
    },
    {
      title: "중간 멘토링",
      period: "1. 12.(화) ~ 1. 16.(토)",
      body: "도구·워크플로우 선택, 프롬프트 개선, 결과물 정리, 비식별화·저작권 질문을 멘토와 1:1로 점검합니다. 멘토별 신청 인원은 제한합니다.",
    },
  ],
  mentoringNote: "멘토 신청 때 '현재 문제 · 시도한 것 · 핵심 질문'을 적어 주시면 짧은 시간에 더 깊이 도와드릴 수 있습니다.",
  scheduleTitle: "일정",
  schedule: [
    { key: "consult", label: "주제 컨설팅", date: "접수 전 ~ 1. 8.(금)", body: "주제 가이드 배포, 트랙별 주제·범위 상담" },
    { key: "submit", label: "온라인 접수", date: "1. 4.(월) ~ 1. 24.(일)", body: "참가신청서, 활용사례 보고서, 결과물·시연 자료 제출" },
    { key: "lecture", label: "사전 특강", date: "1. 5.(화) ~ 1. 6.(수)", body: "비대면 2회 × 3시간, 녹화본 제공" },
    { key: "mentoring", label: "중간 멘토링", date: "1. 12.(화) ~ 1. 16.(토)", body: "도구·프롬프트·결과물 정리, 보안·저작권 Q&A" },
    { key: "review", label: "심사", date: "1. 25.(월) ~ 1. 29.(금)", body: "사전 점검 → 트랙별 본심사 → 점수 집계·최종 심의 → 확정" },
    // [확정 필요] 발표일·시상식 일정
    { key: "award", label: "수상작 발표", date: "2. 2.(화) 예정", body: "누리집 공개, 수상자 개별 안내" },
    { key: "share", label: "시상식·우수사례 공유회", date: "2월 중", body: "시상과 함께 수상작 발표, 사례집 배포" },
  ],
  reviewSteps: [
    { date: "1. 25.(월)", title: "사전 점검", body: "접수 집계, 필수 서류·결격 여부 확인, 심사 자료 배포" },
    { date: "1. 26.(화) ~ 27.(수)", title: "트랙별 본심사", body: "보고서·결과물·시연 자료를 트랙별로 따로 채점" },
    { date: "1. 28.(목)", title: "집계·최종 심의", body: "점수 합산과 순위, 동점·시상 등급 심의" },
    { date: "1. 29.(금)", title: "확정", body: "수상작 확정과 내부 결재, 발표 준비" },
  ],
  submitTitle: "제출물",
  submissions: [
    { name: "참가신청서·동의서", detail: "참가신청서와 개인정보 수집·이용 동의서", required: true },
    { name: "AI 활용사례 보고서", detail: "활용 도구·모델, 해결한 문제, 적용 과정, 실제 성과", required: true },
    { name: "결과물", detail: "파일 또는 링크: 자동화 흐름, 프로토타입, 콘텐츠 등", required: true },
    { name: "시연 영상", detail: "3분 이내로 결과물이 작동하는 모습", required: false },
    { name: "보조 자료", detail: "전·후 비교 자료, 워크플로우·코드 캡처, 결과물 샘플", required: false },
  ],
  submitRequiredLabel: "필수 제출",
  submitOptionalLabel: "선택 제출",
  submitOptionalHint: "내면 심사에 도움이 됩니다",
  submitNote: "보고서에는 AI가 만든 부분과 직접 기획·검증·구현한 부분을 나눠 적어 주세요.",
  criteriaTitle: "심사 기준 (100점)",
  criteria: [
    { key: "problem", label: "문제 정의 및 현장 적합성", max: 30, desc: "실제 현장의 문제인가, 범위가 분명한가" },
    { key: "design", label: "AI 활용 역량 및 설계", max: 30, desc: "도구 선택과 프롬프트·워크플로우 설계가 적절한가, 결과를 검증했는가" },
    { key: "outcome", label: "결과물 완성도 및 활용 성과", max: 25, desc: "실제로 작동하는가, 시간 단축 등 성과가 확인되는가" },
    { key: "spread", label: "확산성 및 재현 가능성", max: 15, desc: "다른 부서·학생이 따라 할 수 있는가" },
  ],
  criteriaNote: "심사위원은 트랙별 중점 요소를 함께 봅니다. 교직원 트랙은 규정·보안 준수, 학생 트랙은 창의성을 더 꼼꼼히 확인합니다.",
  awardsTitle: "시상 (총 100만 원)",
  awards: [
    { grade: "대상", count: 1, prize: 200000 },
    { grade: "최우수상", count: 1, prize: 150000 },
    { grade: "우수상", count: 1, prize: 100000 },
    { grade: "장려상", count: 1, prize: 50000 },
  ],
  awardsNote: [
    "트랙별로 같은 규모(50만 원)로 시상하며, 모든 수상자에게 상장을 드립니다.",
    "학생 수상금은 장학금으로, 교직원 수상금은 교내 규정에 따라 지급합니다.", // [확정 필요] 교내 회계 기준
    "응모작이 적거나 기준에 미치지 못하면 해당 상을 주지 않을 수 있습니다.",
  ],
  rulesTitle: "꼭 지켜 주세요",
  rules: [
    {
      title: "개인정보·보안",
      body: "학사·인사·예산·민원 자료나 학생의 운동·건강 기록, 타인 촬영물은 비식별화한 뒤 사용하세요. 외부 AI에 민감정보를 넣은 사실이 확인되면 심사에서 제외합니다.",
    },
    {
      title: "저작권·AI 활용 투명성",
      body: "AI 생성 부분을 밝혀 적고, 제3자 권리를 침해하지 마세요. 기존 과제나 다른 대회 수상작의 중복 제출, 표절·대리 작성은 수상을 취소합니다.",
    },
    {
      title: "공정한 심사",
      body: "심사위원은 이해관계가 있는 작품을 심사하지 않습니다. 제출 링크는 열람 권한을 열어 두고, 영상이 재생되는지 미리 확인해 주세요.",
    },
    {
      title: "수상작 공유",
      body: "저작권은 참가자에게 있습니다. 수상작은 교내 공유와 홍보, 사례집에 비영리로 활용하는 데 동의한 것으로 봅니다. 제출물은 반환하지 않습니다.",
    },
  ],
  faqTitle: "자주 묻는 질문",
  faqs: [
    { q: "AI를 거의 써 본 적이 없어도 참가할 수 있나요?", a: "네. 1월 5~6일 비대면 특강(6시간)과 주제 컨설팅을 들으면 결과물을 만들 수 있게 준비되어 있습니다. 특강은 녹화본으로도 볼 수 있습니다." },
    { q: "코딩을 할 줄 알아야 하나요?", a: "아닙니다. 생성형 AI 도구와 문서·스프레드시트 자동화만으로 만든 사례도 똑같이 심사합니다. 실제로 쓰이고 성과가 확인되는지가 중요합니다." },
    { q: "교직원과 학생이 한 팀으로 나갈 수 있나요?", a: "트랙별로 따로 심사하므로 팀은 같은 트랙 구성원끼리 만들어 주세요." },
    { q: "이미 업무에 쓰고 있는 AI 활용 방식도 낼 수 있나요?", a: "네. 실제로 쓰고 있는 사례일수록 좋습니다. 다만 다른 대회에서 상을 받은 작품은 낼 수 없습니다." },
    { q: "한 사람이 여러 작품을 낼 수 있나요?", a: "한 사람(팀)당 한 작품을 원칙으로 합니다." }, // [확정 필요]
  ],
  // [확정 필요] 주관부서와 문의처
  contact: { owner: "한국체육대학교 [주관부서]", operator: "운영: 더에이아이랩", email: "[문의 메일]" },
  demoBand: {
    title: "참가부터 수상작 공개까지, 한 사이트에서",
    description: "참가자·멘토·심사위원 역할을 바꿔 가며 멘토 신청, 과제 제출, 채점, 수상작 공개 흐름을 직접 눌러 볼 수 있습니다.",
    cta: "체험 데모 열기",
  },
}

/** 체험 데모 (/challenge/knsu-2027/demo) */
export const knsuDemo = {
  title: "체험 데모",
  description: "예시 데이터로 움직이는 체험 화면입니다. 입력한 내용은 이 브라우저 화면에만 남고, 새로고침하면 처음 상태로 돌아갑니다.",
  roles: [
    { key: "participant", label: "참가자", hint: "주제 컨설팅·중간 멘토링을 신청하고, 과제를 임시저장·최종 제출할 수 있습니다." },
    { key: "mentor", label: "멘토", hint: "들어온 멘토링 신청을 수락하고 피드백을 남길 수 있습니다." },
    { key: "judge", label: "심사위원", hint: "트랙별로 제출작을 열어 항목별 점수와 심사평을 남길 수 있습니다." },
  ],
  stages: [
    { key: "open", label: "컨설팅·접수 (1.4~1.24)" },
    { key: "mentoring", label: "중간 멘토링 (1.12~1.16)" },
    { key: "review", label: "심사 (1.25~1.29)" },
    { key: "award", label: "수상작 발표" },
  ],
  tabs: [
    { key: "mentors", label: "멘토 매칭" },
    { key: "submit", label: "과제 제출" },
    { key: "review", label: "심사 워크스페이스" },
    { key: "showcase", label: "발표·쇼케이스" },
  ],
  requestKinds: [
    { key: "consulting", label: "주제 컨설팅" },
    { key: "mid", label: "중간 멘토링" },
  ],
  requestFields: { problem: "현재 문제", tried: "시도한 것", question: "핵심 질문" },
  submitChecks: [
    "개인정보·민감정보를 비식별화했거나 사용하지 않았습니다.",
    "AI가 만든 부분과 직접 만든 부분을 보고서에 나눠 적었습니다.",
    "다른 대회 수상작이 아니며, 제3자의 권리를 침해하지 않았습니다.",
  ],
  reviewingNotice: "심사가 진행 중입니다. 수상작은 2월 2일(화) 이곳에 공개합니다.",
  judges: ["심사위원 1", "심사위원 2", "심사위원 3"],
}

/* ───────────── 2026 한국체육대학교 AI 활용 사례 공모전 (/challenge/knsu-2026) ─────────────
 * 근거: 한국체육대학교 교육혁신원 「2026년 국립대학 육성사업 AI 활용 사례 공모전 추진 계획」(2026. 12.)
 * 계획서에는 월 단위 일정만 있어, 날짜는 모두 제안입니다. [확정 필요]
 */
export const knsu2026 = {
  draft: true, // [확정 필요] 세부 날짜, 시상식 장소, 문의 연락처, 개인정보 처리 위탁 문구
  slug: "knsu-2026",
  name: "2026 한국체육대학교 AI 활용 사례 공모전",
  shortName: "한국체대 AI 활용 사례 공모전",
  /** 신청·주제 컨설팅·멘토링 신청을 함께 받는 기간 (한국 시간) */
  applyStart: "2027-01-04T00:00:00+09:00",
  applyEnd: "2027-01-17T23:59:59+09:00",
  /** 작품 제출 기간 (한국 시간) */
  submitStart: "2027-01-18T00:00:00+09:00",
  submitEnd: "2027-01-24T23:59:59+09:00",
  /** 만족도 조사 기간 (한국 시간) */
  surveyStart: "2027-02-01T00:00:00+09:00",
  surveyEnd: "2027-02-12T23:59:59+09:00",
  hero: {
    eyebrow: "한국체육대학교 교육혁신원 · 2026년 국립대학 육성사업",
    title: "2026 한국체육대학교\nAI 활용 사례 공모전",
    description: "수업과 대학 생활 속에서 AI를 활용한 나만의 사례를 들려주세요. 재학생과 교원 두 트랙으로 운영합니다.",
    apply: "참가 신청하기",
  },
  /** 학교 휘장. 학교 로고 규정집의 원본에서 뽑았습니다. [확정 필요] 사이트 사용 허락 */
  emblem: "/images/knsu-emblem.svg",
  // 인쇄물에도 쓸 수 있게 파일로 둡니다. 주소를 바꾸면 QR도 다시 만들어야 합니다.
  qr: { src: "/images/qr-knsu-2026.svg", alt: "공모전 안내 페이지로 가는 QR코드", caption: "공모전 페이지 QR" },
  card: { label: "신청 1. 4. 시작", period: "신청 1. 4. ~ 1. 17.", target: "재학생 · 교원 (개인)", prize: "트랙별 본상 10명 내외 · 참가상" },
  /** 관리자가 발표하면 첫 화면 바로 아래에 나옵니다. */
  winnersTitle: "수상작",
  winnersDescription: "함께해 주신 모든 분께 감사드립니다. 참가상을 포함한 본인의 결과는 '내 신청 확인'에서 볼 수 있습니다.",
  casebook: { label: "우수작 사례집 내려받기" },
  spread: {
    title: "적용 현황",
    status: { review: "검토 중", trial: "시범 적용", done: "적용 완료" },
  },
  photos: {
    title: "시상식",
    description: "2월 16일에 열린 시상식 모습입니다.",
    alt: "시상식 사진",
    takedown: "사진을 내리고 싶으시면 연락해 주세요.",
    close: "닫기",
    prev: "이전 사진",
    next: "다음 사진",
  },
  overviewTitle: "공모 개요",
  purpose: "교내 구성원의 AI 활용 역량을 넓히고, 현장에서 바로 쓸 수 있는 우수 활용 사례를 찾아 학교 전체에 공유합니다.",
  overview: [
    { label: "참가 대상", value: "본교 재학생(학부·대학원), 교원" },
    { label: "참가 형태", value: "개인 참가 (팀 참가 없음)" },
    { label: "참가 신청", value: "2027. 1. 4.(월) ~ 1. 17.(일)" },
    { label: "작품 제출", value: "2027. 1. 18.(월) ~ 1. 24.(일)" },
    { label: "결과 발표", value: "2027. 2. 3.(수)" },
    { label: "시상식", value: "2027. 2. 16.(화), 오프라인" },
  ],
  tracksTitle: "재학생·교원 두 트랙",
  tracksDescription: "트랙마다 따로 심사하고 따로 시상합니다.",
  tracks: [
    {
      key: "student" as const,
      tag: "Track A",
      name: "재학생",
      target: "학부·대학원 재학생 (휴학생·초과 학기생 제외)",
      topics: [{ who: "재학생", items: ["AI를 활용한 학과 소개·홍보", "AI를 활용한 대학 생활 소개"] }],
    },
    {
      key: "staff" as const,
      tag: "Track B",
      name: "교원",
      target: "본교 교원",
      topics: [
        { who: "교원", items: ["AI를 활용한 수업 설계와 교수학습 혁신 사례", "AI 활용 수업 콘텐츠 제작, 교육자료(앱 등) 개발 사례"] },
      ],
    },
  ],
  supportTitle: "준비하는 동안 멘토가 함께합니다",
  supportDescription: "참가 신청을 마치면 '내 신청 확인'에서 바로 이용할 수 있습니다.",
  support: [
    {
      key: "topic" as const,
      title: "주제 컨설팅",
      period: "1. 4.(월) ~ 1. 17.(일)",
      format: "글로 묻고 답하기 · 신청자 누구나",
      body: "생각하는 주제를 글로 올리면 멘토가 회신을 달아 드립니다. 글과 회신은 본인과 운영진만 볼 수 있습니다.",
    },
    {
      key: "live" as const,
      title: "온라인 라이브 멘토링",
      period: "1. 20.(수) 14:00 ~ 16:00",
      format: "실시간 온라인 2시간 · 10명 선발",
      body: "1월 17일까지 따로 신청을 받아 10명을 선발하고, 1월 18일에 결과를 알려 드립니다. 결과물 방향과 도구 활용을 멘토와 함께 점검합니다.",
    },
  ],
  mentorsTitle: "멘토",
  mentors: [
    { name: "이OO 부대표", title: "업무 자동화 컨설턴트 · 더에이아이랩(주)", photo: "/images/mentors/knsu-2026-automation.webp" },
    { name: "권OO 멘토", title: "AI 에이전트 개발자 · 서울대 컴퓨터공학과", photo: "/images/mentors/knsu-2026-agent.webp" },
    { name: "이OO 멘토", title: "데이터 분석가 · 서울대 산업공학 박사 수료", photo: "/images/mentors/knsu-2026-data.webp" },
  ],
  scheduleTitle: "일정",
  schedule: [
    { key: "notice", label: "홍보", date: "12. 30.(수) ~", body: "공문·문자 안내, 안내 페이지 공개" },
    { key: "apply", label: "참가 신청", date: "1. 4.(월) ~ 1. 17.(일)", body: "온라인 신청, 주제 컨설팅과 멘토링 신청 접수" },
    { key: "live", label: "라이브 멘토링", date: "1. 20.(수) 14:00", body: "선발된 10명과 온라인으로 2시간 진행" },
    { key: "submit", label: "작품 제출", date: "1. 18.(월) ~ 1. 24.(일)", body: "트랙별로 보고서와 결과물 온라인 제출" },
    { key: "review", label: "심사", date: "1. 25.(월) ~ 1. 29.(금)", body: "사전 점검, 트랙별 심사, 집계·심의, 확정" },
    { key: "survey", label: "만족도 조사", date: "2. 1.(월) ~ 2. 12.(금)", body: "온라인 설문. 참여해야 마일리지가 지급됩니다" },
    { key: "result", label: "결과 발표", date: "2. 3.(수)", body: "트랙별 수상작 공개, 수상자 개별 안내" },
    { key: "award", label: "시상식", date: "2. 16.(화)", body: "오프라인 시상. 2월 18일에 사진을 올립니다" },
    { key: "spread", label: "우수작 전파", date: "2. 19.(금) ~", body: "사례집 공개, 부서·수업 적용 현황 공유" },
  ],
  scheduleNote: "진행 상황에 따라 일정이 바뀔 수 있습니다.",
  reviewTitle: "심사 진행",
  reviewSteps: [
    { date: "1. 25.(월)", title: "사전 점검", body: "필수 제출물과 결격 여부 확인, 심사 자료 배포" },
    { date: "1. 26.(화) ~ 27.(수)", title: "트랙별 심사", body: "보고서와 결과물을 심사 기준에 따라 채점" },
    { date: "1. 28.(목)", title: "집계·심의", body: "점수 평균과 순위 산출, 동점·시상 등급 심의" },
    { date: "1. 29.(금)", title: "확정", body: "수상작 확정과 내부 결재, 발표 준비" },
  ],
  submitTitle: "제출물",
  submitDescription: "1월 18일부터 '내 신청 확인'에서 트랙별로 제출합니다.",
  requiredLabel: "필수",
  optionalLabel: "선택",
  submissions: [
    { name: "AI 활용 사례 보고서", detail: "활용한 도구, 해결한 문제, 만든 과정, 실제 효과", required: true },
    { name: "결과물", detail: "파일 또는 링크: 영상, 콘텐츠, 앱, 자동화 흐름 등", required: true },
    { name: "시연 영상", detail: "3분 이내, 링크로 제출", required: false },
    { name: "보조 자료", detail: "전·후 비교 자료, 화면 캡처, 결과물 샘플", required: false },
  ],
  submitNote: "보고서에는 AI가 만든 부분과 직접 기획·검증한 부분을 나눠 적어 주세요. 심사위원에게 참가자가 드러나지 않도록 보고서, 영상, 파일 이름에 이름·소속·학번을 적지 마세요. 학과 소개 작품에 나오는 학과 이름은 괜찮습니다.",
  criteriaTitle: "심사 기준 (100점)",
  criteria: [
    { key: "creativity", label: "창의성·독창성", max: 30, desc: "문제의식, 접근 방식의 참신성" },
    { key: "effect", label: "AI 활용의 적절성·효과", max: 30, desc: "도구·방식의 적절성, 실제 효과와 개선 정도" },
    { key: "ethics", label: "윤리·보안·저작권", max: 20, desc: "개인정보·연구윤리·저작권 준수, AI 사용 공개" },
    { key: "spread", label: "결과물 완성도 및 확산 가능성", max: 20, desc: "완성도 및 확산 가능성" },
  ],
  awardsTitle: "시상 규모",
  awardsHead: { grade: "구분", prize: "시상", note: "비고" },
  /** 학교 최종 확정안(2026-12-31) 기준 */
  awards: [
    {
      track: "student" as const,
      title: "트랙 A (재학생만 참여 가능, 휴학생 및 초과 학기생 제외)",
      countHead: "학생(재학생)",
      rows: [
        { grade: "대상", count: "1명", prize: "100만 원 상당의 상품" },
        { grade: "최우수상", count: "2명", prize: "60만 원 상당의 상품" },
        { grade: "우수상", count: "3명", prize: "30만 원 상당의 상품" },
        { grade: "장려상", count: "4명", prize: "20만 원 상당의 상품" },
      ],
      mainNote: "총장 명의 상장 발급, 학생역량관리시스템(천마온) 비교과 마일리지 1,000점 지급 (만족도 조사 필수)",
      joinNote: "비교과 마일리지 500점 지급 (만족도 조사 필수)",
    },
    {
      track: "staff" as const,
      title: "트랙 B (교원)",
      countHead: "교원",
      rows: [
        { grade: "대상", count: "1명", prize: "50만 원 상당의 상품" },
        { grade: "최우수상", count: "2명", prize: "30만 원 상당의 상품" },
        { grade: "우수상", count: "3명", prize: "20만 원 상당의 상품" },
        { grade: "장려상", count: "4명", prize: "10만 원 상당의 상품" },
      ],
      mainNote: "포털 생성형 AI 플랫폼 5,000크레딧 지급",
      joinNote: null,
    },
  ],
  joinAward: { grade: "참가상", count: "최종 결과물 제출 전원 (본상 수상자 제외)", prize: "5만 원 상당의 상품" },
  awardsNote: [
    "금액은 1명당 기준입니다.",
    "심사 점수 평균이 60점 미만인 작품은 본상에서 제외합니다.",
    "본상은 트랙별 10명 내외이며, 참여 규모(인원)에 따라 시상 규모를 조정할 수 있습니다.",
    "시상은 기타소득세를 공제하고 지급합니다.",
    "세금 처리에 필요한 정보는 이 사이트에서 받지 않으며, 수상자에게 학교가 직접 안내합니다.",
  ],
  surveyTitle: "만족도 조사",
  surveyDescription: "2월 1일부터 12일까지 '내 신청 확인'에서 참여할 수 있습니다. 답변은 이름과 연결하지 않고 저장합니다.",
  surveyToggle: "문항 미리 보기",
  surveyNote: "이번 공모전에는 강의가 없어, 취소선을 그은 문항은 응답받지 않습니다.",
  surveyScale: "매우 만족 · 만족 · 보통 · 불만족 · 매우 불만족",
  survey: {
    basic: [
      { q: "소속은 무엇입니까?", options: ["교원", "학생"] },
      { q: "성별은 무엇입니까?", options: ["남", "여"] },
      { q: "귀하는 어떤 경로를 통해 프로그램을 알게 되었습니까?", options: ["공문·문자", "학교 홈페이지", "교수·부서 안내", "지인 추천", "기타"] },
      { q: "귀하는 동 프로그램에 대해 들어본 적이 있거나 참여한 적이 있습니까?", options: ["예", "아니오"] },
    ],
    rating: [
      { q: "귀하께서 참여하신 프로그램의 운영 및 편의성에 대해 대체적으로 만족하십니까?", off: false },
      { q: "프로그램에 대해 전반적으로 만족하십니까?", off: false },
      { q: "프로그램의 내용 및 수준에 대해 대체적으로 만족하십니까?", off: false },
      { q: "프로그램의 운영 시간에 대해 대체적으로 만족하십니까?", off: false },
      { q: "프로그램 담당 강사의 준비, 운영 방법에 대체적으로 만족하십니까?", off: true },
      { q: "프로그램 운영 시설(온라인 강의실)에 대해 대체적으로 만족하십니까?", off: true },
      { q: "프로그램이 나의 생활에 도움이 되었습니까?", off: false },
      { q: "다른 사람에게 이 프로그램을 추천하고 싶습니까?", off: false },
      { q: "다른 프로그램에도 참여하고 싶습니까?", off: false },
    ],
    open: [
      "프로그램에서 가장 개선이 필요한 사항은 무엇이라고 생각하십니까?",
      "프로그램에 참여하고 나서 느낀 점을 자유롭게 적어 주시기 바랍니다.",
      "추후 생성형 AI 교육프로그램에서 다루었으면 하는 주제가 있으면 적어 주세요.",
    ],
  },
  rulesTitle: "꼭 지켜 주세요",
  rules: [
    { title: "개인정보·보안", body: "학사·인사·민원 자료, 운동·건강 기록, 다른 사람이 나온 촬영물은 비식별화하거나 동의를 받은 뒤 사용하세요. 외부 AI에 민감정보를 넣은 사실이 확인되면 심사에서 제외합니다." },
    { title: "저작권·AI 사용 공개", body: "AI로 만든 부분을 밝혀 적고, 다른 사람의 권리를 침해하지 마세요. 다른 대회 수상작의 중복 제출, 표절·대리 작성은 수상을 취소합니다." },
    { title: "공정한 심사", body: "심사위원에게는 이름·소속·학번을 가리고 접수번호만 보여 줍니다. 심사위원은 이해관계가 있는 작품을 심사하지 않습니다. 제출한 링크는 열람 권한을 열어 두고, 영상이 재생되는지 미리 확인해 주세요." },
    { title: "수상작 활용", body: "저작권은 참가자에게 있습니다. 수상작은 교내 공유와 홍보, 사례집에 비영리로 활용합니다." },
  ],
  faqTitle: "자주 묻는 질문",
  faqs: [
    { q: "AI를 거의 써 본 적이 없어도 참가할 수 있나요?", a: "네. 참가 신청 후 주제 컨설팅에 생각을 올리면 멘토가 회신해 드립니다. 라이브 멘토링도 따로 신청할 수 있습니다." },
    { q: "코딩을 할 줄 알아야 하나요?", a: "아닙니다. 생성형 AI 도구로 만든 영상, 글, 이미지, 문서 자동화 사례도 똑같이 심사합니다." },
    { q: "친구나 동료와 함께 나갈 수 있나요?", a: "이번 공모전은 개인으로만 참가할 수 있습니다." },
    { q: "대학원생도 참가할 수 있나요?", a: "네. 재학 중인 대학원생은 트랙 A로 신청하세요. 휴학생과 초과 학기생은 참가할 수 없습니다." },
    { q: "주제 컨설팅을 받지 않아도 작품을 낼 수 있나요?", a: "네. 주제 컨설팅과 멘토링은 선택이며, 심사 점수에 영향을 주지 않습니다." },
    { q: "심사 점수를 알 수 있나요?", a: "점수는 공개하지 않고 수상 여부만 안내합니다." },
    { q: "접수번호를 잊어버렸어요.", a: "아래 문의처로 연락해 주세요. 본인 확인 후 다시 알려 드립니다." },
  ],
  contactOwner: "주최: 한국체육대학교 교육혁신원",
  contactOperator: "운영: 더에이아이랩",
}

/** 공모전 참가 신청·내 신청 화면 */
export const knsu2026Form = {
  apply: {
    title: "참가 신청",
    description: "개인으로만 신청할 수 있고, 한 사람당 한 번 신청합니다.",
    trackLegend: "참가 트랙",
    fields: {
      name: "이름",
      studentNo: "학번",
      studentDept: "학과",
      studentDeptHint: "예: 체육학과, 대학원 ○○전공",
      staffDept: "소속",
      staffDeptHint: "예: ○○학과",
      phone: "연락처",
      phoneHint: "예: 010-1234-5678",
    },
    submit: "신청하기",
    pending: "신청하는 중",
    consentTitle: "개인정보 동의",
    consentMore: "자세히 보기",
    consentLess: "접기",
    // [확정 필요] 학교 개인정보 보호 담당 부서의 검토
    // summary는 늘 보이고 details는 펼쳐야 보입니다. 수집 목적·항목·보관 기간·거부할 권리와 이름 공개 사실은 summary에서 빼지 않습니다.
    consents: [
      {
        key: "privacy",
        required: true,
        label: "개인정보 수집·이용에 동의합니다.",
        summary: "이름·학번·학과(교원은 소속)·연락처를 받고, 결과보고서 최종 제출 후 1주일 안에 파기합니다.",
        details: [
          "수집 목적: 참가 접수와 본인 확인, 컨설팅·멘토링, 심사, 결과 안내와 발표, 시상, 만족도 조사 참여 확인과 마일리지 지급",
          "수집 항목: 트랙 A는 이름·학번·학과·연락처, 트랙 B는 이름·소속·연락처",
          "수상자 공개: 본상을 받으면 소속, 이름, 작품 제목과 소개를 공모전 사이트와 학교 홍보물에 공개합니다. 아래 보관 기간이 끝나면 사이트에서 소속을 지우고 이름은 일부를 가리며, 작품 제목과 소개는 남깁니다.",
          "우수작 사례집: 수상작을 모은 사례집(PDF)에는 소속과 이름을 적고, 보관 기간이 끝난 뒤에도 그대로 공개합니다. 작품 파일은 수상자에게 확인을 받은 경우에만 싣습니다.",
          "보관 기간: 사업 결과보고서를 최종 제출한 날부터 1주일 안에 파기합니다. 시상과 회계 증빙은 학교가 관련 법령과 내부 규정에 따라 따로 보관합니다.",
          "동의하지 않을 수 있으나, 이 경우 참가 신청을 할 수 없습니다.",
        ],
      },
      {
        key: "entrust",
        required: true,
        label: "개인정보 처리 위탁에 동의합니다.",
        summary: "더에이아이랩이 공모전 운영을 맡습니다.",
        details: [
          "맡기는 곳: 한국체육대학교 교육혁신원",
          "맡는 곳: 더에이아이랩",
          "맡기는 일: 공모전 플랫폼 운영, 참가 접수와 자료 관리, 컨설팅·멘토링 운영",
          "보관 기간: 사업 결과보고서를 최종 제출한 날부터 1주일 안에 파기합니다.",
        ],
      },
      {
        key: "photo",
        required: false,
        label: "시상식 사진 촬영과 공개에 동의합니다.",
        summary: "동의하지 않아도 참가와 시상에 불이익이 없습니다.",
        details: ["시상식에서 찍은 사진을 공모전 사이트와 학교 홍보물에 싣습니다. 사진 설명에 이름은 적지 않습니다.", "개인정보 보관 기간이 끝난 뒤에도 계속 공개하며, 요청하시면 사이트에서 내립니다."],
      },
    ],
    success: {
      title: "신청이 접수되었습니다",
      body: "접수번호는 다시 보여 드리지 않습니다. 꼭 적어 두거나 화면을 저장해 주세요. 주제 컨설팅, 멘토링 신청, 작품 제출에 모두 필요합니다.",
      copy: "접수번호 복사",
      copied: "복사했습니다",
      next: "주제 컨설팅·멘토링 신청하러 가기",
    },
    after: { title: "참가 신청이 마감되었습니다", body: "이미 신청하신 분은 '내 신청 확인'에서 진행 상황을 볼 수 있습니다." },
    back: "공모전 안내 보기",
  },
  my: {
    title: "내 신청 확인",
    description: "접수번호와 연락처를 입력하면 신청 내역을 보고, 주제 컨설팅과 멘토링 신청, 작품 제출, 만족도 조사, 결과 확인을 할 수 있습니다.",
    menuTitle: "내 신청 메뉴",
    guideTitle: "조회하면 이 화면에서 할 수 있는 일",
    guide: [
      { key: "topic", label: "주제 컨설팅", period: "1. 4.(월) ~ 1. 17.(일)", body: "주제를 올리고 멘토의 회신을 받습니다." },
      { key: "live", label: "라이브 멘토링", period: "신청 1. 4.(월) ~ 1. 17.(일)", body: "신청하고 선발 결과를 확인합니다." },
      { key: "submit", label: "작품 제출", period: "1. 18.(월) ~ 1. 24.(일)", body: "보고서와 결과물을 올립니다." },
      { key: "survey", label: "만족도 조사", period: "2. 1.(월) ~ 2. 12.(금)", body: "조사에 참여합니다. 작품을 낸 재학생은 참여해야 비교과 마일리지를 받습니다." },
    ],
    /** 메뉴 옆에 보이는 짧은 상태 */
    status: {
      announced: "결과 발표",
      replied: "회신 도착",
      waiting: "회신 대기",
      closed: "마감",
      live: { applied: "신청 완료", selected: "선발", declined: "미선발" },
      fix: "보완 필요",
      submitted: "제출 완료",
      submit: { before: "1. 18. 시작", open: "제출 전", after: "마감" },
      surveyed: "참여 완료",
      survey: { before: "2. 1. 시작", open: "참여 전", after: "마감" },
    },
    info: "신청 내역",
    noReceipt: "아직 접수번호가 없으신가요?",
    receipt: "접수번호",
    receiptHint: "예: A-1B2C-3D4E",
    lookup: "확인하기",
    pending: "확인하는 중",
    logout: "다른 신청 확인",
    topicTitle: "주제 컨설팅",
    topicBody: "생각하는 주제를 올리면 멘토가 회신을 달아 드립니다. 5개까지 올릴 수 있습니다.",
    topicFields: { title: "주제", body: "내용", bodyHint: "지금 불편한 점, 써 보고 싶은 AI 도구, 만들고 싶은 결과물을 적어 주세요. 개인정보는 넣지 마세요." },
    topicSubmit: "주제 올리기",
    topicEmpty: "아직 올린 주제가 없습니다.",
    topicWaiting: "회신을 기다리고 있습니다",
    topicReplied: "회신 완료",
    topicClosed: "주제 컨설팅 접수가 끝났습니다. 받은 회신은 계속 볼 수 있습니다.",
    liveTitle: "온라인 라이브 멘토링",
    liveBody: "1월 20일(수) 14:00~16:00에 진행합니다. 신청자 가운데 10명을 선발하고, 1월 18일(월)에 이곳에서 결과를 알려 드립니다.",
    liveQuestion: "멘토에게 묻고 싶은 것",
    liveSubmit: "멘토링 신청하기",
    liveClosed: "멘토링 신청이 끝났습니다.",
    liveStatus: {
      applied: "신청했습니다. 1월 18일(월)에 결과를 확인해 주세요.",
      selected: "선발되었습니다. 접속 주소는 신청하신 연락처로 알려 드립니다.",
      declined: "이번에는 선발되지 않았습니다. 주제 컨설팅에서 받은 회신은 계속 볼 수 있습니다.",
    },
    submitTitle: "작품 제출",
    submitBody: "1월 18일(월)부터 1월 24일(일)까지 이 화면에서 제출합니다.",
  },
  submit: {
    open: "1월 24일(일) 23:59까지 제출하고, 마감 전에는 몇 번이든 고쳐 낼 수 있습니다. 마지막에 제출한 내용으로 심사합니다.",
    closed: "작품 제출이 마감되었습니다.",
    anonymous: "이름을 가리고 심사합니다. 보고서, 영상, 파일 이름에 이름·소속·학번을 적지 마세요. 학과 소개 작품에 나오는 학과 이름은 괜찮습니다.",
    fixTitle: "보완이 필요합니다",
    fix: "아래 내용을 고쳐 다시 제출해 주세요.",
    none: "제출한 작품이 없습니다.",
    done: "제출 완료",
    title: "작품 제목",
    topic: "응모 주제",
    topicHint: "주제 선택",
    summary: "작품 소개",
    summaryHint: "무엇을 왜 만들었고 어떤 효과가 있었는지 두세 문장으로 적어 주세요. (300자 이내)",
    files: {
      report: { label: "AI 활용 사례 보고서", required: true, hint: "PDF, 한글, Word 파일 1개 · 50MB 이하. 더 크면 그림 용량을 줄여 주세요. 활용한 도구, 해결한 문제, 만든 과정, 실제 효과를 적고 AI가 만든 부분과 직접 한 부분을 나눠 주세요." },
      result: { label: "결과물", required: true, hint: "파일 3개까지, 하나에 50MB 이하. 더 큰 영상이나 앱은 아래에 링크로 내 주세요. 파일과 링크 가운데 하나는 꼭 필요합니다." },
      extra: { label: "보조 자료", required: false, hint: "전·후 비교 자료, 화면 캡처 등 3개까지 · 하나에 50MB 이하" },
    },
    choose: "파일 선택",
    remove: "빼기",
    resultUrl: "결과물 링크",
    videoUrl: "시연 영상 링크 (선택, 3분 이내)",
    urlHint: "https://",
    linkNote: "링크는 로그인하지 않아도 열리게 해 주세요. 심사가 끝날 때까지 지우지 마세요.",
    pledge: "AI가 만든 부분을 보고서에 밝혔고, 이름·소속·학번을 적지 않았으며, 개인정보와 다른 사람의 저작권을 침해하지 않은 본인의 작품이며, 다른 대회에서 수상한 적이 없습니다.",
    submit: "작품 제출하기",
    resubmit: "고쳐서 다시 제출하기",
    pending: "제출하는 중",
    success: "작품을 제출했습니다. 내용을 고치면 다시 제출해야 반영됩니다.",
  },
  /** 공모전 화면끼리 오가는 메뉴 */
  nav: { label: "공모전 메뉴", back: "공모 안내로 돌아가기" },
  /** 신청을 시작하기 전(1월 4일 0시까지) 누구나 써 볼 수 있는 시험 운영. 시작하면 저절로 사라집니다. */
  trial: {
    title: "지금은 시험 운영 중입니다. 실제 참가 신청은 1월 4일(월)에 시작합니다.",
    notes: [
      "참가 신청부터 주제 컨설팅, 멘토링 신청, 작품 제출, 만족도 조사까지 누구나 미리 써 볼 수 있습니다.",
      "실제 이름, 학번, 연락처 대신 시험용 내용을 넣어 주세요. 지금 넣은 신청은 시작 전에 모두 지웁니다.",
      "공모전에 참가하시려면 1월 4일 이후에 다시 신청해 주세요.",
    ],
    review: "심사위원이 쓰는 심사 화면 열어 보기",
    applied: "시험 신청입니다. 실제 참가 신청이 아니며, 1월 4일 전에 지웁니다.",
    survey: "잘 작동합니다. 시험 운영 중이라 답변은 저장하지 않았습니다.",
  },
  survey: {
    title: "만족도 조사",
    before: "2월 1일(월)부터 2월 12일(금)까지 이 화면에서 참여할 수 있습니다.",
    open: "2월 12일(금)까지 한 번 참여할 수 있습니다. 참여 여부만 신청 정보에 남기고, 답변은 이름과 연결하지 않고 따로 저장합니다.",
    mileage: "작품을 낸 재학생은 만족도 조사에 참여해야 비교과 마일리지를 받습니다.",
    closed: "만족도 조사가 끝났습니다.",
    done: "만족도 조사에 참여했습니다. 감사합니다.",
    scale: ["매우 만족", "만족", "보통", "불만족", "매우 불만족"],
    openHint: "선택 문항입니다. 이름이나 연락처는 적지 마세요.",
    submit: "답변 제출하기",
    submitNote: "제출한 뒤에는 고칠 수 없습니다.",
  },
  result: {
    title: "심사 결과",
    main: (award: string) => `축하합니다! ${award}을 받으셨습니다.`,
    mainBody: "시상식은 2월 16일(화)에 오프라인으로 진행합니다. 시간과 장소, 세금 처리에 필요한 정보는 학교가 신청하신 연락처로 직접 안내합니다. 이 사이트에서는 주민등록번호를 받지 않습니다.",
    join: "참가상을 받으셨습니다. 작품을 내 주셔서 감사합니다.",
    joinBody: "상품을 받는 방법은 학교가 신청하신 연락처로 직접 안내합니다.",
    none: "시상 대상 작품이 없습니다. 궁금한 점은 공모전 안내 페이지의 문의처로 연락해 주세요.",
  },
  /** 심사위원 화면 (/challenge/knsu-2026/review). 어디에도 링크하지 않고 접속 코드와 함께 주소를 알려 드립니다. */
  review: {
    title: "작품 심사",
    description: "운영진에게 받은 접속 코드로 들어와 주세요.",
    code: "접속 코드",
    codeHint: "예: J-1A2B-3C4D-5E6F",
    enter: "들어가기",
    logout: "나가기",
    pledgeTitle: "심사 전 서약",
    // [확정 필요] 학교가 정한 서약 문구가 있으면 바꿉니다.
    pledges: [
      "심사하며 알게 된 작품 내용과 점수를 다른 사람에게 알리지 않습니다.",
      "가족, 지도 학생, 같은 부서 동료처럼 이해관계가 있는 작품은 '심사 제외'로 표시합니다.",
      "작품 파일을 외부 AI 서비스에 올리지 않고, 심사가 끝나면 내려받은 파일을 지웁니다.",
    ],
    pledgeAgree: "위 내용을 확인했고 지키겠습니다.",
    pledgeSubmit: "서약하고 심사 시작",
    empty: "아직 심사할 작품이 없습니다. 사전 점검이 끝나면 이곳에 나타납니다.",
    guide: "작품을 하나씩 열어 채점하고 저장해 주세요. 저장한 점수는 최종 제출 전까지 고칠 수 있습니다.",
    recuse: "심사 제외 (이해관계가 있는 작품)",
    comment: "심사 의견 (선택)",
    save: "저장",
    submit: "채점 최종 제출",
    submitNote: "최종 제출하면 점수를 고칠 수 없습니다. 고쳐야 하면 운영진에게 알려 주세요.",
    submitted: "채점을 제출했습니다. 수고해 주셔서 감사합니다.",
    trial: {
      title: "시험용으로 들어가기",
      body: "접속 코드 없이 예시 작품으로 서약, 채점, 최종 제출까지 해 볼 수 있습니다. 점수는 저장하지 않으며, 나가면 처음부터 다시 할 수 있습니다.",
      enter: "심사 화면 열기",
      submitted: "최종 제출까지 확인했습니다. 시험용이라 점수는 저장하지 않았습니다.",
      noFile: "예시 작품이라 파일이 없습니다. 실제 심사에서는 파일을 내려받습니다.",
    },
  },
}

/** AI 챌린지 상담 (/challenge/consult) */
export const challengeConsult = {
  hero: {
    eyebrow: "대회 운영 상담",
    title: "우리 기관에 맞는 AI 대회를\n함께 설계해 드립니다",
    description: "대상과 일정, 원하는 결과물을 알려 주시면 대회 형태, 특강·멘토링, 심사·시상 운영안과 견적을 제안해 드립니다.",
  },
  steps: [
    { title: "상담 요청", body: "대상과 일정, 관심 있는 대회 형태를 알려 주세요." },
    { title: "담당자 연락", body: "1영업일 안에 전화나 메일로 연락드립니다." },
    { title: "운영안 제안", body: "트랙, 일정, 특강·멘토링, 심사 기준, 견적을 정리해 보내 드립니다." },
    { title: "대회 운영", body: "공고부터 접수·심사·시상, 사례 공유까지 함께 운영합니다." },
  ],
  formatsLegend: "관심 있는 대회 형태",
  formatsHint: "여러 개 고를 수 있습니다. 정하지 않으셨으면 '아직 정하지 않음'을 골라 주세요.",
  clientTypeLegend: "기관 유형",
  fields: {
    organization: { label: "기관명", placeholder: "예: ○○대학교, ○○주식회사" },
    department: { label: "소속 부서", placeholder: "예: 교육혁신센터, 인재개발팀" },
    name: { label: "담당자명" },
    phone: { label: "연락처", placeholder: "010-0000-0000" },
    email: { label: "이메일" },
    headcount: { label: "예상 참가 규모", placeholder: "예: 교직원 50명 + 학생 200명" },
    preferredTiming: { label: "운영 희망 시기", placeholder: "예: 2027년 1월, 여름방학" },
    message: {
      label: "문의 내용",
      placeholder: "참가 대상, 예산·상금 규모, 원하는 결과물(보고서·프로토타입 등), 특강·멘토링 필요 여부를 자유롭게 적어 주세요.",
    },
  },
  consent: "상담을 위한 개인정보 수집·이용에 동의합니다. 수집 항목: 기관명, 담당자명, 연락처, 이메일 / 보유 기간: 상담 완료 후 1년.",
  submit: "대회 운영 상담 요청하기",
  pending: "접수 중...",
  direct: "직접 연락하기",
  stepsTitle: "진행 절차",
  success: {
    title: "대회 운영 상담 요청이 접수되었습니다",
    body: "담당자가 1영업일 안에 연락드리겠습니다. 그동안 진행 중인 대회와 체험 데모를 둘러보세요.",
    cta: "챌린지 홈으로",
  },
}

/* ───────────── 이노 에듀-포텐 (/challenge/edu-poten) ─────────────
 * 근거: 한국체육대학교 교육혁신원 「이노 에듀-포텐(Edu-Poten)」 사업계획, 기존 학습 노하우·창의 프로젝트 공모전 추진 계획
 * 준비 중: 챌린지 홈과 메뉴에는 보이지만, 확정 전이라 사이트맵에 넣지 않고 검색에서 뺍니다. 세부 예산·과목 코드·성과 목표는 학교 내부 정보라 적지 않습니다.
 * 2026-12-30 확정: 2027년 1~2월 안에 결과보고까지 종료, 트랙별 시상 350만 원씩, 상금은 학교 장학금으로 지급. 주제 컨설팅과 전문가 멘토링(사업계획의 Mid-check, 신청받아 선발)을 함께 운영.
 * [확정 필요] 세부 날짜, 상금 배분, 트랙 3의 참가 형태·심사 기준·제출물·마일리지, 여러 트랙 지원 규칙, 멘토링 선발 인원, 행사 장소
 */
export const eduPoten = {
  draft: true,
  slug: "edu-poten",
  /**
   * 학교가 일정·트랙 3 규칙·동의 문구를 확정하면 true로 바꿉니다.
   * false인 동안에는 신청 시작일이 되어도 신청이 열리지 않습니다. (시험 운영은 따로 열립니다)
   */
  confirmed: false,
  /** 시험 운영이 끝나는 시각. 학생이 실제 신청으로 오해하지 않게, AI 활용 사례 공모전 신청이 시작되기 전에 끝냅니다. */
  trialEnd: "2027-01-04T00:00:00+09:00",
  /** 신청·주제 컨설팅·멘토링 신청을 함께 받는 기간 (한국 시간) */
  applyStart: "2027-01-11T00:00:00+09:00",
  applyEnd: "2027-01-24T23:59:59+09:00",
  /** 작품 제출 기간 (한국 시간) */
  submitStart: "2027-01-25T00:00:00+09:00",
  submitEnd: "2027-02-03T23:59:59+09:00",
  /** 만족도 조사 기간 (한국 시간). 공모전 조사와 에듀-포텐 데이 조사가 함께 끝납니다. */
  surveyStart: "2027-02-15T00:00:00+09:00",
  eventSurveyStart: "2027-02-18T00:00:00+09:00",
  surveyEnd: "2027-02-22T23:59:59+09:00",
  /**
   * 심사 규칙. [확정 필요] AI 활용 사례 공모전과 같은 방식을 기본값으로 두었습니다. 심사위원과 관리자 화면에만 쓰입니다.
   * ties는 평균이 같을 때 차례로 비교하는 항목으로, 모든 트랙의 criteria에 있는 이름이어야 합니다.
   */
  judging: { perTrack: 3, external: 1, itemMax: 20, minAverage: 60, ties: ["완성도", "공유 및 확산"] },
  name: "2026 이노 에듀-포텐(Edu-Poten)",
  emblem: "/images/knsu-emblem.svg",
  hero: {
    eyebrow: "한국체육대학교 교육혁신원 · 국립대학 육성사업",
    // \u2060: 좁은 화면에서 줄표 뒤로 줄이 끊기지 않게 합니다.
    title: "2026 이노 에듀-\u2060포텐\nEdu-Poten",
    description: "나만의 공부법, 전공을 살린 프로젝트, 우리 대학을 바꿀 아이디어. 세 가지 트랙에서 여러분의 가능성을 보여 주세요.",
    apply: "참가 신청하기",
  },
  card: { label: "준비 중", period: "신청 1. 11. ~ 1. 24. (예정)", target: "재학생 (개인·팀)", prize: "트랙별 350만 원" },
  notice: "준비 중인 공모전입니다. 일정, 시상, 참가 규칙은 확정되면서 바뀔 수 있습니다.",
  /**
   * 만족도 조사 문항. [확정 필요] 학교의 만족도 조사 양식과 맞는지 확인이 필요합니다.
   * 조사를 시작한 뒤에는 문항의 순서와 개수, 보기를 바꾸지 않습니다. (답변을 문항 순서로 저장합니다)
   * skip: 이용하지 않은 사람을 위해 '이용하지 않음' 보기를 더합니다.
   */
  surveys: {
    contest: {
      title: "공모전",
      basic: [
        { q: "어느 트랙에 참가하셨습니까?", options: ["학습 노하우", "창의 프로젝트", "KNSU-Vision 캠페인"] },
        { q: "공모전을 어떻게 알게 되었습니까?", options: ["학교 홈페이지", "문자·공문", "학과·교수 안내", "지인 추천", "기타"] },
        { q: "이전에 교내 공모전에 참가한 적이 있습니까?", options: ["예", "아니오"] },
      ],
      rating: [
        { q: "공모전에 전반적으로 만족하십니까?", skip: false },
        { q: "주제와 심사 기준 안내가 이해하기 쉬웠습니까?", skip: false },
        { q: "신청과 작품 제출 과정이 편리했습니까?", skip: false },
        { q: "준비와 제출에 주어진 기간이 적절했습니까?", skip: false },
        { q: "주제 컨설팅이 도움이 되었습니까?", skip: true },
        { q: "전문가 멘토링이 도움이 되었습니까?", skip: true },
        { q: "공모전 참가가 학습 역량을 키우는 데 도움이 되었습니까?", skip: false },
        { q: "다른 학생에게 이 공모전을 추천하고 싶습니까?", skip: false },
      ],
      open: ["공모전에서 가장 좋았던 점은 무엇입니까?", "공모전에서 고쳐야 할 점은 무엇입니까?"],
    },
    event: {
      title: "에듀-포텐 데이",
      basic: [
        { q: "어떤 자격으로 참석하셨습니까?", options: ["수상자", "공모전 참가자", "그 밖의 재학생", "교직원", "기타"] },
        { q: "행사를 어떻게 알게 되었습니까?", options: ["학교 홈페이지", "문자·공문", "학과·교수 안내", "지인 추천", "기타"] },
      ],
      rating: [
        { q: "행사에 전반적으로 만족하십니까?", skip: false },
        { q: "행사 장소와 시간이 적절했습니까?", skip: false },
        { q: "수상작 발표가 유익했습니까?", skip: false },
        { q: "성과 공유 워크숍이 유익했습니까?", skip: true },
        { q: "학습이나 업무에 활용할 만한 내용을 얻었습니까?", skip: false },
        { q: "다음 행사에도 참석하고 싶습니까?", skip: false },
      ],
      open: ["행사에서 가장 좋았던 점은 무엇입니까?", "다음 행사에 바라는 점을 적어 주세요."],
    },
  },
  winnersTitle: "수상작",
  winnersDescription: "함께해 주신 모든 분께 감사드립니다. 본인의 결과는 '내 신청 확인'에서도 볼 수 있습니다.",
  casebook: { view: "우수 사례집 보기", download: "내려받기", filename: "2026 이노 에듀-포텐 우수 사례집.pdf" },
  overviewTitle: "공모 개요",
  purpose: "따로 열리던 교내 공모전을 '에듀-포텐'으로 모았습니다. 배운 것을 직접 실행해 보고, 그 결과를 학교 전체와 나눕니다.",
  overview: [
    { label: "참가 대상", value: "본교 재학생" },
    { label: "참가 신청", value: "2027. 1. 11.(월) ~ 1. 24.(일)" },
    { label: "작품 제출", value: "2027. 1. 25.(월) ~ 2. 3.(수)" },
    { label: "결과 발표", value: "2027. 2. 15.(월)" },
    { label: "에듀-포텐 데이", value: "2027. 2. 18.(목), 오프라인" },
    { label: "시상", value: "트랙별 350만 원, 총 1,050만 원" },
  ],
  tracksTitle: "세 가지 트랙",
  tracksDescription: "트랙마다 따로 심사하고 따로 시상합니다. 트랙별로 한 작품씩 낼 수 있으며, 같은 작품을 여러 트랙에 낼 수는 없습니다.",
  topicsLabel: "이런 주제로 참여할 수 있어요",
  submitLabel: "제출물",
  tracks: [
    {
      key: "learning" as const,
      tag: "Track 1",
      name: "학습 노하우",
      nameEn: "Learning Mastery",
      join: "개인 참가",
      /** 참가 인원(최소, 최대). contest-edu-poten.sql의 poten_apply와 같게 둡니다. */
      size: [1, 1],
      summary: "나만의 학습 전략과 시간 관리, 비교과 학습 팁을 나눕니다.",
      topics: ["시간 관리, 노트 필기, 시험 준비, 리포트 작성", "스터디·조별 과제·동영상 강의 활용법", "외국어 학습과 비교과 프로그램 활용", "그 밖에 학습에 관한 자유 주제"],
      submissions: ["학습 노하우 원고(A4 2매 이내) 또는 콘텐츠", "콘텐츠는 PPT, 영상, 카드뉴스 등 자유 형식"],
    },
    {
      key: "creative" as const,
      tag: "Track 2",
      name: "창의 프로젝트",
      nameEn: "Creative Lab",
      join: "팀 참가 (3~6명)",
      size: [3, 6],
      summary: "전공·교양·실기에서 배운 내용으로 주제를 정하고 직접 만들어 봅니다.",
      topics: ["교양: 체육의 역사, 스포츠 실용영어 책자 제작", "전공: 장애인·노인 운동 프로그램 개발", "실기·실습: 수업에서 익힌 내용을 적용한 프로젝트", "자유: 3D 프린트·IoT·빅데이터의 스포츠 활용"],
      submissions: ["프로젝트 결과보고서", "프로젝트 결과물(PPT, 영상, 실물 등)"],
    },
    {
      key: "vision" as const,
      tag: "Track 3",
      name: "KNSU-Vision 캠페인",
      nameEn: "Univ-Innovation",
      join: "개인 또는 팀 (2~6명)",
      size: [1, 6],
      summary: "학생의 눈으로 대학 발전과 캠퍼스 문화를 제안합니다.",
      topics: ["대학 발전 제언", "캠퍼스 문화 개선 캠페인", "미래 인재상 제안", "그 밖의 대학 혁신 아이디어"],
      submissions: ["제안서", "캠페인 콘텐츠(포스터, 영상, 카드뉴스 등)"],
    },
  ],
  supportTitle: "준비부터 공유까지 함께합니다",
  support: [
    { step: "준비", title: "트랙별 가이드라인", body: "작성 양식과 제출 견본을 미리 제공해, 무엇을 어떻게 내야 하는지 쉽게 알 수 있습니다." },
    { step: "신청 기간", title: "주제 컨설팅", body: "1월 11일(월)부터 24일(일)까지, 생각하는 주제를 글로 올리면 전문가가 회신해 드립니다. 신청자 누구나 이용할 수 있습니다." },
    { step: "제출 전", title: "전문가 멘토링", body: "참가 신청 때 함께 신청받아 트랙별로 3팀(명)씩 선발하고, 1월 25일(월)에 결과를 알려 드립니다. 1월 27일(수) 온라인으로 짧은 피드백을 받아 결과물을 다듬습니다." },
    { step: "마무리", title: "에듀-포텐 데이", body: "2월 18일(목) 수상자가 자신의 아이디어를 직접 발표합니다. 시상식과 성과 공유 워크숍을 함께 엽니다." },
  ],
  scheduleTitle: "일정",
  schedule: [
    { label: "홍보", date: "1. 4.(월) ~", body: "교육혁신원 홈페이지, 문자, 학과별 안내" },
    { label: "참가 신청", date: "1. 11.(월) ~ 1. 24.(일)", body: "트랙을 골라 개인 또는 팀으로 온라인 신청, 주제 컨설팅과 멘토링 신청 접수" },
    { label: "작품 제출", date: "1. 25.(월) ~ 2. 3.(수)", body: "트랙별 제출물 온라인 제출" },
    { label: "전문가 멘토링", date: "1. 27.(수)", body: "선발된 9팀(명)에게 작품 제출 전 온라인 피드백" },
    { label: "심사", date: "2. 4.(목) ~ 2. 11.(목)", body: "사전 점검과 트랙별 전문가 심사 (설 연휴 제외)" },
    { label: "결과 발표", date: "2. 15.(월)", body: "트랙별 수상작 공개" },
    { label: "만족도 조사", date: "2. 15.(월) ~ 2. 22.(월)", body: "공모전과 에듀-포텐 데이를 각각 조사" },
    { label: "에듀-포텐 데이", date: "2. 18.(목)", body: "수상작 발표, 시상식, 성과 공유" },
    { label: "사례집 공개", date: "2. 26.(금)까지", body: "우수 사례집(E-book) 공개" },
  ],
  scheduleNote: "진행 상황에 따라 일정이 바뀔 수 있습니다.",
  criteriaTitle: "심사 기준",
  criteriaDescription: "모든 트랙이 다섯 항목, 항목당 20점입니다.",
  criteria: {
    learning: [
      { label: "완성도", desc: "전체 구성이 적절하며 완성도가 있는가?" },
      { label: "전달력", desc: "학습 노하우를 논리적이고 체계적으로 전달하는가?" },
      { label: "유용성", desc: "방법과 기술이 구체적이며 학생들에게 적용할 만한가?" },
      { label: "독창성", desc: "나만의 차별화된 학습 방법이 잘 드러나는가?" },
      { label: "공유 및 확산", desc: "타의 모범이 되어 공유할 만한 가치가 있는가?" },
    ],
    creative: [
      { label: "주제적절성", desc: "창의 프로젝트에 적절한 주제를 선정하였는가?" },
      { label: "체계성", desc: "목표 설정, 진행, 결과 기술이 논리적이며 체계적인가?" },
      { label: "창의성", desc: "구성 방식, 표현 방법, 결과물이 창의적인가?" },
      { label: "완성도", desc: "프로젝트 결과물의 완성도가 높은가?" },
      { label: "공유 및 확산", desc: "타의 모범이 되어 공유할 만한 가치가 있는가?" },
    ],
    vision: [
      { label: "문제의식", desc: "우리 대학에 필요한 주제를 정확히 짚었는가?" },
      { label: "창의성", desc: "제안과 표현 방식이 참신한가?" },
      { label: "실현 가능성", desc: "학교 정책이나 캠퍼스에 실제로 적용할 수 있는가?" },
      { label: "완성도", desc: "제안서와 콘텐츠가 설득력 있게 완성되었는가?" },
      { label: "공유 및 확산", desc: "구성원의 공감과 참여를 이끌 수 있는가?" },
    ],
  },
  awardsTitle: "시상 규모",
  awardsHead: ["구분", "수상", "장학금"],
  awardsTotal: "합계",
  mileageLabel: "참가 학생 마일리지",
  /** prize는 1명(팀)당 금액(만 원). 트랙별 합계가 350만 원이어야 합니다. */
  awards: {
    learning: { unit: "명", mileage: "300점", rows: [{ grade: "대상", count: 1, prize: 100 }, { grade: "최우수상", count: 1, prize: 60 }, { grade: "우수상", count: 3, prize: 30 }, { grade: "장려상", count: 5, prize: 20 }] },
    creative: { unit: "팀", mileage: "200점", rows: [{ grade: "대상", count: 1, prize: 100 }, { grade: "최우수상", count: 1, prize: 70 }, { grade: "우수상", count: 2, prize: 50 }, { grade: "장려상", count: 2, prize: 40 }] },
    vision: { unit: "작품", mileage: "200점", rows: [{ grade: "대상", count: 1, prize: 100 }, { grade: "최우수상", count: 1, prize: 70 }, { grade: "우수상", count: 2, prize: 50 }, { grade: "장려상", count: 2, prize: 40 }] },
  },
  awardsNote: [
    "금액은 1명(팀, 작품)당 기준이며, 학교가 장학금으로 지급합니다.",
    "「한국체육대학교 장학금 규정」 제7조(자격제한)에 해당하면 지급하지 않습니다.",
    "심사 결과 적합한 작품이 없으면 수상 인원과 금액이 바뀔 수 있습니다.",
    "지급에 필요한 계좌 정보는 이 사이트에서 받지 않으며, 수상자에게 학교가 직접 안내합니다.",
  ],
  rulesTitle: "꼭 지켜 주세요",
  rules: [
    { title: "직접 만든 작품만", body: "다른 대회 수상작, 표절하거나 무단 도용한 작품은 심사에서 제외합니다. 수상한 뒤에 확인되면 수상을 취소하고 상장과 상금을 돌려받습니다." },
    { title: "주제에 맞는 작품", body: "공모전의 목적이나 고른 트랙의 주제와 관련 없는 작품은 심사하지 않습니다." },
    { title: "공정한 심사", body: "심사위원에게는 이름·학과·학번을 가리고 접수번호만 보여 줍니다. 작품과 파일 이름에 개인정보를 적지 마세요." },
    { title: "수상작 활용", body: "저작권은 참가자에게 있습니다. 수상작은 교내 공유와 홍보, 우수 사례집에 비영리로 활용합니다." },
  ],
  faqTitle: "자주 묻는 질문",
  faqs: [
    { q: "여러 트랙에 참가할 수 있나요?", a: "네. 트랙별로 한 작품씩 낼 수 있습니다. 같은 작품은 한 트랙에만 내 주세요." },
    { q: "창의 프로젝트에 두 팀으로 참가할 수 있나요?", a: "아니요. 창의 프로젝트는 한 사람이 한 팀에만 참가할 수 있습니다." },
    { q: "주제 컨설팅과 멘토링은 꼭 받아야 하나요?", a: "아니요. 둘 다 선택이며, 심사 점수에 영향을 주지 않습니다." },
    { q: "멘토링에 선발되지 않으면 도움을 받을 수 없나요?", a: "주제 컨설팅은 신청자 누구나 이용할 수 있습니다. 참가 신청 기간에 글을 올려 주세요." },
    { q: "장학금은 어떻게 받나요?", a: "결과를 발표한 뒤 학교가 수상자에게 지급 방법을 따로 안내합니다." },
  ],
  contactOwner: "주최: 한국체육대학교 교육혁신원",
  contactOperator: "운영: 더에이아이랩",
}

/** 이노 에듀-포텐 참가 신청·내 신청 화면 */
export const eduPotenForm = {
  nav: { label: "에듀-포텐 메뉴", back: "공모 안내로 돌아가기" },
  apply: {
    title: "참가 신청",
    description: "트랙마다 한 번씩 신청할 수 있습니다. 팀은 대표자 한 사람이 팀원 전체를 신청합니다.",
    trackLegend: "참가 트랙",
    joinLegend: "참가 형태",
    joins: [
      { value: "solo", label: "개인" },
      { value: "team", label: "팀 (2~6명)" },
    ],
    teamName: "팀 이름",
    soloTitle: "참가자",
    leader: "대표자",
    member: "팀원",
    addMember: "팀원 추가",
    removeMember: "빼기",
    fields: { name: "이름", studentNo: "학번", department: "학과", departmentHint: "예: 체육학과", phone: "연락처", leaderPhone: "대표자 연락처", phoneHint: "예: 010-1234-5678" },
    consentTitle: "개인정보 동의",
    required: "필수",
    optional: "선택",
    consentMore: "자세히 보기",
    consentLess: "접기",
    // [확정 필요] 학교 개인정보 보호 담당 부서의 검토
    // summary는 늘 보이고 details는 펼쳐야 보입니다. 수집 목적·항목·보관 기간·거부할 권리와 이름 공개 사실은 summary에서 빼지 않습니다.
    consents: [
      {
        key: "privacy",
        required: true,
        team: false,
        label: "개인정보 수집·이용에 동의합니다.",
        summary: "이름·학번·학과·연락처를 받고, 결과보고서 최종 제출 후 1주일 안에 파기합니다.",
        details: [
          "수집 목적: 참가 접수와 본인 확인, 컨설팅·멘토링, 심사, 결과 안내와 발표, 시상, 만족도 조사 참여 확인과 마일리지 지급",
          "수집 항목: 이름·학번·학과(팀은 팀원 포함), 연락처(팀은 대표자만)",
          "수상자 공개: 본상을 받으면 팀 이름, 학과, 이름, 작품 제목과 소개를 공모전 사이트와 학교 홍보물, 우수 사례집에 공개합니다. 아래 보관 기간이 끝나면 사이트에서 팀 이름과 학과를 지우고 이름은 일부를 가리며, 작품 제목과 소개는 남깁니다.",
          "보관 기간: 사업 결과보고서를 최종 제출한 날부터 1주일 안에 파기합니다. 시상과 회계 증빙은 학교가 관련 법령과 내부 규정에 따라 따로 보관합니다.",
          "우수 사례집에 실린 팀 이름, 학과, 이름은 보관 기간이 끝난 뒤에도 공개합니다. 작품 파일은 수상자에게 확인을 받은 경우에만 싣습니다.",
          "동의하지 않을 수 있으나, 이 경우 참가 신청을 할 수 없습니다.",
        ],
      },
      {
        key: "entrust",
        required: true,
        team: false,
        label: "개인정보 처리 위탁에 동의합니다.",
        summary: "더에이아이랩이 공모전 운영을 맡습니다.",
        details: [
          "맡기는 곳: 한국체육대학교 교육혁신원",
          "맡는 곳: 더에이아이랩",
          "맡기는 일: 공모전 플랫폼 운영, 참가 접수와 자료 관리, 컨설팅·멘토링 운영",
          "보관 기간: 사업 결과보고서를 최종 제출한 날부터 1주일 안에 파기합니다.",
        ],
      },
      {
        key: "members",
        required: true,
        team: true,
        label: "팀원 모두에게 위 내용을 알리고 동의를 받았습니다.",
        summary: "팀원의 이름, 학번, 학과를 대신 입력하므로 신청 전에 꼭 동의를 받아 주세요.",
        details: [],
      },
      {
        key: "photo",
        required: false,
        team: false,
        label: "에듀-포텐 데이 사진 촬영과 공개에 동의합니다.",
        summary: "동의하지 않아도 참가와 시상에 불이익이 없습니다.",
        details: ["행사에서 찍은 사진을 공모전 사이트와 학교 홍보물에 싣습니다.", "팀은 팀원 모두 동의한 경우에만 선택해 주세요.", "사진 설명에 이름은 적지 않습니다.", "요청하시면 사이트에서 사진을 내립니다."],
      },
    ],
    submit: "신청하기",
    pending: "신청하는 중",
    success: {
      title: "신청이 접수되었습니다",
      body: "접수번호는 다시 보여 드리지 않습니다. 꼭 적어 두거나 화면을 저장해 주세요. 주제 컨설팅, 멘토링 신청, 작품 제출에 모두 필요합니다.",
      copy: "접수번호 복사",
      copied: "복사했습니다",
      next: "주제 컨설팅·멘토링 신청하러 가기",
    },
    before: { title: "아직 신청 기간이 아닙니다", body: "참가 신청은 1월 11일(월)에 시작할 예정입니다. 일정이 확정되면 이곳에서 신청할 수 있습니다." },
    after: { title: "참가 신청이 마감되었습니다", body: "이미 신청하신 분은 '내 신청 확인'에서 진행 상황을 볼 수 있습니다." },
    back: "공모 안내 보기",
  },
  my: {
    title: "내 신청 확인",
    description: "접수번호와 연락처를 입력하면 신청 내역을 보고, 주제 컨설팅과 전문가 멘토링, 작품 제출을 할 수 있습니다.",
    menuTitle: "내 신청 메뉴",
    receipt: "접수번호",
    receiptHint: "예: C-1B2C-3D4E",
    phone: "연락처 (팀은 대표자)",
    lookup: "확인하기",
    pending: "확인하는 중",
    noReceipt: "아직 접수번호가 없으신가요?",
    logout: "다른 신청 확인",
    info: "신청 내역",
    infoNote: "팀원이나 신청 내용을 바꾸려면 접수번호를 알려 주시고 아래 연락처로 문의해 주세요.",
    topic: {
      title: "주제 컨설팅",
      body: "생각하는 주제를 올리면 전문가가 회신을 달아 드립니다. 5개까지 올릴 수 있습니다.",
      closed: "주제 컨설팅 접수 기간이 아닙니다. 받은 회신은 계속 볼 수 있습니다.",
      fields: { title: "주제", body: "내용", bodyHint: "만들고 싶은 결과물, 준비한 내용, 막히는 부분을 적어 주세요. 개인정보는 넣지 마세요." },
      submit: "주제 올리기",
      empty: "아직 올린 주제가 없습니다.",
      waiting: "회신 대기",
      replied: "회신 완료",
    },
    mentoring: {
      title: "전문가 멘토링",
      body: "1월 27일(수) 온라인으로 진행합니다. 신청자 가운데 트랙별로 3팀(명)을 선발하고, 1월 25일(월)에 이곳에서 결과를 알려 드립니다.",
      question: "멘토에게 묻고 싶은 것",
      submit: "멘토링 신청하기",
      closed: "멘토링 신청 기간이 아닙니다.",
      status: {
        applied: "신청했습니다. 1월 25일(월)에 결과를 확인해 주세요.",
        selected: "선발되었습니다. 시간과 접속 주소는 신청하신 연락처로 알려 드립니다.",
        declined: "이번에는 선발되지 않았습니다. 주제 컨설팅에서 받은 회신은 계속 볼 수 있습니다.",
      },
    },
  },
  submit: {
    title: "작품 제출",
    before: "1월 25일(월)부터 2월 3일(수)까지 이 화면에서 제출합니다.",
    open: "2월 3일(수) 23:59까지 제출하고, 마감 전에는 몇 번이든 고쳐 낼 수 있습니다. 마지막에 제출한 내용으로 심사합니다.",
    closed: "작품 제출이 마감되었습니다.",
    anonymous: "이름을 가리고 심사합니다. 작품과 파일 이름에 참가자의 이름·학과·학번을 적지 마세요.",
    none: "제출한 작품이 없습니다.",
    done: "제출 완료",
    fixTitle: "보완이 필요합니다",
    fix: "아래 내용을 고쳐 다시 제출해 주세요.",
    fixStatus: "보완 필요",
    status: { before: "1. 25. 시작", open: "제출 전", after: "마감" },
    workTitle: "작품 제목",
    summary: "작품 소개",
    summaryHint: "무엇을 왜 만들었고 누구에게 도움이 되는지 두세 문장으로 적어 주세요. (300자 이내)",
    /**
     * 트랙별로 받는 파일. 모두 필수이며, result는 파일 대신 링크로도 낼 수 있습니다.
     * report를 받는 트랙을 바꾸면 contest-edu-poten-submit.sql의 poten_submit도 함께 고칩니다.
     */
    files: {
      learning: [{ kind: "result", label: "학습 노하우 원고 또는 콘텐츠", hint: "원고는 A4 2매 이내, 콘텐츠는 PPT·영상·카드뉴스 등 자유 형식입니다. 파일 3개까지, 하나에 50MB 이하입니다." }],
      creative: [
        { kind: "report", label: "프로젝트 결과보고서", hint: "PDF, 한글, Word 파일 1개, 50MB 이하입니다." },
        { kind: "result", label: "프로젝트 결과물", hint: "PPT, 영상, 책자 등 파일 3개까지, 하나에 50MB 이하입니다. 실물은 사진이나 영상으로 찍어 내 주세요." },
      ],
      vision: [
        { kind: "report", label: "제안서", hint: "PDF, 한글, Word 파일 1개, 50MB 이하입니다." },
        { kind: "result", label: "캠페인 콘텐츠", hint: "포스터, 영상, 카드뉴스 등 파일 3개까지, 하나에 50MB 이하입니다." },
      ],
    } satisfies Record<(typeof eduPoten.tracks)[number]["key"], { kind: "report" | "result"; label: string; hint: string }[]>,
    choose: "파일 선택",
    remove: "빼기",
    resultUrl: "작품 링크",
    linkNote: "50MB가 넘는 영상이나 웹 작품은 링크로 내 주세요. 파일과 링크 가운데 하나는 꼭 필요합니다. 링크는 로그인하지 않아도 열리게 하고, 심사가 끝날 때까지 지우지 마세요.",
    // [확정 필요] 학교의 제출 서약 문구
    pledge: "참가자가 직접 만든 작품이며, 다른 대회에서 수상하거나 이 공모전의 다른 트랙에 낸 적이 없습니다. 다른 사람의 저작권과 개인정보를 침해하지 않았고, 참가자의 이름·학과·학번을 적지 않았습니다.",
    submit: "작품 제출하기",
    resubmit: "고쳐서 다시 제출하기",
    pending: "제출하는 중",
    success: "작품을 제출했습니다. 내용을 고치면 다시 제출해야 반영됩니다.",
    errors: {
      title: "작품 제목을 입력해 주세요.",
      summary: "작품 소개를 입력해 주세요.",
      file: "파일을 올려 주세요.",
      fileOrLink: "파일이나 링크 가운데 하나를 꼭 내 주세요.",
      url: "링크는 https://로 시작하는 전체 주소를 입력해 주세요.",
      pledge: "제출 전 확인 사항에 동의해 주세요.",
    },
  },
  review: {
    title: "작품 심사",
    description: "운영진에게 받은 접속 코드로 들어와 주세요.",
    code: "접속 코드",
    codeHint: "예: J-1A2B-3C4D-5E6F",
    enter: "들어가기",
    logout: "나가기",
    pledgeTitle: "심사 전 서약",
    // [확정 필요] 학교가 정한 서약 문구가 있으면 바꿉니다.
    pledges: [
      "심사하며 알게 된 작품 내용과 점수를 다른 사람에게 알리지 않습니다.",
      "가족, 지도 학생처럼 이해관계가 있는 작품은 '심사 제외'로 표시합니다.",
      "작품 파일을 외부 AI 서비스에 올리지 않고, 심사가 끝나면 내려받은 파일을 지웁니다.",
    ],
    pledgeAgree: "위 내용을 확인했고 지키겠습니다.",
    pledgeSubmit: "서약하고 심사 시작",
    empty: "아직 심사할 작품이 없습니다. 사전 점검이 끝나면 이곳에 나타납니다.",
    guide: "작품을 하나씩 열어 채점하고 저장해 주세요. 저장한 점수는 최종 제출 전까지 고칠 수 있습니다.",
    recuse: "심사 제외 (이해관계가 있는 작품)",
    comment: "심사 의견 (선택)",
    save: "저장",
    submit: "채점 최종 제출",
    submitNote: "최종 제출하면 점수를 고칠 수 없습니다. 고쳐야 하면 운영진에게 알려 주세요.",
    submitted: "채점을 제출했습니다. 수고해 주셔서 감사합니다.",
  },
  survey: {
    title: "만족도 조사",
    status: { before: "2. 15. 시작", open: "참여하기", after: "종료" },
    finished: "참여 완료",
    before: "2월 15일(월)부터 2월 22일(월)까지 이 화면에서 참여할 수 있습니다.",
    open: "2월 22일(월)까지 한 사람이 한 번씩 참여할 수 있습니다. 참여 여부만 신청 정보에 남기고, 답변은 이름과 연결하지 않고 따로 저장합니다.",
    closed: "만족도 조사가 끝났습니다.",
    done: "만족도 조사에 참여했습니다. 감사합니다.",
    allDone: "팀원 모두 만족도 조사에 참여했습니다. 감사합니다.",
    who: "답변하는 사람을 골라 주세요.",
    whoNote: "팀원도 같은 접수번호와 대표자 연락처로 들어와 각자 참여합니다. 이름은 참여 여부를 확인하는 데만 씁니다.",
    scale: ["매우 그렇다", "그렇다", "보통이다", "그렇지 않다", "전혀 그렇지 않다"],
    skip: "이용하지 않음",
    openHint: "선택 문항입니다. 이름이나 연락처는 적지 마세요.",
    submit: "답변 제출하기",
    submitNote: "제출한 뒤에는 고칠 수 없습니다.",
    eventTitle: "에듀-포텐 데이 만족도 조사",
    eventDescription: "행사에 참석하신 분은 누구나 참여할 수 있습니다. 이름과 연락처는 묻지 않습니다.",
    eventBefore: "2월 18일(목) 에듀-포텐 데이부터 2월 22일(월)까지 참여할 수 있습니다.",
    code: "참여 코드",
    codeHint: "행사장에서 안내한 코드",
    errors: {
      phase: "지금은 만족도 조사 기간이 아닙니다.",
      missing: "답하지 않은 문항이 있습니다. 의견을 적는 문항을 뺀 모든 문항에 답해 주세요.",
      who: "답변하는 사람을 골라 주세요.",
      already: "이미 만족도 조사에 참여했습니다.",
      code: "참여 코드를 입력해 주세요.",
      badCode: "참여 코드를 확인해 주세요.",
      save: "저장하는 중 문제가 생겼습니다. 잠시 후 다시 시도해 주세요.",
    },
  },
  result: {
    title: "심사 결과",
    status: "결과 발표",
    award: (award: string) => `축하합니다! ${award}을 받으셨습니다.`,
    // [확정 필요] 에듀-포텐 데이 일정과 장학금 안내 방법
    awardBody: "시상식은 2월 18일(목) 에듀-포텐 데이에서 열립니다. 시간과 장소, 장학금 지급 방법은 학교가 신청하신 연락처로 직접 안내합니다. 이 사이트에서는 계좌 정보를 받지 않습니다.",
    notSelected: "아쉽게도 이번에는 수상하지 못했습니다. 작품을 내 주셔서 감사합니다.",
    notSubmitted: "제출한 작품이 없어 심사 결과가 없습니다.",
    contact: "궁금한 점은 문의해 주세요.",
  },
  trial: {
    title: "지금은 시험 운영 중입니다. 실제 참가 신청이 아닙니다.",
    notes: ["1월 3일까지 참가 신청, 주제 컨설팅, 멘토링 신청, 작품 제출을 미리 써 볼 수 있습니다.", "실제 이름, 학번, 연락처 대신 시험용 내용을 넣어 주세요. 지금 넣은 신청은 모두 지웁니다."],
    applied: "시험 신청입니다. 실제 참가 신청이 아니며, 나중에 지웁니다.",
  },
}
