"use client"

import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { challengeHub, company } from "@/content/site"
import { mainHref, subsiteHref, toAppPath } from "@/lib/subsites"
import { cn } from "@/lib/utils"

/** AI 챌린지 구역 전용 머리글: 로고 + 챌린지 메뉴 + 운영 상담 */
export function ChallengeHeader() {
  const pathname = usePathname()
  // aichallenge 서브도메인에서는 주소에 /challenge가 없어서, 앱 안의 경로로 맞춘 뒤 비교합니다.
  const appPath = toAppPath(pathname, "/challenge")
  const isActive = (match: string) => (match === "/challenge" ? appPath === match : appPath.startsWith(match))

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-ink">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-5 md:h-18 md:px-8">
        <div className="flex min-w-0 items-center gap-3">
          <Link href={mainHref("/")} className="flex shrink-0 items-center" aria-label={`${company.name} 홈`}>
            <Image
              src="/images/theailab-logo.png"
              alt={company.nameEn}
              width={481}
              height={81}
              priority
              className="h-5 w-auto brightness-0 invert md:h-6"
            />
          </Link>
          <span aria-hidden className="h-4 w-px bg-white/25" />
          <Link href={subsiteHref("/challenge")} className="truncate text-sm font-semibold text-white md:text-[15px]">
            {challengeHub.brand}
          </Link>
        </div>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="챌린지 메뉴">
          {challengeHub.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "rounded-md px-3 py-2 text-[15px] font-medium transition-colors",
                isActive(item.match) ? "bg-white/10 text-white" : "text-white/70 hover:text-white",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Button asChild size="sm" className="shrink-0 bg-white text-primary hover:bg-white/90">
          <Link href={challengeHub.consult.href}>
            <span className="sm:hidden">{challengeHub.consult.shortLabel}</span>
            <span className="hidden sm:inline">{challengeHub.consult.label}</span>
          </Link>
        </Button>
      </div>

      {/* 모바일·태블릿: 메뉴를 둘째 줄에 둡니다. */}
      <nav className="flex gap-1 overflow-x-auto border-t border-white/10 px-3 py-1.5 lg:hidden" aria-label="챌린지 모바일 메뉴">
        {challengeHub.nav.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "shrink-0 rounded-md px-3 py-1.5 text-sm font-medium",
              isActive(item.match) ? "bg-white/10 text-white" : "text-white/70",
            )}
          >
            <span className="sm:hidden">{item.mobileLabel ?? item.label}</span>
            <span className="hidden sm:inline">{item.label}</span>
          </Link>
        ))}
      </nav>
    </header>
  )
}
