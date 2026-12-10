import Image from "next/image"
import { Bot } from "lucide-react"
import { DraftBadge } from "@/components/site/DraftBadge"
import { CLIENT_TYPE_LABEL, type Showcase } from "@/lib/types"

/** 교육 결과물(수강생이 만든 에이전트) 카드. 화면 캡처가 있으면 위에 보여 줍니다. */
export function ShowcaseCard({ item }: { item: Showcase }) {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-xl border bg-white">
      {item.imageUrl && (
        <div className="relative aspect-[16/10] border-b bg-muted">
          <Image
            src={item.imageUrl}
            alt={`${item.title} 화면`}
            fill
            unoptimized
            className="object-cover object-top"
          />
        </div>
      )}
      <div className="flex flex-1 flex-col p-6">
        {!item.imageUrl && (
          <span className="mb-5 flex size-10 items-center justify-center rounded-lg bg-brand-soft text-brand">
            <Bot className="size-5" aria-hidden />
          </span>
        )}
        <p className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
          {CLIENT_TYPE_LABEL[item.clientType]} · {item.role}
          <DraftBadge when={item.isSample} label="예시" />
        </p>
        <h3 className="mt-1 font-bold">{item.title}</h3>
        <p className="mt-2 text-base leading-relaxed text-muted-foreground">{item.description}</p>
      </div>
    </div>
  )
}
