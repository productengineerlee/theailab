import type { Metadata } from "next"
import { BootcampAdvancedProposal } from "@/components/site/bootcamp/BootcampAdvancedProposal"
import { bootcampAdvanced } from "@/content/site"

export const metadata: Metadata = {
  title: "청년도약 부트캠프 · 첨단인재형 제안",
  description: bootcampAdvanced.description,
}

export default function BootcampYouthAdvancedPage() {
  return <BootcampAdvancedProposal bizKey="youth" />
}
