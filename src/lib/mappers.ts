import type {
  BootcampCohort,
  BootcampCompany,
  CaseOutput,
  CaseStudy,
  CurriculumRow,
  EmploymentType,
  Expert,
  Inquiry,
  JobPosting,
  PartnerApplication,
  PartnerIntern,
  PartnerProblem,
  PressItem,
  Showcase,
  SiteStat,
} from "@/lib/types"

/* DB 행(snake_case) → 앱 타입(camelCase) 변환 */

type Row = Record<string, unknown>

const str = (v: unknown) => (typeof v === "string" ? v : "")
const strOrNull = (v: unknown) => (typeof v === "string" && v !== "" ? v : null)
const numOrNull = (v: unknown) => (typeof v === "number" ? v : v == null || v === "" ? null : Number(v))
const strArr = (v: unknown) => (Array.isArray(v) ? (v as unknown[]).filter((x): x is string => typeof x === "string") : [])
const objArr = (v: unknown) =>
  Array.isArray(v) ? (v as unknown[]).filter((x): x is Row => typeof x === "object" && x !== null) : []

function toCurriculum(v: unknown): CurriculumRow[] {
  return objArr(v).map((o) => ({
    session: str(o.session),
    time: str(o.time),
    topic: str(o.topic),
    content: str(o.content),
  }))
}

/** output_items(jsonb)를 우선 쓰고, 없으면 예전 outputs(text[]) 제목만 씁니다. */
function toOutputs(items: unknown, legacy: unknown): CaseOutput[] {
  const list = objArr(items)
  if (list.length > 0) {
    return list.map((o) => ({
      title: str(o.title),
      description: strOrNull(o.description),
      url: strOrNull(o.url),
      isFile: Boolean(o.isFile),
    }))
  }
  return strArr(legacy).map((title) => ({ title, description: null, url: null, isFile: false }))
}

export function toCase(r: Row): CaseStudy {
  return {
    id: str(r.id),
    slug: str(r.slug),
    title: str(r.title),
    caseType: r.case_type as CaseStudy["caseType"],
    clientType: r.client_type as CaseStudy["clientType"],
    clientName: str(r.client_name),
    clientLogoUrl: strOrNull(r.client_logo_url),
    targetGroup: strOrNull(r.target_group),
    periodStart: strOrNull(r.period_start),
    periodEnd: strOrNull(r.period_end),
    hours: numOrNull(r.hours),
    participants: numOrNull(r.participants),
    satisfaction: numOrNull(r.satisfaction),
    outputsCount: numOrNull(r.outputs_count),
    summary: str(r.summary),
    challenge: strOrNull(r.challenge),
    approach: strOrNull(r.approach),
    curriculum: toCurriculum(r.curriculum),
    outputs: toOutputs(r.output_items, r.outputs),
    photos: strArr(r.photo_urls),
    impact: strOrNull(r.impact),
    testimonial: strOrNull(r.testimonial),
    coverImageUrl: strOrNull(r.cover_image_url),
    hasDetailPage: Boolean(r.has_detail_page),
    isPublished: Boolean(r.is_published),
    isSample: false,
    sortOrder: Number(r.sort_order ?? 0),
  }
}

export function toShowcase(r: Row): Showcase {
  return {
    id: str(r.id),
    title: str(r.title),
    role: str(r.role),
    clientType: r.client_type as Showcase["clientType"],
    description: str(r.description),
    imageUrl: strOrNull(r.image_url),
    isPublished: Boolean(r.is_published),
    isSample: false,
    sortOrder: Number(r.sort_order ?? 0),
  }
}


export function toExpert(r: Row): Expert {
  return {
    id: str(r.id),
    slug: str(r.slug) || str(r.id),
    name: str(r.name),
    title: str(r.title),
    areas: strArr(r.areas).filter((a): a is Expert["areas"][number] => a === "education" || a === "ax"),
    tags: strArr(r.tags),
    summary: str(r.summary),
    photoUrl: strOrNull(r.photo_url),
    profile: strArr(r.profile),
    career: strArr(r.career),
    highlights: strArr(r.highlights),
    isPublished: Boolean(r.is_published),
    isSample: false,
    sortOrder: Number(r.sort_order ?? 0),
  }
}

export function toStat(r: Row): SiteStat {
  return {
    key: str(r.key),
    label: str(r.label),
    value: str(r.value),
    suffix: str(r.suffix),
    sortOrder: Number(r.sort_order ?? 0),
    isSample: false,
  }
}

export function toInquiry(r: Row): Inquiry {
  return {
    id: str(r.id),
    createdAt: str(r.created_at),
    inquiryType: r.inquiry_type as Inquiry["inquiryType"],
    clientType: r.client_type as Inquiry["clientType"],
    organization: str(r.organization),
    name: str(r.name),
    phone: str(r.phone),
    email: str(r.email),
    department: strOrNull(r.department),
    headcount: strOrNull(r.headcount),
    preferredTiming: strOrNull(r.preferred_timing),
    message: strOrNull(r.message),
    sourcePage: strOrNull(r.source_page),
    bootcampPicks: Array.isArray(r.bootcamp_picks) ? r.bootcamp_picks.map(String) : [],
    challengeFormats: Array.isArray(r.challenge_formats) ? r.challenge_formats.map(String) : [],
    status: r.status as Inquiry["status"],
    adminMemo: strOrNull(r.admin_memo),
  }
}

export function toPress(r: Row): PressItem {
  return {
    id: str(r.id),
    title: str(r.title),
    outlet: str(r.outlet),
    category: strOrNull(r.category),
    publishedAt: strOrNull(r.published_at),
    url: str(r.url),
    imageUrl: strOrNull(r.image_url),
    summary: strOrNull(r.summary),
    isPublished: Boolean(r.is_published),
    isSample: false,
    sortOrder: Number(r.sort_order ?? 0),
  }
}

const EMPLOYMENT_TYPES: EmploymentType[] = ["fulltime", "contract", "freelance", "intern"]

export function toJob(r: Row): JobPosting {
  const type = str(r.employment_type) as EmploymentType
  return {
    id: str(r.id),
    slug: str(r.slug) || str(r.id),
    title: str(r.title),
    employmentType: EMPLOYMENT_TYPES.includes(type) ? type : "fulltime",
    location: strOrNull(r.location),
    summary: str(r.summary),
    duties: strArr(r.duties),
    requirements: strArr(r.requirements),
    preferred: strArr(r.preferred),
    deadline: strOrNull(r.deadline),
    isOpen: Boolean(r.is_open),
    applyUrl: strOrNull(r.apply_url),
    isPublished: Boolean(r.is_published),
    isSample: false,
    sortOrder: Number(r.sort_order ?? 0),
  }
}

function toPartnerIntern(v: unknown): PartnerIntern | null {
  if (typeof v !== "object" || v === null || Array.isArray(v)) return null
  const o = v as Row
  return {
    roles: strArr(o.roles),
    roleOther: str(o.roleOther),
    headcount: str(o.headcount),
    timings: strArr(o.timings),
    duration: str(o.duration),
    workMode: str(o.workMode),
    paid: str(o.paid),
    hiring: str(o.hiring),
    skills: str(o.skills),
  }
}

function toPartnerProblems(v: unknown): PartnerProblem[] {
  return objArr(v).map((o) => ({
    title: str(o.title),
    background: str(o.background),
    outputs: strArr(o.outputs),
    data: str(o.data),
    dataNote: str(o.dataNote),
    support: strArr(o.support),
    confidential: str(o.confidential),
    link: str(o.link),
  }))
}

export function toPartnerApplication(r: Row): PartnerApplication {
  return {
    id: str(r.id),
    createdAt: str(r.created_at),
    orgName: str(r.org_name),
    orgType: str(r.org_type),
    industry: strOrNull(r.industry),
    employees: strOrNull(r.employees),
    region: str(r.region),
    orgUrl: strOrNull(r.org_url),
    interestFields: strArr(r.interest_fields),
    contactName: str(r.contact_name),
    contactDept: strOrNull(r.contact_dept),
    contactPhone: str(r.contact_phone),
    contactEmail: str(r.contact_email),
    participation: strArr(r.participation) as PartnerApplication["participation"],
    intern: toPartnerIntern(r.intern),
    problems: toPartnerProblems(r.problems),
    message: strOrNull(r.message),
    discloseName: r.disclose_name === true,
    status: r.status as PartnerApplication["status"],
    adminMemo: strOrNull(r.admin_memo),
  }
}

const WAYS = ["intern", "problem", "mentor", "hiring"] as const

export function toBootcampCompany(r: Row): BootcampCompany {
  return {
    id: str(r.id),
    name: str(r.name),
    orgType: str(r.org_type) || "other",
    industry: strOrNull(r.industry),
    region: strOrNull(r.region),
    description: str(r.description),
    ways: strArr(r.ways).filter((w): w is BootcampCompany["ways"][number] => (WAYS as readonly string[]).includes(w)),
    roles: strArr(r.roles),
    logoUrl: strOrNull(r.logo_url),
    url: strOrNull(r.url),
    isSample: Boolean(r.is_sample),
    isPublished: Boolean(r.is_published),
    sortOrder: Number(r.sort_order ?? 0),
  }
}

export function toBootcampCohort(r: Row): BootcampCohort {
  return {
    id: str(r.id),
    slug: str(r.slug),
    university: str(r.university),
    term: str(r.term),
    picks: strArr(r.picks),
    periodStart: strOrNull(r.period_start),
    periodEnd: strOrNull(r.period_end),
    targetGroup: strOrNull(r.target_group),
    participants: numOrNull(r.participants),
    hours: numOrNull(r.hours),
    certificates: strArr(r.certificates),
    summary: str(r.summary),
    curriculum: toCurriculum(r.curriculum),
    photos: strArr(r.photo_urls),
    outputs: toOutputs(r.output_items, []),
    isPublished: Boolean(r.is_published),
    sortOrder: Number(r.sort_order ?? 0),
  }
}
