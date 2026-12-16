import type { MetadataRoute } from "next"
import { getPublishedCases, getPublishedExperts, getPublishedJobs } from "@/lib/data"

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.theailab.co"

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages = ["", "/ax", "/education", "/experts", "/references", "/about", "/news", "/careers", "/contact", "/bootcamp", "/bootcamp/hightech", "/bootcamp/hightech/advanced", "/bootcamp/hightech/practical", "/bootcamp/youth", "/bootcamp/youth/advanced", "/bootcamp/youth/practical", "/bootcamp/consult", "/bootcamp/partner"].map((p) => ({
    url: `${siteUrl}${p}`,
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
