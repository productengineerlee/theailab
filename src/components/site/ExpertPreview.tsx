import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ExpertBrowser } from "@/components/site/ExpertBrowser"
import { SectionHeader } from "@/components/site/Section"
import { getPublishedExperts } from "@/lib/data"
import type { ExpertArea } from "@/lib/types"

interface ExpertPreviewProps {
  area: ExpertArea
  eyebrow: string
  title: string
  description?: string
  limit?: number
}

/** 교육·AX 페이지에서 해당 분야 전문가 일부를 보여 주고 전문가 페이지로 연결 */
export async function ExpertPreview({ area, eyebrow, title, description, limit = 4 }: ExpertPreviewProps) {
  const experts = (await getPublishedExperts()).filter((e) => e.areas.includes(area)).slice(0, limit)
  if (experts.length === 0) return null

  return (
    <div>
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <SectionHeader eyebrow={eyebrow} title={title} description={description} className="mb-0 md:mb-0" />
        <Button asChild variant="outline" className="w-fit shrink-0">
          <Link href="/experts">
            전문가 전체 보기 <ArrowRight />
          </Link>
        </Button>
      </div>
      <div className="mt-10">
        <ExpertBrowser experts={experts} />
      </div>
    </div>
  )
}
