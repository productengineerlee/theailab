import type { Metadata } from "next"
import { BootcampPracticalProposal } from "@/components/site/bootcamp/BootcampPracticalProposal"
import { bootcampPracticalDefaultKey, getPracticalVariant } from "@/content/site"

export const metadata: Metadata = {
  title: "첨단산업 부트캠프 · 실전인재형 제안",
  description: getPracticalVariant("hightech", bootcampPracticalDefaultKey)?.plan.description,
}

/** 첨단산업 실전인재형. 기본 구성안(bootcampPracticalDefaultKey)을 바로 보여 줍니다. */
export default function BootcampHightechPracticalPage() {
  return <BootcampPracticalProposal bizKey="hightech" variant={bootcampPracticalDefaultKey} />
}
