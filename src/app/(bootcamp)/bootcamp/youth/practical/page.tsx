import type { Metadata } from "next"
import { BootcampPracticalProposal } from "@/components/site/bootcamp/BootcampPracticalProposal"
import { bootcampPractical } from "@/content/site"

export const metadata: Metadata = {
  title: "청년도약 부트캠프 · 실전인재형 제안",
  description: bootcampPractical.description,
}

export default function BootcampYouthPracticalPage() {
  return <BootcampPracticalProposal bizKey="youth" />
}
