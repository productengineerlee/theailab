import type { Metadata } from "next"
import { BootcampBusinessPage } from "@/components/site/bootcamp/BootcampBusinessPage"
import { getBootcampBusiness } from "@/content/site"

export const metadata: Metadata = {
  title: "첨단산업 부트캠프",
  description: getBootcampBusiness("hightech").hero.description,
}

export default function BootcampHightechPage() {
  return <BootcampBusinessPage bizKey="hightech" />
}
