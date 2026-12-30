"use client"

import { ChevronRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useSyncExternalStore } from "react"
import { Button } from "@/components/ui/button"
import { challengeHub, company } from "@/content/site"
import { applyPhase } from "@/lib/contest"
import { potenApplyPhase } from "@/lib/poten"
import { mainHref, subsiteHref, toAppPath } from "@/lib/subsites"
import { cn } from "@/lib/utils"

/**
 * AI 챌린지 구역 전용 머리글.
 * - 챌린지 홈·상담: 로고 + AI 챌린지 + 대회 목록·운영 상담
 * - 대회 화면: 로고 + AI 챌린지 › 대회 이름 + 내 신청 확인·참가 신청. 섹션 메뉴는 본문 위 탭(ContestTabs)에 둡니다.
 * - 신청 화면이 없는 대회(my: false): 버튼 대신 섹션 메뉴를 머리글에 둡니다.
 * 기관용 운영 상담은 공모전 참가 문의로 오해할 수 있어, 대회 화면에는 두지 않습니다.
 */
const applyPhases: Record<string, () => string> = { "knsu-2026": applyPhase, "edu-poten": potenApplyPhase }
const noSubscribe = () => () => {}

export function ChallengeHeader() {
  const pathname = usePathname()
  // aichal 서브도메인에서는 주소에 /challenge가 없어서, 앱 안의 경로로 맞춘 뒤 비교합니다.
  const appPath = toAppPath(pathname, "/challenge")
  const contest = challengeHub.contests.find((c) => {
    const base = `/challenge/${c.slug}`
    return appPath === base || appPath.startsWith(`${base}/`)
  })
  const contestBase = contest && `/challenge/${contest.slug}`
  const myPath = contest?.my ? `${contestBase}/my` : undefined
  const applyPath = myPath && `${contestBase}/apply`
  // 신청 기간은 접속한 시각으로 판단합니다. 알기 전(null)에는 자리만 잡아 두어 화면이 밀리지 않게 합니다.
  const applyOpen = useSyncExternalStore<boolean | null>(
    noSubscribe,
    () => !!contest && applyPhases[contest.slug]?.() === "open",
    () => null,
  )
  const items = myPath
    ? []
    : contest
      ? challengeHub.contestNav.map((s) => ({ href: subsiteHref(`${contestBase}#${s.id}`), label: s.label, active: false }))
      : challengeHub.nav.map((n) => ({ href: n.href, label: n.label, active: appPath === n.match }))
  const navLabel = contest ? `${contest.label} 메뉴` : "챌린지 메뉴"

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-ink">
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-5 md:h-18 md:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <Link href={mainHref("/")} className="flex shrink-0 items-center" aria-label={`${company.name} 홈`}>
              <Image src="/images/theailab-logo.png" alt={company.nameEn} width={481} height={81} priority className="h-5 w-auto brightness-0 invert md:h-6" />
            </Link>
            <span aria-hidden className={cn("h-4 w-px bg-white/25", myPath && "hidden sm:block")} />
            <Link
              href={subsiteHref("/challenge")}
              className={cn(
                "shrink-0 text-sm font-semibold md:text-[15px]",
                // 휴대폰에서는 버튼 두 개가 들어가도록 뺍니다. 챌린지 홈은 화면 아래 '다른 대회 보기'로 갑니다.
                myPath && "hidden sm:block",
                contest ? "text-white/70 transition-colors hover:text-white" : "text-white",
              )}
            >
              {challengeHub.brand}
            </Link>
            {contest && contestBase && (
              // 좁은 화면에서는 페이지 제목에 대회 이름이 크게 나오므로 뺍니다.
              <div className="hidden min-w-0 items-center gap-2 sm:flex">
                <ChevronRight aria-hidden className="size-4 shrink-0 text-white/40" />
                <Link href={subsiteHref(contestBase)} className="truncate text-sm font-semibold text-white md:text-[15px]">
                  <span className="xl:hidden">{contest.shortLabel}</span>
                  <span className="hidden xl:inline">{contest.label}</span>
                </Link>
              </div>
            )}
          </div>

          <div className="flex shrink-0 items-center gap-2">
            {items.length > 0 && (
              <nav className="hidden items-center lg:flex" aria-label={navLabel}>
                {items.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    aria-current={item.active ? "page" : undefined}
                    className={cn(
                      "rounded-md px-3 py-2 text-[15px] font-medium transition-colors",
                      item.active ? "bg-white/10 text-white" : "text-white/70 hover:text-white",
                    )}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            )}
            {myPath && (
              <Button
                asChild
                size="sm"
                className={
                  applyOpen === false ? "bg-white text-primary hover:bg-white/90" : "border border-white/40 bg-transparent text-white hover:bg-white/10"
                }
              >
                <Link href={subsiteHref(myPath)} aria-label={challengeHub.myLabel} aria-current={appPath === myPath ? "page" : undefined}>
                  <span className="sm:hidden">{challengeHub.myShortLabel}</span>
                  <span className="hidden sm:inline">{challengeHub.myLabel}</span>
                </Link>
              </Button>
            )}
            {applyPath && applyOpen !== false && (
              <Button asChild size="sm" className={cn("bg-white text-primary hover:bg-white/90", applyOpen === null && "invisible")}>
                <Link href={subsiteHref(applyPath)} aria-current={appPath === applyPath ? "page" : undefined}>
                  {challengeHub.applyLabel}
                </Link>
              </Button>
            )}
          </div>
        </div>

        {/* 모바일·태블릿: 메뉴를 둘째 줄에 둡니다. */}
        {items.length > 0 && (
          <nav className="flex gap-0.5 overflow-x-auto border-t border-white/10 px-2 py-1.5 sm:gap-1 sm:px-5 lg:hidden" aria-label={navLabel}>
            {items.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                aria-current={item.active ? "page" : undefined}
                className={cn("shrink-0 rounded-md px-3 py-1.5 text-sm font-medium", item.active ? "bg-white/10 text-white" : "text-white/70")}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        )}
      </header>
      {/* 둘째 줄이 있으면 그만큼 남색 여백을 둡니다. */}
      {items.length > 0 && <div aria-hidden className="h-10 bg-ink lg:hidden" />}
    </>
  )
}
