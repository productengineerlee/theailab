import Image from "next/image"
import Link from "next/link"
import { ArrowDown, ArrowRight, ArrowUpRight, BarChart3, Bot, Check, Plus } from "lucide-react"
import { aiFoundation, company } from "@/content/site"
import { cn } from "@/lib/utils"

const icons = { analytic: BarChart3, generative: Bot } as const

/** 분석형 AI(AICE) + 생성형·에이전트 AI → AX 로 이어지는 구조를 보여 주는 블록 */
export function AiFoundation({ showLinks = true }: { showLinks?: boolean }) {
  return (
    <div>
      <div className="grid items-stretch gap-4 md:grid-cols-[1fr_auto_1fr]">
        {aiFoundation.pillars.map((p, i) => {
          const Icon = icons[p.key as keyof typeof icons]
          return (
            <div key={p.key} className="contents">
              <div className="flex flex-col rounded-2xl border bg-white p-7">
                <div className="flex items-center justify-between">
                  <span className="flex size-11 items-center justify-center rounded-xl bg-brand-soft text-brand">
                    <Icon className="size-5" />
                  </span>
                  <span className="rounded-full bg-primary px-2.5 py-0.5 text-xs font-bold text-primary-foreground">
                    {p.badge}
                  </span>
                </div>
                <p className="mt-5 text-sm font-semibold text-brand">{p.label}</p>
                <h3 className="mt-1 text-xl font-bold">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.body}</p>
                <ul className="mt-5 space-y-2 border-t pt-5">
                  {p.points.map((pt) => (
                    <li key={pt} className="flex gap-2 text-sm">
                      <Check className="mt-0.5 size-4 shrink-0 text-brand" />
                      {pt}
                    </li>
                  ))}
                </ul>
                {showLinks && (
                  <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 pt-6 text-sm">
                    {p.key === "analytic" ? (
                      <>
                        <Link href="/education#aice" className="flex items-center gap-1 font-semibold text-brand">
                          AICE 교육 보기 <ArrowRight className="size-4" />
                        </Link>
                        <a
                          href={company.codingxUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1.5 text-muted-foreground hover:text-foreground"
                        >
                          실습 플랫폼
                          <Image
                            src="/images/codingx-logo.webp"
                            alt="codingx.ai"
                            width={100}
                            height={21}
                            className="h-3.5 w-auto"
                          />
                          <ArrowUpRight className="size-3.5" />
                        </a>
                      </>
                    ) : (
                      <Link href="/education#programs" className="flex items-center gap-1 font-semibold text-brand">
                        에이전트 교육 보기 <ArrowRight className="size-4" />
                      </Link>
                    )}
                  </div>
                )}
              </div>
              {i === 0 && (
                <span
                  aria-hidden
                  className="flex items-center justify-center self-center text-brand md:size-10 md:rounded-full md:bg-brand-soft"
                >
                  <Plus className="size-5" />
                </span>
              )}
            </div>
          )
        })}
      </div>

      <div className="flex justify-center py-3 text-brand" aria-hidden>
        <ArrowDown className="size-5" />
      </div>

      <div className={cn("rounded-2xl bg-ink p-7 text-white md:flex md:items-center md:justify-between md:p-8")}>
        <div className="max-w-2xl">
          <p className="text-xl font-bold md:text-2xl">{aiFoundation.result.title}</p>
          <p className="mt-2 text-white/70">{aiFoundation.result.body}</p>
        </div>
        {showLinks && (
          <Link
            href="/ax"
            className="mt-5 inline-flex items-center gap-1 rounded-md bg-white px-4 py-2 text-sm font-semibold text-primary hover:bg-white/90 md:mt-0"
          >
            AX 서비스 보기 <ArrowRight className="size-4" />
          </Link>
        )}
      </div>
    </div>
  )
}
