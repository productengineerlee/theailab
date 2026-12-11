import { BootcampHeader } from "@/components/site/BootcampHeader"
import { Footer } from "@/components/site/Footer"

/**
 * 대학 부트캠프 구역. 홈페이지 메뉴 대신 부트캠프 전용 머리글만 보여,
 * 대학 담당자가 제안서만 보도록 합니다. (나중에 bootcamp.theailab.co로 연결 예정)
 */
export default function BootcampLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <BootcampHeader />
      {/* 모바일·태블릿 머리글은 메뉴 줄이 하나 더 있어, 그만큼 남색 여백을 둡니다. */}
      <div aria-hidden className="h-10 bg-ink lg:hidden" />
      <main className="flex-1">{children}</main>
      <Footer />
    </>
  )
}
