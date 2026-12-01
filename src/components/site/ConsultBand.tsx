import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

interface ConsultBandProps {
  title?: string
  description?: string
}

/** 모든 페이지 하단의 상담 유도 띠 */
export function ConsultBand({
  title = "우리 조직에서는 어디부터 시작하면 좋을까요?",
  description = "업무와 목표를 알려 주시면 교육과 AX 범위를 함께 정리해 드립니다. 상담은 무료입니다.",
}: ConsultBandProps) {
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
          <div className="flex flex-wrap gap-3">
            <Button asChild size="lg" className="bg-white text-primary hover:bg-white/90">
              <Link href="/contact?type=ax">
                AX 상담 <ArrowRight />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white"
            >
              <Link href="/contact?type=education">교육 상담</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
