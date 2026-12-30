import { Trophy } from "lucide-react"
import { eduPoten } from "@/content/site"
import type { PotenWinner } from "@/lib/poten"
import { cn } from "@/lib/utils"

/** 트랙별 수상 명단. 공모 안내 페이지와 관리자 미리 보기가 함께 씁니다. */
export function PotenWinners({ winners }: { winners: PotenWinner[] }) {
  return (
    <div className="space-y-12">
      {eduPoten.tracks.map((t) => {
        const list = winners.filter((w) => w.track === t.key)
        if (list.length === 0) return null
        return (
          <div key={t.key}>
            <h3 className="mb-4 text-xl font-bold">
              {t.tag} · {t.name}
            </h3>
            <ul className="grid gap-4 md:grid-cols-2">
              {list.map((w, i) => {
                const people = w.members.map((m) => `${m.department} ${m.name}`.trim()).join(", ")
                return (
                  <li key={i} className="rounded-2xl border bg-white p-6">
                    <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
                      <span className="flex items-center gap-1.5 font-bold text-brand">
                        <Trophy className={cn("size-4", w.sort_order === 1 ? "text-amber-500" : "text-muted-foreground")} /> {w.award}
                      </span>
                      <span className="font-semibold break-words">{w.team_name ?? people}</span>
                    </p>
                    {w.team_name && <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{people}</p>}
                    <p className="mt-3 text-lg leading-snug font-bold break-words">{w.title}</p>
                    <p className="mt-2 leading-relaxed break-words whitespace-pre-wrap">{w.summary}</p>
                  </li>
                )
              })}
            </ul>
          </div>
        )
      })}
    </div>
  )
}
