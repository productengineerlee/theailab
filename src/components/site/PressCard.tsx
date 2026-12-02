import Image from "next/image"
import { ArrowUpRight, Newspaper } from "lucide-react"
import type { PressItem } from "@/lib/types"

/** 2025-11-09 → 2025.11.09 */
export function formatDate(date: string | null) {
  return date ? date.slice(0, 10).replaceAll("-", ".") : null
}

/** 언론 보도 카드. 누르면 기사 원문이 새 창으로 열립니다. */
export function PressCard({ item }: { item: PressItem }) {
  const date = formatDate(item.publishedAt)
  return (
    <a
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex h-full flex-col overflow-hidden rounded-2xl border bg-white transition hover:border-brand/40 hover:shadow-md"
    >
      <div className="relative aspect-video overflow-hidden bg-muted">
        {item.imageUrl ? (
          <Image
            src={item.imageUrl}
            alt=""
            width={640}
            height={360}
            unoptimized
            className="size-full object-cover transition duration-300 group-hover:scale-105"
          />
        ) : (
          <span className="flex size-full items-center justify-center bg-gradient-to-br from-brand-soft to-muted">
            <Newspaper className="size-10 text-brand/40" />
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        {item.category && (
          <span className="mb-2 self-start rounded-full bg-brand-soft px-2.5 py-0.5 text-xs font-semibold text-brand">
            {item.category}
          </span>
        )}
        <p className="flex flex-wrap items-center gap-x-2 text-sm text-muted-foreground">
          <span className="font-semibold text-brand">{item.outlet}</span>
          {date && (
            <>
              <span aria-hidden>·</span>
              <time dateTime={item.publishedAt ?? undefined}>{date}</time>
            </>
          )}
        </p>
        <h3 className="mt-2 line-clamp-2 text-lg leading-snug font-bold">{item.title}</h3>
        {item.summary && <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">{item.summary}</p>}
        <span className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-semibold text-brand group-hover:underline">
          기사 보기 <ArrowUpRight className="size-4" />
          <span className="sr-only">(새 창)</span>
        </span>
      </div>
    </a>
  )
}
