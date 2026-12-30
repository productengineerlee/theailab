import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { challengeHub } from "@/content/site"

/** 대회 안내 화면 맨 아래: 챌린지 홈의 대회 목록으로 가는 버튼 */
export function OtherContests() {
  return (
    <div className="border-t bg-white">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-start gap-4 px-5 py-8 sm:flex-row sm:items-center sm:justify-between md:px-8">
        <p className="leading-relaxed text-muted-foreground">{challengeHub.others.description}</p>
        <Button asChild size="lg" variant="outline" className="shrink-0">
          <Link href={challengeHub.others.href}>
            {challengeHub.others.label} <ArrowRight />
          </Link>
        </Button>
      </div>
    </div>
  )
}
