import { Bot } from "lucide-react"
import { DraftBadge } from "@/components/site/DraftBadge"
import { CLIENT_TYPE_LABEL, type Showcase } from "@/lib/types"

export function ShowcaseCard({ item }: { item: Showcase }) {
  return (
    <div className="flex h-full flex-col rounded-xl border bg-white p-6">
      <div className="flex items-center justify-between">
        <span className="flex size-10 items-center justify-center rounded-lg bg-brand-soft text-brand">
          <Bot className="size-5" />
        </span>
        <DraftBadge when={item.isSample} label="예시" />
      </div>
      <p className="mt-5 text-xs font-medium text-muted-foreground">
        {CLIENT_TYPE_LABEL[item.clientType]} · {item.role}
      </p>
      <h3 className="mt-1 font-bold">{item.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
    </div>
  )
}
