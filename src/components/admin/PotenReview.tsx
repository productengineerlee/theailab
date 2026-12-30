import Link from "next/link"
import { addPotenJudge, announcePotenResult, deletePotenJudge, fillPotenAwards, finalizePotenReview, setPotenAward, unlockPotenJudge } from "@/app/actions/potenReviewAdmin"
import { ConfirmSubmit } from "@/components/admin/ConfirmSubmit"
import { AnnounceForm, AwardFillButton, AwardSelect, FinalizeForm, JudgeAddForm } from "@/components/admin/ContestReviewForms"
import { CsvDownload } from "@/components/admin/CsvDownload"
import { PotenWinners } from "@/components/site/poten/PotenWinners"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { eduPoten } from "@/content/site"
import { requireAdmin } from "@/lib/admin"
import { formatKst } from "@/lib/contest"
import { CHECK_LABEL } from "@/lib/contestReview"
import { potenTrack, type PotenTrack } from "@/lib/poten"
import { canAwardPoten, isPotenScored, POTEN_JUDGING, potenCriteria, potenTotal, trackPoten, type PotenReviewData } from "@/lib/potenReview"
import { loadPotenReview } from "@/lib/potenReviewData"
import { mainOrigin, subsiteHref } from "@/lib/subsites"

const num = (n: number | null) => (n === null ? "-" : n.toFixed(2))

interface PotenReviewProps {
  /** 시험 운영 중이면 시험 신청과 시험용 심사위원만 다룹니다. */
  trial: boolean
}

/** 심사위원 등록, 채점 진행 상황, 순위와 시상 등급, 확정 */
export async function PotenReview({ trial }: PotenReviewProps) {
  const { supabase } = await requireAdmin()
  const { data, error } = await loadPotenReview(supabase, trial)
  if (!data) return <p className="rounded-xl bg-destructive/10 p-4 text-sm text-destructive">심사 자료를 불러오지 못했습니다. ({error})</p>
  const finalized = !!data.state?.finalized_at
  const href = subsiteHref(`/challenge/${eduPoten.slug}/review`)

  return (
    <div className="space-y-8">
      {trial && (
        <p className="rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm leading-relaxed text-amber-950">
          <b>시험 운영 중입니다.</b> 지금 등록하는 심사위원은 시험용이며 시험 신청만 심사합니다. 실제 심사위원은 1월 4일 이후에 등록해 주세요.
        </p>
      )}
      {finalized && <p className="rounded-xl bg-emerald-50 p-4 font-semibold text-emerald-700">심사를 확정했습니다 · {formatKst(data.state!.finalized_at!)}</p>}
      <p className="rounded-xl border bg-white p-4 text-sm leading-relaxed">
        심사위원에게 주소와 개인별 접속 코드를 함께 전달해 주세요. 공모전 안내 페이지에는 이 주소가 나오지 않습니다.
        <span className="mt-1 block font-mono font-semibold break-all">{href.startsWith("http") ? href : `${mainOrigin}${href}`}</span>
      </p>
      {eduPoten.tracks.map((k) => (
        <TrackSection key={k.key} data={data} track={k.key} trial={trial} finalized={finalized} />
      ))}
      <section className="rounded-xl border bg-white p-5">
        <h2 className="mb-4 text-lg font-bold">심의와 확정</h2>
        <FinalizeForm note={data.state?.note ?? null} finalized={finalized} save={finalizePotenReview.bind(null, trial)} />
      </section>
      <section className="rounded-xl border bg-white p-5">
        <h2 className="mb-1 text-lg font-bold">결과 발표</h2>
        <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
          {trial
            ? "시험 심사의 결과는 시험 신청의 '내 신청 확인'에만 나옵니다. 안내 페이지에는 공개하지 않습니다."
            : "발표하면 수상자의 팀 이름, 학과, 이름, 작품 제목과 소개가 안내 페이지에 공개되고, 본인 결과가 '내 신청 확인'에 나옵니다. 점수와 순위는 공개하지 않습니다."}
          {data.state?.announced_at && <strong className="mt-1 block text-emerald-700">발표함 · {formatKst(data.state.announced_at)}</strong>}
        </p>
        {data.winners.length > 0 && (
          <details className="mb-4 rounded-xl bg-muted/50 p-4">
            <summary className="cursor-pointer font-semibold">안내 페이지에 나오는 명단 미리 보기 ({data.winners.length}편)</summary>
            <div className="mt-4">
              <PotenWinners winners={data.winners} />
            </div>
          </details>
        )}
        <AnnounceForm save={announcePotenResult.bind(null, trial)} finalized={finalized} announced={!!data.state?.announced_at} trial={trial} />
      </section>
    </div>
  )
}

function TrackSection({ data, track, trial, finalized }: { data: PotenReviewData; track: PotenTrack; trial: boolean; finalized: boolean }) {
  const r = trackPoten(data, track)
  const { name, tag } = potenTrack(track)!
  const entry = new Map(data.entries.map((e) => [e.id, e]))
  const work = new Map(data.works.map((w) => [w.entry_id, w]))
  const scoreOf = (judgeId: string, entryId: string) => data.scores.find((s) => s.judge_id === judgeId && s.entry_id === entryId)
  const cellOf = (judgeId: string, entryId: string) => {
    const s = scoreOf(judgeId, entryId)
    return s?.recused ? "심사 제외" : (potenTotal(s)?.toString() ?? "-")
  }
  const criteria = potenCriteria(track)
  const external = r.judges.filter((j) => j.is_external).length
  const others = data.reviews.filter((x) => x.check_status === "excluded" && entry.get(x.entry_id)?.track === track)

  return (
    <section className="space-y-4 rounded-xl border bg-white p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-lg font-bold">{tag} · {name}</h2>
        <p className="text-sm text-muted-foreground">
          제출 {r.total}편 · 심사 대상 {r.targets.length}편 ·{" "}
          <Link href="/admin/edu-poten?tab=works" className="font-medium text-brand hover:underline">
            사전 점검 남음 {r.unchecked}편
          </Link>
        </p>
      </div>

      <h3 className="font-semibold">
        심사위원 {r.judges.length}/{POTEN_JUDGING.perTrack}명 (외부 {external}명)
      </h3>
      {(r.judges.length !== POTEN_JUDGING.perTrack || external < POTEN_JUDGING.external) && (
        <p className="text-sm text-amber-700">트랙마다 {POTEN_JUDGING.perTrack}명, 그중 외부 위원 {POTEN_JUDGING.external}명을 기준으로 합니다. 컨설팅한 멘토는 심사에서 제외합니다.</p>
      )}
      <ul className="space-y-2">
        {r.judges.map((j) => (
          <li key={j.id} className="flex flex-col gap-3 rounded-lg border p-4 text-sm md:flex-row md:items-center md:justify-between">
            <div>
              <p className="font-semibold">
                {j.name}
                {j.affiliation && ` · ${j.affiliation}`}
                {j.is_external && " · 외부"}
              </p>
              <p className="mt-1 font-mono">{j.code}</p>
              <p className="mt-1 text-muted-foreground">
                {j.pledged_at ? "서약함" : "서약 전"} · 채점 {r.targets.filter((id) => isPotenScored(scoreOf(j.id, id))).length}/{r.targets.length}
                {j.submitted_at && ` · 최종 제출 ${formatKst(j.submitted_at)}`}
              </p>
            </div>
            {!finalized && (
              <div className="flex gap-2">
                {j.submitted_at && (
                  <form action={unlockPotenJudge.bind(null, j.id)}>
                    <Button type="submit" variant="outline">
                      제출 풀기
                    </Button>
                  </form>
                )}
                <ConfirmSubmit action={deletePotenJudge.bind(null, trial, j.id)} confirmMessage={`${j.name} 위원과 매긴 점수를 모두 삭제할까요? 되돌릴 수 없습니다.`} />
              </div>
            )}
          </li>
        ))}
      </ul>
      {!finalized && <JudgeAddForm track={track} save={addPotenJudge.bind(null, trial)} />}

      <div className="flex flex-wrap items-start justify-between gap-3 pt-2">
        <div>
          <h3 className="font-semibold">집계표 {!r.done && r.targets.length > 0 && <span className="text-sm font-medium text-amber-700">(채점 진행 중)</span>}</h3>
          <p className="mt-1 text-sm text-muted-foreground">단순 평균 → {POTEN_JUDGING.ties.join(" → ")} 순입니다. 그래도 같으면 심의로 정합니다. 평균 {POTEN_JUDGING.minAverage}점 미만은 본상에서 제외합니다.</p>
        </div>
        <div className="flex flex-wrap items-start gap-2">
          {!finalized && <AwardFillButton fill={fillPotenAwards.bind(null, trial, track)} disabled={!r.done} />}
          <CsvDownload
            filename={`edu-poten-심사결과-${name}${trial ? "-시험" : ""}.csv`}
            rows={[
              [
                "순위", "접수번호", "참가자", "작품 제목", "평균", "결과",
                ...r.judges.flatMap((j) => [...criteria.map((c) => `${j.name} ${c.label}`), `${j.name} 합계`, `${j.name} 의견`]),
              ],
              ...r.ranked.map((w) => {
                const e = entry.get(w.entryId)!
                return [
                  w.rank ? `${w.rank}${w.tied ? " (동점)" : ""}` : "", e.receipt_no, e.who, work.get(w.entryId)?.title ?? "", num(w.average), w.award ?? "본상 없음",
                  ...r.judges.flatMap((j) => {
                    const s = scoreOf(j.id, w.entryId)
                    return [...criteria.map((_, i) => s?.scores?.[i]?.toString() ?? ""), cellOf(j.id, w.entryId), s?.comment ?? ""]
                  }),
                ]
              }),
              ...others.map((x) => {
                const e = entry.get(x.entry_id)!
                return ["", e.receipt_no, e.who, work.get(x.entry_id)?.title ?? "", "", `${CHECK_LABEL.excluded}: ${x.check_note ?? ""}`]
              }),
            ]}
          />
        </div>
      </div>
      {r.ranked.length === 0 ? (
        <p className="rounded-lg border border-dashed py-8 text-center text-sm text-muted-foreground">사전 점검에서 &apos;심사 대상&apos;으로 표시한 작품이 여기에 나옵니다.</p>
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>순위</TableHead>
              <TableHead>작품</TableHead>
              {r.judges.map((j) => (
                <TableHead key={j.id}>{j.name}</TableHead>
              ))}
              <TableHead>평균</TableHead>
              <TableHead>시상 등급</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {r.ranked.map((w) => {
              const e = entry.get(w.entryId)!
              return (
                <TableRow key={w.entryId}>
                  <TableCell className="font-semibold">
                    {w.rank ?? "-"}
                    {w.tied && <span className="ml-1.5 rounded bg-amber-50 px-1.5 py-0.5 text-xs text-amber-700">동점</span>}
                  </TableCell>
                  <TableCell className="min-w-48 whitespace-normal">
                    <span className="block font-medium break-words">{work.get(w.entryId)?.title}</span>
                    <span className="block text-xs text-muted-foreground">
                      {e.receipt_no} · {e.who}
                    </span>
                  </TableCell>
                  {r.judges.map((j) => (
                    <TableCell key={j.id}>{cellOf(j.id, w.entryId)}</TableCell>
                  ))}
                  <TableCell className="font-semibold">{num(w.average)}</TableCell>
                  <TableCell>
                    {w.average !== null && !canAwardPoten(w) ? (
                      <span className="text-sm text-muted-foreground">{POTEN_JUDGING.minAverage}점 미만</span>
                    ) : (
                      <AwardSelect save={setPotenAward.bind(null, trial, track, w.entryId)} award={w.award} grades={eduPoten.awards[track].rows.map((a) => a.grade)} disabled={finalized || !r.done} />
                    )}
                  </TableCell>
                </TableRow>
              )
            })}
          </TableBody>
        </Table>
      )}
    </section>
  )
}
