"use client"

import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"
import { Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { company, nav } from "@/content/site"
import { cn } from "@/lib/utils"

export function Header() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  // 모든 페이지가 남색 히어로로 시작하므로, 메뉴도 스크롤과 관계없이 같은 남색으로 고정합니다.
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-ink">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-5 md:h-18 md:px-8">
        <Link href="/" className="flex items-center" aria-label={`${company.name} 홈`}>
          <Image
            src="/images/theailab-logo.png"
            alt={company.nameEn}
            width={481}
            height={81}
            priority
            className="h-6 w-auto brightness-0 invert md:h-7"
          />
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="주요 메뉴">
          {nav.map((item) => {
            const active = pathname.startsWith(item.href)
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-md px-3 py-2 text-[15px] font-medium transition-colors",
                  active ? "bg-white/10 text-white" : "text-white/70 hover:text-white",
                )}
              >
                {item.label}
              </Link>
            )
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Button
            asChild
            size="sm"
            className="hidden bg-white text-primary hover:bg-white/90 sm:inline-flex"
          >
            <Link href="/contact">상담 요청</Link>
          </Button>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="text-white hover:bg-white/10 hover:text-white md:hidden"
                aria-label="메뉴 열기"
              >
                <Menu className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-72">
              <SheetHeader>
                <SheetTitle>메뉴</SheetTitle>
              </SheetHeader>
              <nav className="flex flex-col gap-1 px-4" aria-label="모바일 메뉴">
                {nav.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "rounded-md px-3 py-3 text-base font-medium hover:bg-muted",
                      pathname.startsWith(item.href) && "text-brand",
                    )}
                  >
                    {item.label}
                  </Link>
                ))}
                <Button asChild className="mt-4">
                  <Link href="/contact" onClick={() => setOpen(false)}>
                    상담 요청
                  </Link>
                </Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
