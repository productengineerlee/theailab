import type { MetadataRoute } from "next"
import { getPublishedCases } from "@/lib/data"

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.theailab.co"

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages = ["", "/ax", "/education", "/experts", "/references", "/about", "/contact"].map((p) => ({
    url: `${siteUrl}${p}`,
    changeFrequency: "weekly" as const,
    priority: p === "" ? 1 : 0.8,
  }))
  const cases = (await getPublishedCases())
    .filter((c) => c.hasDetailPage && !c.isSample)
    .map((c) => ({ url: `${siteUrl}/references/${c.slug}`, changeFrequency: "monthly" as const, priority: 0.6 }))
  return [...pages, ...cases]
}
