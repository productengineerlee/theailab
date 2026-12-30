import { Trophy } from "lucide-react"
import { company, eduPotenForm } from "@/content/site"
import { cn } from "@/lib/utils"

const t = eduPotenForm.result

interface PotenResultCardProps {
  award: string | null
  /** 작품을 냈는지 */
  submitted: boolean
}

/** 발표한 뒤 본인에게만 보이는 결과. 점수와 순위는 보여 주지 않습니다. */
export function PotenResultCard({ award, submitted }: PotenResultCardProps) {
  return (
    <section className={cn("mb-5 rounded-2xl border bg-white p-6 md:p-8", award && "border-brand bg-brand-soft")}>
      <h2 className="flex items-center gap-2 text-xl font-bold">
        {award && <Trophy className="size-5 text-amber-500" />}
        {t.title}
      </h2>
      <p className={cn("mt-3 leading-relaxed", award && "text-lg font-bold")}>{award ? t.award(award) : submitted ? t.notSelected : t.notSubmitted}</p>
      <p className="mt-2 leading-relaxed text-muted-foreground">{award ? t.awardBody : `${t.contact} (${company.tel}, ${company.email})`}</p>
    </section>
  )
}
