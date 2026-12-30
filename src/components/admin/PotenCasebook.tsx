import { publishPotenCasebook, savePotenCasebook, setPotenCasebookCheck } from "@/app/actions/potenCloseAdmin"
import { CasebookForm } from "@/components/admin/ContestShowcaseForms"
import { Button } from "@/components/ui/button"
import { requireAdmin } from "@/lib/admin"
import { formatSize } from "@/lib/contest"
import { POTEN_OPEN_FOLDER, potenTrack, type PotenWinner } from "@/lib/poten"
import { cn } from "@/lib/utils"

const CHECKS = [
  { value: true, label: "확인함" },
  { value: false, label: "사례집에서 제외" },
  { value: null, label: "확인 전" },
] as const

interface PotenCasebookProps {
  trial: boolean
}

/** 우수 사례집: 수상자 확인, PDF 올리기, 공개 */
export async function PotenCasebook({ trial }: PotenCasebookProps) {
  const { supabase } = await requireAdmin()
  const [winnersRes, closeRes] = await Promise.all([
    supabase.from("poten_winners").select("*").eq("is_trial", trial).order("track", { ascending: true }).order("sort_order", { ascending: true }),
    supabase.from("poten_close").select("*").eq("is_trial", trial).maybeSingle(),
  ])
  const error = winnersRes.error ?? closeRes.error
  if (error) return <p className="rounded-xl bg-destructive/10 p-4 text-sm text-destructive">사례집 자료를 불러오지 못했습니다. ({error.message})</p>
  const winners = (winnersRes.data ?? []) as (PotenWinner & { id: string; casebook_ok: boolean | null })[]
  const close = closeRes.data

  return (
    <div className="space-y-6">
      {trial && (
        <p className="rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm leading-relaxed text-amber-950">
          <b>시험 운영 중입니다.</b> 시험 수상작으로 연습하는 화면입니다. 공개해도 안내 페이지에는 나오지 않고, &apos;시험 신청 모두 지우기&apos;를 누르면 올린 파일도 함께 지워집니다.
        </p>
      )}
      <section className="space-y-5 rounded-xl border bg-white p-5">
        <div>
          <h2 className="text-lg font-bold">수상자 확인</h2>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
            작품 파일을 사례집에 실어도 되는지 수상작마다 확인해야 공개할 수 있습니다. 사례집에 적은 팀 이름, 학과, 이름은 개인정보를 파기한 뒤에도 남습니다.
          </p>
        </div>
        {winners.length === 0 ? (
          <p className="text-sm text-muted-foreground">결과를 발표하면 수상작이 나옵니다.</p>
        ) : (
          <ul className="divide-y rounded-lg border">
            {winners.map((w) => (
              <li key={w.id} className="flex flex-col gap-2 p-3 text-sm md:flex-row md:items-center md:justify-between">
                <span className="min-w-0 break-words">
                  {potenTrack(w.track)?.name} {w.award} · {w.team_name ?? w.members.map((m) => m.name).join(", ")} · {w.title}
                </span>
                <div className="flex shrink-0 gap-1.5">
                  {CHECKS.map((c) => {
                    const on = w.casebook_ok === c.value
                    return (
                      <form key={c.label} action={setPotenCasebookCheck.bind(null, w.id, c.value)}>
                        <Button type="submit" size="sm" variant={on ? "default" : "outline"} aria-pressed={on}>
                          {c.label}
                        </Button>
                      </form>
                    )
                  })}
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="space-y-5 rounded-xl border bg-white p-5">
        <div>
          <h2 className="text-lg font-bold">우수 사례집(E-book)</h2>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">만든 사례집을 PDF로 올리고 공개하면 안내 페이지의 수상작 위에서 바로 보거나 내려받을 수 있습니다.</p>
        </div>
        {close?.casebook_path && (
          <p className="text-sm">
            <a href="/admin/edu-poten/file/casebook" target="_blank" className="font-semibold text-brand underline">
              올린 사례집 보기 ({formatSize(close.casebook_size)})
            </a>{" "}
            <span className={cn("font-semibold", close.casebook_published_at ? "text-emerald-700" : "text-muted-foreground")}>
              {close.casebook_published_at ? (trial ? "시험 공개 중" : "공개 중") : "비공개"}
            </span>
          </p>
        )}
        <CasebookForm
          uploaded={!!close?.casebook_path}
          published={!!close?.casebook_published_at}
          folder={POTEN_OPEN_FOLDER}
          save={savePotenCasebook.bind(null, trial)}
          publish={publishPotenCasebook.bind(null, trial)}
        />
      </section>
    </div>
  )
}
