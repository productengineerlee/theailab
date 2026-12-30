"use client"

import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"

interface ContestTabsProps {
  label: string
  /** 화면에 나오는 순서대로. id는 섹션 id와 같습니다. */
  items: readonly { id: string; label: string }[]
}

/** 머리글과 탭의 높이를 더한 값보다 조금 크게 둡니다. 섹션 윗선이 이 선을 지나면 그 섹션을 보는 것으로 봅니다. */
const LINE = 140

/** 대회 안내 화면의 섹션 탭. 머리글 밑에 붙어 있고, 지금 보고 있는 섹션을 표시합니다. */
export function ContestTabs({ label, items }: ContestTabsProps) {
  const [active, setActive] = useState<string | undefined>(items[0]?.id)
  const list = useRef<HTMLUListElement>(null)

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const passed = items.filter((i) => (document.getElementById(i.id)?.getBoundingClientRect().top ?? Infinity) <= LINE)
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
      setActive((atEnd ? items.at(-1) : (passed.at(-1) ?? items[0]))?.id)
    }
    const request = () => {
      frame ||= requestAnimationFrame(update)
    }
    request()
    window.addEventListener("scroll", request, { passive: true })
    window.addEventListener("resize", request)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("scroll", request)
      window.removeEventListener("resize", request)
    }
  }, [items])

  // 좁은 화면에서 탭이 넘치면 지금 탭이 보이게 옆으로만 옮깁니다.
  useEffect(() => {
    const ul = list.current
    const tab = ul?.querySelector<HTMLElement>("[aria-current]")
    if (ul && tab) ul.scrollTo({ left: tab.offsetLeft - (ul.clientWidth - tab.offsetWidth) / 2 })
  }, [active])

  return (
    <nav aria-label={label} className="sticky top-16 z-40 border-b bg-white md:top-18">
      <ul ref={list} className="relative mx-auto flex w-full max-w-6xl overflow-x-auto px-2 [scrollbar-width:none] md:gap-3 md:px-5">
        {items.map((i) => (
          <li key={i.id} className="shrink-0">
            <a
              href={`#${i.id}`}
              aria-current={active === i.id ? "location" : undefined}
              className={cn(
                "block border-b-2 px-3 py-3 text-sm font-semibold transition-colors outline-none focus-visible:bg-muted md:py-3.5 md:text-base",
                active === i.id ? "border-brand text-brand" : "border-transparent text-muted-foreground hover:text-foreground",
              )}
            >
              {i.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
