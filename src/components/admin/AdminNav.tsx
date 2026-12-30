"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Suspense } from "react"
import {
  BarChart3,
  Bot,
  BriefcaseBusiness,
  Building2,
  Factory,
  FolderKanban,
  GraduationCap,
  LayoutDashboard,
  MessageSquareText,
  Newspaper,
  Sparkles,
  Trophy,
  Users,
} from "lucide-react"
import { cn } from "@/lib/utils"

const items = [
  { href: "/admin", label: "대시보드", icon: LayoutDashboard, exact: true },
  { href: "/admin/inquiries", label: "상담 관리", icon: MessageSquareText },
  { href: "/admin/contest", label: "2026 한국체대 공모전", icon: Trophy },
  { href: "/admin/edu-poten", label: "2026 이노 에듀-포텐", icon: Sparkles },
  { href: "/admin/partners", label: "참여기업 신청", icon: Building2 },
  { href: "/admin/bootcamp-companies", label: "참여기업 목록", icon: Factory },
  { href: "/admin/bootcamp-cohorts", label: "참여대학 운영 사례", icon: GraduationCap },
  { href: "/admin/cases", label: "레퍼런스", icon: FolderKanban },
  { href: "/admin/experts", label: "전문가", icon: Users },
  { href: "/admin/showcases", label: "결과물 예시", icon: Bot },
  { href: "/admin/stats", label: "실적 숫자", icon: BarChart3 },
  { href: "/admin/press", label: "언론 보도", icon: Newspaper },
  { href: "/admin/jobs", label: "채용 공고", icon: BriefcaseBusiness },
]

/** usePathname은 요청 시점 값이라 Suspense 안에서 읽고, 그 전에는 강조 없이 보여 줍니다. */
export function AdminNav() {
  return (
    <Suspense fallback={<AdminNavLinks pathname={null} />}>
      <ActiveAdminNav />
    </Suspense>
  )
}

function ActiveAdminNav() {
  return <AdminNavLinks pathname={usePathname()} />
}

function AdminNavLinks({ pathname }: { pathname: string | null }) {
  return (
    <nav className="flex gap-1 overflow-x-auto md:flex-col" aria-label="관리자 메뉴">
      {items.map(({ href, label, icon: Icon, exact }) => {
        const active = pathname != null && (exact ? pathname === href : pathname.startsWith(href))
        return (
          <Link
            key={href}
            href={href}
            className={cn(
              "flex shrink-0 items-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition",
              active ? "bg-primary text-primary-foreground" : "text-foreground/70 hover:bg-muted hover:text-foreground",
            )}
          >
            <Icon className="size-4" />
            {label}
          </Link>
        )
      })}
    </nav>
  )
}
