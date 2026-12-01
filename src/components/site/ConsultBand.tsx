import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { InquiryType } from "@/lib/types"

interface ConsultBandProps {
  title?: string
  description?: string
  /** 상담 폼에서 미리 선택할 문의 유형. 없으면 방문자가 폼에서 고릅니다. */
  inquiryType?: InquiryType
}

/** 모든 페이지 하단의 상담 유도 띠 */
export function ConsultBand({
  title = "우리 조직에서는 어디부터 시작하면 좋을까요?",
  description = "업무와 목표를 알려 주시면 교육과 AX 범위를 함께 정리해 드립니다. 상담은 무료입니다.",
  inquiryType,
}: ConsultBandProps) {
  const href = inquiryType ? `/contact?type=${inquiryType}` : "/contact"
  return (
    <section className="bg-ink text-white">
      <div className="relative mx-auto w-full max-w-6xl overflow-hidden px-5 py-16 md:px-8 md:py-20">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_90%_at_100%_100%,oklch(0.55_0.21_272/0.4),transparent_70%)]"
        />
        <div className="relative flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-2xl leading-snug font-bold md:text-3xl">{title}</h2>
            <p className="mt-3 text-white/70">{description}</p>
          </div>
          <Button asChild size="lg" className="w-fit shrink-0 bg-white text-primary hover:bg-white/90">
            <Link href={href}>
              상담 요청하기 <ArrowRight />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
