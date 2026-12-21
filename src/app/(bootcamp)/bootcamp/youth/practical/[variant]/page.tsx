import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { BootcampPracticalProposal } from "@/components/site/bootcamp/BootcampPracticalProposal"
import { bootcampPracticalVariants, getPracticalVariant } from "@/content/site"

export function generateStaticParams() {
  return bootcampPracticalVariants.filter((v) => v.biz === "youth").map((v) => ({ variant: v.key }))
}

export async function generateMetadata({
  params,
}: PageProps<"/bootcamp/youth/practical/[variant]">): Promise<Metadata> {
  const v = getPracticalVariant("youth", (await params).variant)
  if (!v) return { title: "청년도약 부트캠프 · 실전인재형 제안" }
  return { title: `청년도약 부트캠프 · 실전인재형 ${v.label} 구성안`, description: v.plan.description }
}

/** 청년도약 실전인재형 학과별 구성안 (예: 한양대 ERICA 청년도약) */
export default async function BootcampYouthPracticalVariantPage({
  params,
}: PageProps<"/bootcamp/youth/practical/[variant]">) {
  const { variant } = await params
  if (!getPracticalVariant("youth", variant)) notFound()
  return <BootcampPracticalProposal bizKey="youth" variant={variant} />
}
