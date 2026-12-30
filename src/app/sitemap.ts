import type { MetadataRoute } from "next"
import { getPublishedCases, getPublishedExperts, getPublishedJobs } from "@/lib/data"
import { subsiteHref } from "@/lib/subsites"

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.theailab.co"

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages = ["", "/ax", "/education", "/experts", "/references", "/about", "/news", "/careers", "/contact", "/bootcamp", "/bootcamp/hightech/advanced", "/bootcamp/hightech/practical", "/bootcamp/hightech/practical/ajou-v1", "/bootcamp/hightech/practical/bu-sociology", "/bootcamp/hightech/practical/hanyang-erica", "/bootcamp/youth/practical/hanyang-erica", "/bootcamp/youth/advanced", "/bootcamp/youth/practical", "/bootcamp/consult", "/bootcamp/universities", "/bootcamp/companies", "/bootcamp/companies/apply", "/challenge", "/challenge/knsu-2026", "/challenge/knsu-2026/apply", "/challenge/consult"].map((p) => ({
    // 서브도메인이 켜진 구역은 서브도메인 주소로 (src/lib/subsites.ts)
    url: subsiteHref(p) === p ? `${siteUrl}${p}` : subsiteHref(p),
    changeFrequency: "weekly" as const,
    priority: p === "" ? 1 : 0.8,
  }))
  const cases = (await getPublishedCases())
    .filter((c) => c.hasDetailPage && !c.isSample)
    .map((c) => ({ url: `${siteUrl}/references/${c.slug}`, changeFrequency: "monthly" as const, priority: 0.6 }))
  const experts = (await getPublishedExperts())
    .filter((e) => !e.isSample)
    .map((e) => ({ url: `${siteUrl}/experts/${e.slug}`, changeFrequency: "monthly" as const, priority: 0.5 }))
  const jobs = (await getPublishedJobs())
    .filter((j) => !j.isSample)
    .map((j) => ({ url: `${siteUrl}/careers/${j.slug}`, changeFrequency: "weekly" as const, priority: 0.5 }))
  return [...pages, ...cases, ...experts, ...jobs]
}
