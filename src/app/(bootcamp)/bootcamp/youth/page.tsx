import type { Metadata } from "next"
import { BootcampBusinessPage } from "@/components/site/bootcamp/BootcampBusinessPage"
import { getBootcampBusiness } from "@/content/site"

export const metadata: Metadata = {
  title: "청년도약 부트캠프",
  description: getBootcampBusiness("youth").hero.description,
}

export default function BootcampYouthPage() {
  return <BootcampBusinessPage bizKey="youth" />
}
