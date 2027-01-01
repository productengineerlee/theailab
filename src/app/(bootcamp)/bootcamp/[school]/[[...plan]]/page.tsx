import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { BootcampPracticalProposal } from "@/components/site/bootcamp/BootcampPracticalProposal"
import { SCHOOL_PLAN_TYPE } from "@/components/site/bootcamp/BootcampSchool"
import { bootcampPracticalVariants, bootcampSchools, getBootcampBusiness, getSchoolPlans } from "@/content/site"

export function generateStaticParams() {
  return bootcampPracticalVariants.map((v) => ({
    school: v.school,
    plan: getSchoolPlans(v.school)[0] === v ? [] : [v.biz, SCHOOL_PLAN_TYPE],
  }))
}

/** /ajou → 첫 구성안, /hanyang-erica/youth/practical → 그 사업·유형의 구성안 */
function findPlan(school: string, plan: string[] = []) {
  const plans = getSchoolPlans(school)
  if (plan.length === 0) return plans[0]
  const [biz, type, ...rest] = plan
  if (type !== SCHOOL_PLAN_TYPE || rest.length > 0) return undefined
  return plans.find((p) => p.biz === biz)
}

export async function generateMetadata({ params }: PageProps<"/bootcamp/[school]/[[...plan]]">): Promise<Metadata> {
  const { school, plan } = await params
  const found = findPlan(school, plan)
  if (!found) return { title: "학교별 제안 | AI 부트캠프" }
  const name = bootcampSchools.find((s) => s.key === found.school)!.name
  return { title: `${name} ${getBootcampBusiness(found.biz).name} 제안`, description: found.plan.description }
}

/** 학교별 제안 페이지: 학교 → 사업 → 유형 */
export default async function BootcampSchoolPage({ params }: PageProps<"/bootcamp/[school]/[[...plan]]">) {
  const { school, plan } = await params
  const found = findPlan(school, plan)
  if (!found) notFound()
  return <BootcampPracticalProposal bizKey={found.biz} plan={found} />
}
