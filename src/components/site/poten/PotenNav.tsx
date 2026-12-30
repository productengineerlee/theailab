import Link from "next/link"
import { eduPoten, eduPotenForm } from "@/content/site"
import { subsiteHref } from "@/lib/subsites"
import { cn } from "@/lib/utils"

const base = `/challenge/${eduPoten.slug}`
const items = [
  { key: "home", href: base, label: eduPotenForm.nav.home },
  { key: "apply", href: `${base}/apply`, label: eduPotenForm.apply.title },
  { key: "my", href: `${base}/my`, label: eduPotenForm.my.title },
] as const

export type PotenNavKey = (typeof items)[number]["key"]

/** 에듀-포텐 화면끼리 오가는 메뉴 (안내·신청·내 신청) */
export function PotenNav({ current }: { current?: PotenNavKey }) {
  return (
    <nav aria-label={eduPotenForm.nav.label} className="border-b bg-white">
      <ul className="mx-auto flex w-full max-w-6xl gap-6 overflow-x-auto px-5 md:gap-8 md:px-8">
        {items.map((i) => (
          <li key={i.key} className="shrink-0">
            <Link
              href={subsiteHref(i.href)}
              aria-current={current === i.key ? "page" : undefined}
              className={cn(
                "block border-b-2 py-4 font-semibold transition-colors",
                current === i.key ? "border-brand text-brand" : "border-transparent text-muted-foreground hover:text-foreground",
              )}
            >
              {i.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
