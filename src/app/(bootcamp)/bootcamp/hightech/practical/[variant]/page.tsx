import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { BootcampPracticalProposal } from "@/components/site/bootcamp/BootcampPracticalProposal"
import { bootcampPracticalVariants, getPracticalVariant } from "@/content/site"

export function generateStaticParams() {
  return bootcampPracticalVariants.map((v) => ({ variant: v.key }))
}

export async function generateMetadata({
  params,
}: PageProps<"/bootcamp/hightech/practical/[variant]">): Promise<Metadata> {
  const v = getPracticalVariant((await params).variant)
  if (!v) return { title: "첨단산업 부트캠프 · 실전인재형 제안" }
  return { title: `첨단산업 부트캠프 · 실전인재형 ${v.label} 구성안`, description: v.plan.description }
}

/** 실전인재형 학과별 구성안 (예: BU사회학) */
export default async function BootcampHightechPracticalVariantPage({
  params,
}: PageProps<"/bootcamp/hightech/practical/[variant]">) {
  const { variant } = await params
  if (!getPracticalVariant(variant)) notFound()
  return <BootcampPracticalProposal bizKey="hightech" variant={variant} />
}
