import { Suspense } from "react"
import Image from "next/image"
import Link from "next/link"
import { deleteContestPhoto, deleteContestSpread, setCasebookCheck, setContestPhotoPublished } from "@/app/actions/contestCloseAdmin"
import { AdminLoading, AdminPageHeader } from "@/components/admin/AdminPageHeader"
import { ConfirmSubmit } from "@/components/admin/ConfirmSubmit"
import { CasebookForm, PhotoForm, PhotoPublishButton, PhotoUpload, SpreadForm } from "@/components/admin/ContestShowcaseForms"
import { CsvDownload } from "@/components/admin/CsvDownload"
import { Button } from "@/components/ui/button"
import { knsu2026 } from "@/content/site"
import { requireAdmin } from "@/lib/admin"
import { CONTEST_TRACK_LABEL, formatSize, type ContestPhoto, type ContestSpread, type ContestWinner } from "@/lib/contest"
import { cn } from "@/lib/utils"

const CHECKS = [
  { value: "included", label: "확인함" },
  { value: "excluded", label: "사례집에서 제외" },
  { value: "none", label: "확인 전" },
] as const

async function ShowcasePanel() {
  const { supabase } = await requireAdmin()
  const [photosRes, winnersRes, spreadRes, checksRes, closeRes, reviewsRes, entriesRes] = await Promise.all([
    supabase.from("contest_photos").select("*").order("sort_order", { ascending: true }).order("created_at", { ascending: true }),
    supabase.from("contest_winners").select("*").order("track", { ascending: false }).order("sort_order", { ascending: true }),
    supabase.from("contest_spread").select("*").order("created_at", { ascending: true }),
    supabase.from("contest_casebook_checks").select("*"),
    supabase.from("contest_close").select("*").maybeSingle(),
    supabase.from("contest_reviews").select("*"),
    supabase.from("contest_entries").select("*"),
  ])
  const error = [photosRes, winnersRes, spreadRes, checksRes, closeRes, reviewsRes, entriesRes].find((r) => r.error)?.error
  if (error) {
    return (
      <p className="rounded-xl bg-destructive/10 p-4 text-sm text-destructive">
        자료를 불러오지 못했습니다. supabase/contest-knsu-2026-close.sql을 실행했는지 확인해 주세요. ({error.message})
      </p>
    )
  }
  const photos = (photosRes.data ?? []) as ContestPhoto[]
  const winners = (winnersRes.data ?? []) as ContestWinner[]
  const spread = (spreadRes.data ?? []) as ContestSpread[]
  const checks = new Map((checksRes.data ?? []).map((c) => [c.winner_id as string, c.included ? "included" : "excluded"]))
  const close = closeRes.data
  const awarded = new Set((reviewsRes.data ?? []).filter((r) => r.award).map((r) => r.entry_id))
  const refused = (entriesRes.data ?? []).filter((e) => awarded.has(e.id) && !e.photo_consent)
  const hidden = photos.filter((p) => !p.is_published).length
  const label = (w: ContestWinner) => `${CONTEST_TRACK_LABEL[w.track]} ${w.award} · ${w.name} · ${w.title}`
  const options = winners.map((w) => ({ id: w.id, label: label(w) }))

  return (
    <div className="space-y-6">
      <section className="space-y-5 rounded-xl border bg-white p-5">
        <div>
          <h2 className="text-lg font-bold">시상식 사진 {photos.length}장</h2>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">올릴 때 크기를 줄이고 촬영 위치 정보를 지웁니다. 공개하기 전에는 관리자만 봅니다.</p>
        </div>
        {close?.purged_at ? (
          <p className="rounded-lg bg-amber-50 p-3 text-sm leading-relaxed text-amber-900">신청 자료를 파기해 사진 동의 여부를 이곳에서 볼 수 없습니다. 새 사진은 동의를 따로 확인한 뒤 공개해 주세요.</p>
        ) : (
          <p className={cn("rounded-lg p-3 text-sm leading-relaxed", refused.length ? "bg-amber-50 text-amber-900" : "bg-muted/50 text-muted-foreground")}>
            {refused.length ? (
              <>
                <strong>사진 공개에 동의하지 않은 본상 수상자:</strong> {refused.map((e) => `${e.name}(${e.department})`).join(", ")}. 이분들이 나온 사진은 올리지 마세요.
              </>
            ) : awarded.size ? (
              "본상 수상자는 모두 사진 공개에 동의했습니다. 그 밖에 사진에 나온 사람의 동의는 따로 확인해 주세요."
            ) : (
              "본상 수상자를 정하면 사진 공개에 동의하지 않은 사람을 이곳에서 알려 드립니다."
            )}
          </p>
        )}
        <PhotoUpload nextOrder={Math.max(0, ...photos.map((p) => p.sort_order)) + 1} />
        {hidden > 0 && <PhotoPublishButton count={hidden} />}
        <ul className="grid gap-4 md:grid-cols-2">
          {photos.map((p) => (
            <li key={p.id} className="space-y-3 rounded-lg border p-3">
              <Image src={`/admin/contest/photo/${p.id}`} alt={p.caption ?? "시상식 사진"} width={p.width} height={p.height} unoptimized className="aspect-[4/3] w-full rounded bg-muted object-contain" />
              <PhotoForm photo={p} />
              <div className="flex flex-wrap items-center gap-2">
                <span className={cn("mr-auto text-sm font-semibold", p.is_published ? "text-emerald-700" : "text-muted-foreground")}>{p.is_published ? "공개 중" : "비공개"}</span>
                <form action={setContestPhotoPublished.bind(null, p.id, !p.is_published)}>
                  <Button type="submit" variant="outline">
                    {p.is_published ? "숨기기" : "공개"}
                  </Button>
                </form>
                <ConfirmSubmit action={deleteContestPhoto.bind(null, p.id)} confirmMessage="이 사진을 삭제할까요? 되돌릴 수 없습니다." />
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="space-y-5 rounded-xl border bg-white p-5">
        <div>
          <h2 className="text-lg font-bold">우수작 사례집</h2>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
            작품 파일을 사례집에 실어도 되는지 수상자마다 확인해야 공개할 수 있습니다. 사례집의 소속과 이름은 개인정보를 파기한 뒤에도 남습니다.
          </p>
        </div>
        {winners.length === 0 ? (
          <p className="text-sm text-muted-foreground">결과를 발표하면 수상자가 나옵니다.</p>
        ) : (
          <ul className="divide-y rounded-lg border">
            {winners.map((w) => (
              <li key={w.id} className="flex flex-col gap-2 p-3 text-sm md:flex-row md:items-center md:justify-between">
                <span className="min-w-0 break-words">{label(w)}</span>
                <div className="flex shrink-0 gap-1.5">
                  {CHECKS.map((c) => {
                    const on = (checks.get(w.id) ?? "none") === c.value
                    return (
                      <form key={c.value} action={setCasebookCheck.bind(null, w.id, c.value)}>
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
        {close?.casebook_path && (
          <p className="text-sm">
            <a href="/admin/contest/photo/casebook" target="_blank" className="font-semibold text-brand underline">
              올린 사례집 보기 ({formatSize(close.casebook_size)})
            </a>{" "}
            <span className={cn("font-semibold", close.casebook_published_at ? "text-emerald-700" : "text-muted-foreground")}>{close.casebook_published_at ? "공개 중" : "비공개"}</span>
          </p>
        )}
        <CasebookForm uploaded={!!close?.casebook_path} published={!!close?.casebook_published_at} />
      </section>

      <section className="space-y-5 rounded-xl border bg-white p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold">적용 현황 {spread.length}건</h2>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">학교에서 확인한 내용만 적어 주세요. 저장하면 안내 페이지의 수상작에 바로 보입니다.</p>
          </div>
          <CsvDownload
            filename="knsu-2026-적용현황.csv"
            rows={[
              ["트랙", "시상", "작품 제목", "적용한 곳", "시기", "상태", "내용"],
              ...spread.map((s) => {
                const w = winners.find((x) => x.id === s.winner_id)
                return [w ? CONTEST_TRACK_LABEL[w.track] : "", w?.award ?? "", w?.title ?? "", s.place, s.period, knsu2026.spread.status[s.status], s.body]
              }),
            ]}
          />
        </div>
        {winners.length === 0 ? (
          <p className="text-sm text-muted-foreground">결과를 발표한 뒤에 등록할 수 있습니다.</p>
        ) : (
          <div className="rounded-lg bg-muted/50 p-4">
            <SpreadForm winners={options} />
          </div>
        )}
        {spread.map((s) => (
          <details key={s.id} className="rounded-lg border p-4">
            <summary className="cursor-pointer text-sm font-semibold break-words">
              [{knsu2026.spread.status[s.status]}] {s.place} · {s.period} — {winners.find((w) => w.id === s.winner_id)?.title}
            </summary>
            <div className="mt-4 space-y-3">
              <SpreadForm winners={options} spread={s} />
              <ConfirmSubmit action={deleteContestSpread.bind(null, s.id)} confirmMessage="이 적용 현황을 삭제할까요?" />
            </div>
          </details>
        ))}
      </section>
    </div>
  )
}

export default function AdminContestShowcasePage() {
  return (
    <>
      <AdminPageHeader
        title="공모전 사진·사례집·적용 현황"
        description="시상식 사진과 우수작 사례집을 공개하고, 수상작이 학교에서 어떻게 쓰이는지 기록합니다."
        actions={
          <Button asChild variant="outline">
            <Link href="/admin/contest">공모전 관리로</Link>
          </Button>
        }
      />
      <Suspense fallback={<AdminLoading />}>
        <ShowcasePanel />
      </Suspense>
    </>
  )
}
