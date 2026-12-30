import { Info } from "lucide-react"
import { connection } from "next/server"
import { Suspense } from "react"
import { eduPoten, eduPotenForm } from "@/content/site"
import { isPotenTrial } from "@/lib/poten"

/** 준비 중 안내. 시험 운영 중에는 시험 신청이라는 설명을 더합니다. */
export function PotenNotice() {
  if (eduPoten.confirmed) return null
  return (
    <div role="note" className="border-b border-amber-200 bg-amber-50 text-amber-950">
      <div className="mx-auto flex w-full max-w-6xl items-start gap-3 px-5 py-4 text-sm leading-relaxed md:px-8">
        <Info className="mt-0.5 size-5 shrink-0" />
        <div>
          <p>{eduPoten.notice}</p>
          <Suspense>
            <TrialNote />
          </Suspense>
        </div>
      </div>
    </div>
  )
}

async function TrialNote() {
  await connection()
  if (!isPotenTrial()) return null
  return (
    <>
      <p className="mt-1.5 font-bold">{eduPotenForm.trial.title}</p>
      <ul className="mt-1 list-disc space-y-0.5 pl-5">
        {eduPotenForm.trial.notes.map((n) => (
          <li key={n}>{n}</li>
        ))}
      </ul>
    </>
  )
}
