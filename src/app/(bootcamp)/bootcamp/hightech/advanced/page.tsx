import type { Metadata } from "next"
import { BootcampAdvancedProposal } from "@/components/site/bootcamp/BootcampAdvancedProposal"
import { bootcampAdvanced } from "@/content/site"

export const metadata: Metadata = {
  title: "첨단산업 부트캠프 · 첨단인재형 제안",
  description: bootcampAdvanced.description,
}

export default function BootcampHightechAdvancedPage() {
  return <BootcampAdvancedProposal bizKey="hightech" />
}
