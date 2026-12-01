"use client"

import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"
import { ArrowUpRight, Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { company, nav } from "@/content/site"
import { cn } from "@/lib/utils"

export function Header() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  // 상단이 어두운 히어로라서, 스크롤 전에는 흰 글씨로 표시합니다.
  const solid = scrolled || open

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        solid ? "border-b bg-white/90 backdrop-blur" : "bg-transparent",
      )}
    >
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-5 md:h-18 md:px-8">
        <Link href="/" className="flex items-center" aria-label={`${company.name} 홈`}>
          <Image
            src="/images/theailab-logo.png"
            alt={company.nameEn}
            width={481}
            height={81}
            priority
            className={cn("h-6 w-auto transition md:h-7", !solid && "brightness-0 invert")}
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
                  solid ? "text-foreground/80 hover:text-foreground" : "text-white/80 hover:text-white",
                  active && (solid ? "text-brand" : "text-white"),
                )}
              >
                {item.label}
              </Link>
            )
          })}
          <a
            href={company.codingxUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              "flex items-center gap-0.5 rounded-md px-3 py-2 text-[15px] font-medium transition-colors",
              solid ? "text-foreground/60 hover:text-foreground" : "text-white/60 hover:text-white",
            )}
          >
            codingx.ai
            <ArrowUpRight className="size-3.5" />
          </a>
        </nav>

        <div className="flex items-center gap-2">
          <Button
            asChild
            size="sm"
            className={cn(
              "hidden sm:inline-flex",
              !solid && "bg-white text-primary hover:bg-white/90",
            )}
          >
            <Link href="/contact">상담 요청</Link>
          </Button>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className={cn("md:hidden", !solid && "text-white hover:bg-white/10 hover:text-white")}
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
                <a
                  href={company.codingxUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 rounded-md px-3 py-3 text-base font-medium text-muted-foreground hover:bg-muted"
                >
                  codingx.ai <ArrowUpRight className="size-4" />
                </a>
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
