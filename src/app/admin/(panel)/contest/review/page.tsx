import { Suspense } from "react"
import Link from "next/link"
import { addContestJudge, announceContestResult, deleteContestJudge, fillContestAwards, finalizeContestReview, setContestAward, unlockContestJudge } from "@/app/actions/contestReviewAdmin"
import { AdminLoading, AdminPageHeader } from "@/components/admin/AdminPageHeader"
import { ConfirmSubmit } from "@/components/admin/ConfirmSubmit"
import { AnnounceForm, AwardFillButton, AwardSelect, FinalizeForm, JudgeAddForm } from "@/components/admin/ContestReviewForms"
import { CsvDownload } from "@/components/admin/CsvDownload"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { knsu2026 } from "@/content/site"
import { requireAdmin } from "@/lib/admin"
import { CONTEST_TRACK_LABEL, formatKst, type ContestTrack } from "@/lib/contest"
import { awardsOf, canAward, CHECK_LABEL, CRITERIA, isScored, JUDGES_PER_TRACK, MIN_AWARD_SCORE, totalOf, trackReview, type ReviewData } from "@/lib/contestReview"
import { loadReview } from "@/lib/contestReviewData"
import { mainOrigin, subsiteHref } from "@/lib/subsites"

const num = (n: number | null) => (n === null ? "-" : n.toFixed(2))

async function ReviewPanel() {
  const { supabase } = await requireAdmin()
  const { data, error } = await loadReview(supabase)
  if (!data) {
    return (
      <p className="rounded-xl bg-destructive/10 p-4 text-sm text-destructive">
        심사 자료를 불러오지 못했습니다. supabase/contest-knsu-2026-review.sql을 실행했는지 확인해 주세요. ({error})
      </p>
    )
  }
  const finalized = !!data.state?.finalized_at
  const href = subsiteHref(`/challenge/${knsu2026.slug}/review`)
  const judgeUrl = href.startsWith("http") ? href : `${mainOrigin}${href}`

  return (
    <div className="space-y-8">
      {finalized && <p className="rounded-xl bg-emerald-50 p-4 font-semibold text-emerald-700">심사를 확정했습니다 · {formatKst(data.state!.finalized_at!)}</p>}
      <p className="rounded-xl border bg-white p-4 text-sm leading-relaxed">
        심사위원에게 주소와 개인별 접속 코드를 함께 전달해 주세요. 공모전 안내 페이지에는 이 주소가 나오지 않습니다.
        <span className="mt-1 block font-mono font-semibold break-all">{judgeUrl}</span>
      </p>
      <TrackSection data={data} track="student" finalized={finalized} />
      <TrackSection data={data} track="staff" finalized={finalized} />
      <section className="rounded-xl border bg-white p-5">
        <h2 className="mb-4 text-lg font-bold">심의와 확정</h2>
        <FinalizeForm note={data.state?.note ?? null} finalized={finalized} save={finalizeContestReview} />
      </section>
      <section className="rounded-xl border bg-white p-5">
        <h2 className="mb-1 text-lg font-bold">결과 발표</h2>
        <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
          발표하면 본상 수상자의 소속, 이름, 작품 제목과 소개가 안내 페이지에 공개되고, 참가상을 포함한 본인 결과가 &apos;내 신청 확인&apos;에 나옵니다. 점수와 순위는 공개하지 않습니다.
          {data.state?.announced_at && <strong className="mt-1 block text-emerald-700">발표함 · {formatKst(data.state.announced_at)}</strong>}
        </p>
        <AnnounceForm save={announceContestResult} finalized={finalized} announced={!!data.state?.announced_at} />
      </section>
    </div>
  )
}

function TrackSection({ data, track, finalized }: { data: ReviewData; track: ContestTrack; finalized: boolean }) {
  const r = trackReview(data, track)
  const entry = new Map(data.entries.map((e) => [e.id, e]))
  const work = new Map(data.works.map((w) => [w.entry_id, w]))
  const scoreOf = (judgeId: string, entryId: string) => data.scores.find((s) => s.judge_id === judgeId && s.entry_id === entryId)
  const cellOf = (judgeId: string, entryId: string) => {
    const s = scoreOf(judgeId, entryId)
    return s?.recused ? "심사 제외" : (totalOf(s)?.toString() ?? "-")
  }
  const external = r.judges.filter((j) => j.is_external).length
  const others = data.reviews.filter((x) => x.check_status === "excluded" && entry.get(x.entry_id)?.track === track)

  return (
    <section className="space-y-4 rounded-xl border bg-white p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-lg font-bold">트랙 {CONTEST_TRACK_LABEL[track]}</h2>
        <p className="text-sm text-muted-foreground">
          제출 {r.total}편 · 심사 대상 {r.targets.length}편 ·{" "}
          <Link href="/admin/contest?tab=works" className="font-medium text-brand hover:underline">
            사전 점검 남음 {r.unchecked}편
          </Link>
        </p>
      </div>

      <h3 className="font-semibold">
        심사위원 {r.judges.length}/{JUDGES_PER_TRACK}명 (외부 {external}명)
      </h3>
      {(r.judges.length !== JUDGES_PER_TRACK || external !== 1) && (
        <p className="text-sm text-amber-700">트랙마다 3명, 그중 외부 위원 1명으로 정했습니다. 컨설팅한 멘토는 심사에서 제외합니다.</p>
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
                {j.pledged_at ? "서약함" : "서약 전"} · 채점 {r.targets.filter((id) => isScored(scoreOf(j.id, id))).length}/{r.targets.length}
                {j.submitted_at && ` · 최종 제출 ${formatKst(j.submitted_at)}`}
              </p>
            </div>
            {!finalized && (
              <div className="flex gap-2">
                {j.submitted_at && (
                  <form action={unlockContestJudge.bind(null, j.id)}>
                    <Button type="submit" variant="outline">
                      제출 풀기
                    </Button>
                  </form>
                )}
                <ConfirmSubmit action={deleteContestJudge.bind(null, j.id)} confirmMessage={`${j.name} 위원과 매긴 점수를 모두 삭제할까요? 되돌릴 수 없습니다.`} />
              </div>
            )}
          </li>
        ))}
      </ul>
      {!finalized && <JudgeAddForm track={track} save={addContestJudge} />}

      <div className="flex flex-wrap items-start justify-between gap-3 pt-2">
        <div>
          <h3 className="font-semibold">집계표 {!r.done && r.targets.length > 0 && <span className="text-sm font-medium text-amber-700">(채점 진행 중)</span>}</h3>
          <p className="mt-1 text-sm text-muted-foreground">단순 평균 → AI 활용의 적절성·효과 → 창의성·독창성 순입니다. {MIN_AWARD_SCORE}점 미만은 본상에서 제외합니다.</p>
        </div>
        <div className="flex flex-wrap items-start gap-2">
          {!finalized && <AwardFillButton fill={fillContestAwards.bind(null, track)} disabled={!r.done} />}
          <CsvDownload
            filename={`knsu-2026-심사결과-${track === "student" ? "트랙A" : "트랙B"}.csv`}
            rows={[
              [
                "순위", "접수번호", "이름", "학과·소속", "작품 제목", "평균", "결과",
                ...r.judges.flatMap((j) => [...CRITERIA.map((c) => `${j.name} ${c.label}`), `${j.name} 합계`, `${j.name} 의견`]),
              ],
              ...r.ranked.map((w) => {
                const e = entry.get(w.entryId)!
                return [
                  w.rank ? `${w.rank}${w.tied ? " (동점)" : ""}` : "", e.receipt_no, e.name, e.department, work.get(w.entryId)?.title ?? "", num(w.average), w.award ?? "본상 없음",
                  ...r.judges.flatMap((j) => {
                    const s = scoreOf(j.id, w.entryId)
                    return [...CRITERIA.map((c) => s?.[c.key]?.toString() ?? ""), cellOf(j.id, w.entryId), s?.comment ?? ""]
                  }),
                ]
              }),
              ...others.map((x) => {
                const e = entry.get(x.entry_id)!
                return ["", e.receipt_no, e.name, e.department, work.get(x.entry_id)?.title ?? "", "", `${CHECK_LABEL.excluded}: ${x.check_note ?? ""}`]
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
                      {e.receipt_no} · {e.name}
                    </span>
                  </TableCell>
                  {r.judges.map((j) => (
                    <TableCell key={j.id}>{cellOf(j.id, w.entryId)}</TableCell>
                  ))}
                  <TableCell className="font-semibold">{num(w.average)}</TableCell>
                  <TableCell>
                    {w.average !== null && !canAward(w) ? (
                      <span className="text-sm text-muted-foreground">{MIN_AWARD_SCORE}점 미만</span>
                    ) : (
                      <AwardSelect save={setContestAward.bind(null, track, w.entryId)} award={w.award} grades={awardsOf(track).map((a) => a.grade)} disabled={finalized || !r.done} />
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

export default function AdminContestReviewPage() {
  return (
    <>
      <AdminPageHeader
        title="공모전 심사·집계"
        description="심사위원 등록, 채점 진행 상황, 순위와 시상 등급, 확정을 관리합니다."
      />
      <Suspense fallback={<AdminLoading />}>
        <ReviewPanel />
      </Suspense>
    </>
  )
}
