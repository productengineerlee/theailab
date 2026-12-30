import { cacheLife, cacheTag } from "next/cache"
import { seedBootcampCompanies, seedCases, seedExperts, seedJobs, seedPress, seedShowcases, seedStats } from "@/content/seed"
import { toBootcampCohort, toBootcampCompany, toCase, toExpert, toJob, toPress, toShowcase, toStat } from "@/lib/mappers"
import { isSupabaseConfigured } from "@/lib/supabase/env"
import { createPublicClient } from "@/lib/supabase/public"
import type { ContestPhoto, ContestSpread, ContestWinner } from "@/lib/contest"
import type { PotenWinner } from "@/lib/poten"
import type { BootcampCohort, BootcampCompany, CaseStudy, Expert, JobPosting, PressItem, Showcase, SiteStat } from "@/lib/types"

/**
 * 공개 페이지용 데이터 읽기.
 * 결과는 캐시되며, 어드민에서 수정하면 태그 단위로 즉시 갱신됩니다.
 * Supabase가 연결되지 않았으면 예시 데이터(seed)를 돌려줍니다.
 */

export const TAGS = {
  cases: "cases",
  showcases: "showcases",
  stats: "stats",
  experts: "experts",
  press: "press",
  jobs: "jobs",
  bootcampCompanies: "bootcamp-companies",
  bootcampCohorts: "bootcamp-cohorts",
  contestWinners: "contest-winners",
  potenWinners: "poten-winners",
} as const

/** 한국체대 공모전 수상작. 발표하기 전에는 빈 목록입니다. */
export async function getContestWinners(): Promise<ContestWinner[]> {
  "use cache"
  cacheLife("hours")
  cacheTag(TAGS.contestWinners)

  if (!isSupabaseConfigured) return []

  const { data, error } = await createPublicClient().from("contest_winners").select("*").order("sort_order", { ascending: true }).order("title", { ascending: true })
  if (error) {
    console.error("[getContestWinners]", error.message)
    return []
  }
  return data as ContestWinner[]
}

/** 이노 에듀-포텐 수상작. 발표하기 전에는 빈 목록이고, 시험 심사의 결과는 들어 있지 않습니다. */
export async function getPotenWinners(): Promise<PotenWinner[]> {
  "use cache"
  cacheLife("hours")
  cacheTag(TAGS.potenWinners)

  if (!isSupabaseConfigured) return []

  const { data, error } = await createPublicClient().rpc("poten_winner_list")
  if (error) {
    console.error("[getPotenWinners]", error.message)
    return []
  }
  return data as PotenWinner[]
}

/** 공개한 이노 에듀-포텐 우수 사례집의 크기. 없으면 null */
export async function getPotenCasebookSize(): Promise<number | null> {
  "use cache"
  cacheLife("hours")
  cacheTag(TAGS.potenWinners)

  if (!isSupabaseConfigured) return null

  const { data, error } = await createPublicClient().rpc("poten_casebook")
  if (error) console.error("[getPotenCasebookSize]", error.message)
  return (data as { size: number } | null)?.size ?? null
}

export interface ContestShowcase {
  photos: ContestPhoto[]
  spread: ContestSpread[]
  /** 공개한 사례집의 크기. 없으면 null */
  casebookSize: number | null
}

/** 한국체대 공모전 시상식 사진, 적용 현황, 사례집. 공개한 것만 읽습니다. */
export async function getContestShowcase(): Promise<ContestShowcase> {
  "use cache"
  cacheLife("hours")
  cacheTag(TAGS.contestWinners)

  if (!isSupabaseConfigured) return { photos: [], spread: [], casebookSize: null }

  const supabase = createPublicClient()
  const [photos, spread, casebook] = await Promise.all([
    supabase.from("contest_photos").select("id, width, height, caption, sort_order, is_published").eq("is_published", true).order("sort_order", { ascending: true }).order("created_at", { ascending: true }),
    supabase.from("contest_spread").select("id, winner_id, place, period, body, status").order("created_at", { ascending: true }),
    supabase.rpc("contest_casebook"),
  ])
  for (const r of [photos, spread, casebook]) if (r.error) console.error("[getContestShowcase]", r.error.message)
  return {
    photos: (photos.data ?? []) as ContestPhoto[],
    spread: (spread.data ?? []) as ContestSpread[],
    casebookSize: (casebook.data as { size: number } | null)?.size ?? null,
  }
}

export async function getPublishedCases(): Promise<CaseStudy[]> {
  "use cache"
  cacheLife("hours")
  cacheTag(TAGS.cases)

  if (!isSupabaseConfigured) return seedCases

  const { data, error } = await createPublicClient()
    .from("cases")
    .select("*")
    .eq("is_published", true)
    .order("sort_order", { ascending: true })
    .order("period_start", { ascending: false })

  if (error) {
    console.error("[getPublishedCases]", error.message)
    return []
  }
  return data.map(toCase)
}

export async function getCaseBySlug(slug: string): Promise<CaseStudy | null> {
  const cases = await getPublishedCases()
  return cases.find((c) => c.slug === slug && c.hasDetailPage) ?? null
}

export async function getPublishedShowcases(): Promise<Showcase[]> {
  "use cache"
  cacheLife("hours")
  cacheTag(TAGS.showcases)

  if (!isSupabaseConfigured) return seedShowcases

  const { data, error } = await createPublicClient()
    .from("showcases")
    .select("*")
    .eq("is_published", true)
    .order("sort_order", { ascending: true })

  if (error) {
    console.error("[getPublishedShowcases]", error.message)
    return []
  }
  return data.map(toShowcase)
}

export async function getStats(): Promise<SiteStat[]> {
  "use cache"
  cacheLife("hours")
  cacheTag(TAGS.stats)

  if (!isSupabaseConfigured) return seedStats

  const { data, error } = await createPublicClient()
    .from("site_stats")
    .select("*")
    .order("sort_order", { ascending: true })

  if (error || data.length === 0) {
    if (error) console.error("[getStats]", error.message)
    return seedStats
  }
  return data.map(toStat)
}

export async function getPublishedExperts(): Promise<Expert[]> {
  "use cache"
  cacheLife("hours")
  cacheTag(TAGS.experts)

  if (!isSupabaseConfigured) return seedExperts

  const { data, error } = await createPublicClient()
    .from("experts")
    .select("*")
    .eq("is_published", true)
    .order("sort_order", { ascending: true })

  if (error) {
    console.error("[getPublishedExperts]", error.message)
    return []
  }
  return data.map(toExpert)
}

export async function getExpertBySlug(slug: string): Promise<Expert | null> {
  const experts = await getPublishedExperts()
  return experts.find((e) => e.slug === slug) ?? null
}

export async function getPublishedPress(): Promise<PressItem[]> {
  "use cache"
  cacheLife("hours")
  cacheTag(TAGS.press)

  if (!isSupabaseConfigured) return seedPress

  const { data, error } = await createPublicClient()
    .from("press")
    .select("*")
    .eq("is_published", true)
    .order("published_at", { ascending: false, nullsFirst: false })
    .order("sort_order", { ascending: true })

  if (error) {
    console.error("[getPublishedPress]", error.message)
    return []
  }
  return data.map(toPress)
}

/** 공개된 채용 공고 (모집 중인 공고가 먼저) */
export async function getPublishedJobs(): Promise<JobPosting[]> {
  "use cache"
  cacheLife("hours")
  cacheTag(TAGS.jobs)

  if (!isSupabaseConfigured) return seedJobs

  const { data, error } = await createPublicClient()
    .from("jobs")
    .select("*")
    .eq("is_published", true)
    .order("is_open", { ascending: false })
    .order("sort_order", { ascending: true })

  if (error) {
    console.error("[getPublishedJobs]", error.message)
    return []
  }
  return data.map(toJob)
}

export async function getJobBySlug(slug: string): Promise<JobPosting | null> {
  const jobs = await getPublishedJobs()
  return jobs.find((j) => j.slug === slug) ?? null
}

/** 예시 표시를 끄면(오픈 시) 예시(가상) 기업은 목록에서 뺍니다. */
const showSamples = process.env.NEXT_PUBLIC_SHOW_DRAFT_MARKS !== "false"

/** 부트캠프 참여기업 목록 (camp /companies) */
export async function getPublishedBootcampCompanies(): Promise<BootcampCompany[]> {
  "use cache"
  cacheLife("hours")
  cacheTag(TAGS.bootcampCompanies)

  const list = isSupabaseConfigured ? await loadBootcampCompanies() : seedBootcampCompanies
  return showSamples ? list : list.filter((c) => !c.isSample)
}

async function loadBootcampCompanies(): Promise<BootcampCompany[]> {
  const { data, error } = await createPublicClient()
    .from("bootcamp_companies")
    .select("*")
    .eq("is_published", true)
    .order("sort_order", { ascending: true })
  if (error) {
    console.error("[getPublishedBootcampCompanies]", error.message)
    return []
  }
  return data.map(toBootcampCompany)
}

/** 참여대학 운영 사례 (camp /universities). 최근 운영 순 */
export async function getPublishedBootcampCohorts(): Promise<BootcampCohort[]> {
  "use cache"
  cacheLife("hours")
  cacheTag(TAGS.bootcampCohorts)

  if (!isSupabaseConfigured) return []

  const { data, error } = await createPublicClient()
    .from("bootcamp_cohorts")
    .select("*")
    .eq("is_published", true)
    .order("sort_order", { ascending: true })
    .order("period_start", { ascending: false, nullsFirst: false })

  if (error) {
    console.error("[getPublishedBootcampCohorts]", error.message)
    return []
  }
  return data.map(toBootcampCohort)
}

export async function getBootcampCohortBySlug(slug: string): Promise<BootcampCohort | null> {
  const list = await getPublishedBootcampCohorts()
  return list.find((c) => c.slug === slug) ?? null
}
