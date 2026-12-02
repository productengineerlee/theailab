import type { Metadata } from "next"
import { Suspense } from "react"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ConsultBand } from "@/components/site/ConsultBand"
import { ExpertAreaBadges, ExpertAvatar, ExpertDetails } from "@/components/site/expertParts"
import { Section } from "@/components/site/Section"
import { getExpertBySlug, getPublishedExperts } from "@/lib/data"

export async function generateStaticParams() {
  const experts = await getPublishedExperts()
  const params = experts.map((e) => ({ slug: e.slug }))
  // 전문가가 하나도 없을 때도 빌드가 되도록 자리표시 값을 둡니다(해당 경로는 404).
  return params.length > 0 ? params : [{ slug: "__none__" }]
}

export async function generateMetadata({ params }: PageProps<"/experts/[slug]">): Promise<Metadata> {
  const { slug } = await params
  const expert = await getExpertBySlug(slug)
  if (!expert) return { title: "전문가" }
  return {
    title: `${expert.name} | 전문가`,
    description: expert.summary || `${expert.name} ${expert.title}`.trim(),
  }
}

export default function ExpertDetailPage({ params }: PageProps<"/experts/[slug]">) {
  return (
    <Suspense fallback={<div className="min-h-[60vh] bg-ink" />}>
      <ExpertDetail params={params} />
    </Suspense>
  )
}

async function ExpertDetail({ params }: { params: PageProps<"/experts/[slug]">["params"] }) {
  const { slug } = await params
  const expert = await getExpertBySlug(slug)
  if (!expert) notFound()

  return (
    <>
      {/* 상단: 남색 배경 위에 이름·직함 */}
      <section className="bg-ink text-white">
        <div className="mx-auto w-full max-w-6xl px-5 pt-28 pb-10 md:px-8 md:pt-32">
          <Link href="/experts" className="inline-flex items-center gap-1 text-sm text-white/60 hover:text-white">
            <ArrowLeft className="size-4" /> 전문가 목록
          </Link>
        </div>
      </section>

      <Section className="pt-0 md:pt-0">
        <div className="-mt-6 grid gap-8 md:grid-cols-[16rem_1fr] md:gap-12">
          <div>
            <ExpertAvatar expert={expert} className="max-md:max-w-56 border-4 border-white shadow-md" />
          </div>
          <div className="md:pt-10">
            <div className="flex flex-wrap gap-1.5">
              <ExpertAreaBadges expert={expert} />
            </div>
            <h1 className="mt-3 text-3xl font-bold md:text-4xl">{expert.name}</h1>
            {expert.title && <p className="mt-1 font-medium text-muted-foreground">{expert.title}</p>}
            {expert.summary && <p className="mt-5 text-lg leading-relaxed">{expert.summary}</p>}
            <ExpertDetails expert={expert} />
            <Button asChild size="lg" className="mt-10">
              <Link href="/contact?type=education">
                이 강사와 교육 상담하기 <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
      </Section>

      <ConsultBand title="우리 조직에 맞는 강사진을 추천해 드립니다" />
    </>
  )
}
