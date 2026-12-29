"use client"

import Link from "next/link"
import { usePathname, useSearchParams } from "next/navigation"
import { useEffect, useRef } from "react"
import { MENTORING_CAPACITY } from "@/lib/contest"
import { cn } from "@/lib/utils"

export interface ContestAdminCounts {
  entries: number
  waiting: number
  selected: number
  mentoring: number
  works: number
}

const BASE = "/admin/contest"

const menu = (c?: ContestAdminCounts) => [
  { href: BASE, label: "참가 신청", count: c && `${c.entries}` },
  { href: `${BASE}?tab=topics`, label: "주제 컨설팅", count: c && `회신 대기 ${c.waiting}` },
  { href: `${BASE}?tab=mentoring`, label: "멘토링 선발", count: c && `${c.selected}/${MENTORING_CAPACITY} (신청 ${c.mentoring})` },
  { href: `${BASE}?tab=works`, label: "작품 제출", count: c && `${c.works}/${c.entries}` },
  { href: `${BASE}/review`, label: "심사·집계" },
  { href: `${BASE}/survey`, label: "만족도 조사·마일리지" },
  { href: `${BASE}/showcase`, label: "사진·사례집·적용 현황" },
  { href: `${BASE}/purge`, label: "개인정보 파기" },
]

interface ContestAdminNavLinksProps {
  /** 지금 보는 화면의 주소. 아직 모르면 비워 둡니다. */
  current?: string
  counts?: ContestAdminCounts
}

/** 공모전 관리 화면 어디서나 위쪽에 고정되는 메뉴 */
export function ContestAdminNavLinks({ current, counts }: ContestAdminNavLinksProps) {
  const list = useRef<HTMLUListElement>(null)
  // 휴대폰에서는 메뉴가 한 줄로 밀리므로, 지금 보는 메뉴가 보이게 옮깁니다.
  useEffect(() => {
    const ul = list.current
    const on = ul?.querySelector<HTMLElement>("[aria-current]")
    if (ul && on) ul.scrollTo({ left: on.offsetLeft - (ul.clientWidth - on.offsetWidth) / 2 })
  }, [current, counts])

  return (
    <nav aria-label="공모전 관리 메뉴" className="sticky top-2 z-20 mb-6 rounded-xl border bg-white p-1.5 shadow-sm">
      <ul ref={list} className="flex gap-1 overflow-x-auto [scrollbar-width:none] md:flex-wrap">
        {menu(counts).map(({ href, label, count }) => (
          <li key={href} className="shrink-0">
            <Link
              href={href}
              aria-current={current === href ? "page" : undefined}
              className={cn(
                "block rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                current === href ? "bg-brand-soft text-brand" : "text-foreground/70 hover:bg-muted hover:text-foreground",
              )}
            >
              {label}
              {count && <span className="ml-1.5 text-xs font-semibold opacity-75">{count}</span>}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}

/** 주소를 읽으므로 Suspense 안에서 씁니다. */
export function ContestAdminNav({ counts }: { counts?: ContestAdminCounts }) {
  const pathname = usePathname()
  const tab = useSearchParams().get("tab")
  const known = tab === "topics" || tab === "mentoring" || tab === "works"
  return <ContestAdminNavLinks current={pathname === BASE && known ? `${BASE}?tab=${tab}` : pathname} counts={counts} />
}
