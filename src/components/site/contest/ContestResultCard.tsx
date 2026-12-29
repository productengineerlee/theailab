import { Trophy } from "lucide-react"
import { knsu2026Form } from "@/content/site"
import { JOIN_AWARD } from "@/lib/contest"
import { cn } from "@/lib/utils"

const t = knsu2026Form.result

/** 발표한 뒤 본인에게만 보이는 결과. 점수와 순위는 보여 주지 않습니다. */
export function ContestResultCard({ award, className }: { award: string | null; className?: string }) {
  const main = !!award && award !== JOIN_AWARD
  return (
    <section className={cn(className, main && "border-brand bg-brand-soft")}>
      <h2 className="flex items-center gap-2 text-xl font-bold">
        {award && <Trophy className={cn("size-5", main ? "text-amber-500" : "text-brand")} />}
        {t.title}
      </h2>
      <p className={cn("mt-3 leading-relaxed", award && "text-lg font-bold")}>{main ? t.main(award) : award ? t.join : t.none}</p>
      {award && <p className="mt-2 leading-relaxed text-muted-foreground">{main ? t.mainBody : t.joinBody}</p>}
    </section>
  )
}
