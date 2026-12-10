import Link from "next/link"
import { ArrowRight, Bot, FileSearch, Plug, ShieldCheck, Workflow, type LucideIcon } from "lucide-react"
import { buildCapability } from "@/content/site"

const ICONS: Record<(typeof buildCapability.items)[number]["key"], LucideIcon> = {
  agent: Bot,
  search: FileSearch,
  automation: Workflow,
  integration: Plug,
  security: ShieldCheck,
}

/** 구축 역량 다섯 가지 + 진행 방식으로 안내하는 여섯 번째 칸 */
export function BuildCapability() {
  const { items, next } = buildCapability
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => {
        const Icon = ICONS[item.key]
        return (
          <div key={item.key} className="rounded-xl bg-white p-7 shadow-sm">
            <span className="flex size-11 items-center justify-center rounded-xl bg-brand-soft text-brand">
              <Icon className="size-5" aria-hidden />
            </span>
            <h3 className="mt-5 text-lg font-bold">{item.title}</h3>
            <p className="mt-2 text-base leading-relaxed text-muted-foreground">{item.body}</p>
          </div>
        )
      })}
      <Link
        href={next.href}
        className="group flex flex-col justify-between rounded-xl bg-primary p-7 text-primary-foreground transition hover:bg-primary/90"
      >
        <div>
          <h3 className="text-lg font-bold">{next.title}</h3>
          <p className="mt-2 text-base leading-relaxed text-primary-foreground/75">{next.body}</p>
        </div>
        <span className="mt-6 flex items-center gap-1 text-sm font-semibold">
          {next.cta}
          <ArrowRight className="size-4 transition group-hover:translate-x-0.5" aria-hidden />
        </span>
      </Link>
    </div>
  )
}
