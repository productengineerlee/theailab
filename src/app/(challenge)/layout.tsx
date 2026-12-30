import { ChallengeHeader } from "@/components/site/challenge/ChallengeHeader"
import { Footer } from "@/components/site/Footer"

/**
 * AI 챌린지 구역 (경진대회·해커톤·캡스톤). 홈페이지 메뉴 대신 챌린지 전용 머리글만 보입니다.
 * aichal.theailab.co 서브도메인으로도 엽니다(src/lib/subsites.ts).
 */
export default function ChallengeLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ChallengeHeader />
      <main className="flex-1">{children}</main>
      <Footer external />
    </>
  )
}
