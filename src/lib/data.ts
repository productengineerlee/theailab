import { cacheLife, cacheTag } from "next/cache"
import { seedCases, seedExperts, seedShowcases, seedStats } from "@/content/seed"
import { toCase, toExpert, toShowcase, toStat } from "@/lib/mappers"
import { isSupabaseConfigured } from "@/lib/supabase/env"
import { createPublicClient } from "@/lib/supabase/public"
import type { CaseStudy, Expert, Showcase, SiteStat } from "@/lib/types"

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
} as const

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
