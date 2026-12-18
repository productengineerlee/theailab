import Link from "next/link"
import { ArrowRight, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SentenceLines } from "@/components/site/SentenceLines"
import { consultBand } from "@/content/site"
import type { InquiryType } from "@/lib/types"

interface ConsultBandProps {
  title?: string
  description?: string
  /** 상담 폼에서 미리 선택할 문의 유형. 없으면 방문자가 폼에서 고릅니다. */
  inquiryType?: InquiryType
  /** 전용 상담 페이지가 있는 구역(예: AI 챌린지)에서 상담 주소를 바꿀 때 */
  href?: string
  /** 오른쪽 '상담에서 받아 가시는 것' 목록 */
  benefits?: readonly string[]
  cta?: string
}

/** 모든 페이지 하단의 상담 유도 띠: 질문 + 상담하면 받는 것 + 상담 요청 버튼 */
export function ConsultBand({
  title = consultBand.title,
  description = consultBand.description,
  inquiryType,
  href: hrefProp,
  benefits = consultBand.benefits,
  cta = consultBand.cta,
}: ConsultBandProps) {
  const href = hrefProp ?? (inquiryType ? `/contact?type=${inquiryType}` : "/contact")
  return (
    <section className="bg-ink text-white">
      <div className="relative mx-auto w-full max-w-6xl overflow-hidden px-5 py-16 md:px-8 md:py-20">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_90%_at_100%_100%,oklch(0.55_0.21_272/0.4),transparent_70%)]"
        />
        <div className="relative grid gap-10 md:grid-cols-[1.2fr_1fr] md:items-center md:gap-16">
          <div>
            <h2 className="text-2xl leading-snug font-bold text-balance md:text-4xl md:leading-tight">
              <SentenceLines>{title}</SentenceLines>
            </h2>
            <p className="mt-4 leading-relaxed text-white/70">{description}</p>
            <Button asChild size="lg" className="mt-8 w-fit bg-white text-primary hover:bg-white/90">
              <Link href={href}>
                {cta} <ArrowRight />
              </Link>
            </Button>
          </div>

          <div className="rounded-2xl border border-white/15 bg-white/5 p-6 md:p-8">
            <p className="text-sm font-semibold text-indigo-200">상담에서 받아 가시는 것</p>
            <ul className="mt-4 space-y-3.5">
              {benefits.map((b) => (
                <li key={b} className="flex gap-3 font-medium">
                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-brand">
                    <Check className="size-3.5" />
                  </span>
                  {b}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
