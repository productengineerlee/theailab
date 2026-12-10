import { ArrowDown } from "lucide-react"
import { problems } from "@/content/site"

interface ProblemCardsProps {
  /** 번호 옆 꼬리표 (예: "원인"). 없으면 번호만 보입니다. 홈은 섹션 제목이 이미 '왜 AX인가'라서 쓰지 않습니다. */
  label?: string
}

/** 문제(위, 흰 칸) → 해결(아래, 연한 남색 칸) 카드 3개. 홈과 AX 페이지에서 함께 씁니다. */
export function ProblemCards({ label }: ProblemCardsProps) {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {problems.items.map((p, i) => (
        <div key={p.title} className="flex flex-col overflow-hidden rounded-xl border bg-white">
          {/* 문제 */}
          <div className="flex-1 p-6">
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold text-muted-foreground">0{i + 1}</span>
              {label && (
                <span className="rounded-full bg-muted px-2 py-0.5 text-[11px] font-semibold text-muted-foreground">
                  {label}
                </span>
              )}
            </div>
            <h3 className="mt-3 text-lg font-bold">{p.title}</h3>
            <p className="mt-2 text-base leading-relaxed text-muted-foreground">{p.body}</p>
          </div>
          {/* 해결 */}
          <div className="relative border-t border-brand/15 bg-brand-soft px-6 pt-7 pb-6">
            <span
              aria-hidden
              className="absolute -top-3.5 left-6 flex size-7 items-center justify-center rounded-full bg-brand text-brand-foreground ring-4 ring-white"
            >
              <ArrowDown className="size-4" />
            </span>
            <p className="text-base leading-relaxed font-semibold">{p.answer}</p>
          </div>
        </div>
      ))}
    </div>
  )
}
