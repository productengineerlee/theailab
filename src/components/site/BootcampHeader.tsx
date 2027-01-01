"use client"

import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { bootcamp, bootcampSchools, company } from "@/content/site"
import { mainHref, subsiteHref, toAppPath } from "@/lib/subsites"
import { cn } from "@/lib/utils"

/** 부트캠프 구역 전용 머리글: 로고 + 부트캠프 메뉴 + 제안 상담 */
export function BootcampHeader() {
  const pathname = usePathname()
  // camp 서브도메인에서는 주소에 /bootcamp가 없어서, 앱 안의 경로로 맞춘 뒤 비교합니다.
  const appPath = toAppPath(pathname, "/bootcamp")
  const inSchool = bootcampSchools.some((s) => appPath === `/bootcamp/${s.key}` || appPath.startsWith(`/bootcamp/${s.key}/`))
  const isActive = (match: string) => {
    if (match === "/bootcamp") return appPath === match
    return appPath.startsWith(match) || (match === "/bootcamp/schools" && inSchool)
  }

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
          <Link href={subsiteHref("/bootcamp")} className="truncate text-sm font-semibold text-white md:text-[15px]">
            AI 부트캠프
          </Link>
        </div>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="부트캠프 메뉴">
          {bootcamp.nav.slice(1).map((item) => (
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
          <Link href={bootcamp.consult.href}>
            <span className="sm:hidden">{bootcamp.consult.shortLabel}</span>
            <span className="hidden sm:inline">{bootcamp.consult.label}</span>
          </Link>
        </Button>
      </div>

      {/* 모바일·태블릿: 메뉴를 펼친 채 둘째 줄에 둡니다. */}
      <nav
        className="flex gap-0.5 overflow-x-auto border-t border-white/10 px-2 py-1.5 sm:gap-1 sm:px-3 lg:hidden"
        aria-label="부트캠프 모바일 메뉴"
      >
        {bootcamp.nav.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "shrink-0 rounded-md px-2.5 py-1.5 text-sm font-medium sm:px-3",
              isActive(item.match) ? "bg-white/10 text-white" : "text-white/70",
            )}
          >
            {/* 좁은 화면에서는 '부트캠프 홈'을 '홈'으로 줄여 다섯 메뉴가 한 줄에 들어가게 합니다. */}
            {"mobileLabel" in item ? (
              <>
                <span className="sm:hidden">{item.mobileLabel}</span>
                <span className="hidden sm:inline">{item.label}</span>
              </>
            ) : (
              item.label
            )}
          </Link>
        ))}
      </nav>
    </header>
  )
}
