import type { CaseStudy, Expert, Inquiry, Showcase, SiteStat } from "@/lib/types"

/* DB 행(snake_case) → 앱 타입(camelCase) 변환 */

type Row = Record<string, unknown>

const str = (v: unknown) => (typeof v === "string" ? v : "")
const strOrNull = (v: unknown) => (typeof v === "string" && v !== "" ? v : null)
const numOrNull = (v: unknown) => (typeof v === "number" ? v : v == null || v === "" ? null : Number(v))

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
    outputs: Array.isArray(r.outputs) ? (r.outputs as string[]) : [],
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

const strArr = (v: unknown) => (Array.isArray(v) ? (v as unknown[]).filter((x): x is string => typeof x === "string") : [])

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
    status: r.status as Inquiry["status"],
    adminMemo: strOrNull(r.admin_memo),
  }
}
