"use server"

import { randomBytes } from "node:crypto"
import { revalidatePath, updateTag } from "next/cache"
import type { FormState } from "@/app/actions/admin"
import { requireAdmin } from "@/lib/admin"
import type { ContestTrack } from "@/lib/contest"
import { TAGS } from "@/lib/data"
import { awardsOf, canAward, MIN_AWARD_SCORE, suggestAwards, trackReview, type CheckStatus } from "@/lib/contestReview"
import { loadReview } from "@/lib/contestReviewData"

const PATH = "/admin/contest"
const text = (fd: FormData, key: string, max: number) => String(fd.get(key) ?? "").trim().slice(0, max)
const fail = (message: string): FormState => ({ status: "error", message })
const ok = (message?: string): FormState => {
  revalidatePath(PATH, "layout")
  return { status: "success", message }
}

export async function addContestJudge(_prev: FormState, fd: FormData): Promise<FormState> {
  const { supabase } = await requireAdmin()
  const track = text(fd, "track", 10)
  const name = text(fd, "name", 50)
  if (track !== "student" && track !== "staff") return fail("트랙을 선택해 주세요.")
  if (!name) return fail("이름을 입력해 주세요.")
  const code = `J-${randomBytes(6).toString("hex").toUpperCase().match(/.{4}/g)!.join("-")}`
  const { error } = await supabase
    .from("contest_judges")
    .insert({ track, name, affiliation: text(fd, "affiliation", 100) || null, is_external: fd.get("external") === "on", code })
  return error ? fail(error.message) : ok(`${name} 위원을 등록했습니다. 접속 코드를 전달해 주세요.`)
}

export async function deleteContestJudge(id: string) {
  const { supabase } = await requireAdmin()
  const { data: state } = await supabase.from("contest_review_state").select("*").maybeSingle()
  if (state?.finalized_at) throw new Error("심사가 확정되어 심사위원을 삭제할 수 없습니다.")
  const { error } = await supabase.from("contest_judges").delete().eq("id", id)
  if (error) throw new Error(error.message)
  revalidatePath(PATH, "layout")
}

/** 최종 제출한 위원이 점수를 고칠 수 있게 풉니다. */
export async function unlockContestJudge(id: string) {
  const { supabase } = await requireAdmin()
  const { error } = await supabase.from("contest_judges").update({ submitted_at: null }).eq("id", id)
  if (error) throw new Error(error.message)
  revalidatePath(PATH, "layout")
}

/** 사전 점검. 심사 대상으로 표시한 작품만 심사위원에게 보입니다. */
export async function checkContestWork(id: string, _prev: FormState, fd: FormData): Promise<FormState> {
  const { supabase } = await requireAdmin()
  const status = text(fd, "status", 10) as CheckStatus
  const note = text(fd, "note", 500)
  if (!["pending", "ok", "fix", "excluded"].includes(status)) return fail("점검 결과를 선택해 주세요.")
  if ((status === "fix" || status === "excluded") && !note) return fail("사유를 적어 주세요.")
  const row = { entry_id: id, check_status: status, check_note: note || null, ...(status === "ok" ? {} : { award: null }) }
  const { error } = await supabase.from("contest_reviews").upsert(row)
  if (error) return fail(error.message)
  return ok(status === "fix" ? "저장했습니다. 신청자의 '내 신청 확인'에 안내가 보입니다. 연락은 따로 해 주세요." : "저장했습니다.")
}

export async function setContestAward(track: ContestTrack, id: string, _prev: FormState, fd: FormData): Promise<FormState> {
  const { supabase } = await requireAdmin()
  const award = text(fd, "award", 10)
  const { data, error: loadError } = await loadReview(supabase)
  if (!data) return fail(loadError)
  const { ranked } = trackReview(data, track)
  const work = ranked.find((w) => w.entryId === id)
  if (!work) return fail("심사 대상이 아닌 작품입니다.")
  if (award !== "none") {
    const slot = awardsOf(track).find((a) => a.grade === award)
    if (!slot) return fail("시상 등급을 확인해 주세요.")
    if (!canAward(work)) return fail(`평균 ${MIN_AWARD_SCORE}점 미만은 본상에서 제외합니다.`)
    if (ranked.filter((w) => w.award === award && w.entryId !== id).length >= slot.count) return fail(`${award}은 ${slot.count}명까지입니다.`)
  }
  const { error } = await supabase.from("contest_reviews").update({ award: award === "none" ? null : award }).eq("entry_id", id)
  return error ? fail(error.message) : ok()
}

/** 결과 발표 또는 발표 취소. 발표하면 수상 명단이 안내 페이지에 바로 공개됩니다. */
export async function announceContestResult(on: boolean): Promise<FormState> {
  const { supabase } = await requireAdmin()
  const { data: close } = await supabase.from("contest_close").select("purged_at").maybeSingle()
  if (close?.purged_at) return fail("개인정보를 파기한 뒤에는 발표를 바꿀 수 없습니다.")
  const { data, error } = await supabase.rpc("contest_announce", { p_on: on })
  // 적용 현황이나 사례집 확인이 수상작에 연결돼 있으면 DB가 막습니다.
  if (error?.code === "23503" || error?.code === "23001") return fail("수상작에 등록한 적용 현황이나 사례집 확인이 있어 발표를 취소할 수 없습니다. '사진·사례집·적용 현황'에서 먼저 지워 주세요.")
  if (error) return fail(error.message)
  if (data !== "ok") return fail("심사를 확정한 뒤에 발표할 수 있습니다.")
  updateTag(TAGS.contestWinners)
  return ok(on ? "발표했습니다. 안내 페이지와 '내 신청 확인'에 결과가 보입니다." : "발표를 취소했습니다. 결과가 더 이상 보이지 않습니다.")
}

/** 순위대로 등급을 채웁니다. 이미 정한 등급은 지우고 다시 채웁니다. */
export async function fillContestAwards(track: ContestTrack): Promise<FormState> {
  const { supabase } = await requireAdmin()
  const { data, error: loadError } = await loadReview(supabase)
  if (!data) return fail(loadError)
  const { ranked, done } = trackReview(data, track)
  if (!done) return fail("모든 심사위원이 채점을 제출한 뒤에 채울 수 있습니다.")
  const awards = suggestAwards(track, ranked)
  for (const w of ranked) {
    const award = awards.get(w.entryId) ?? null
    if (award === w.award) continue
    const { error } = await supabase.from("contest_reviews").update({ award }).eq("entry_id", w.entryId)
    if (error) return fail(error.message)
  }
  return ok(ranked.some((w) => w.tied && canAward(w) && !awards.has(w.entryId)) ? "순위대로 채웠습니다. 비어 있는 동점 작품은 심의로 정해 주세요." : "순위대로 채웠습니다.")
}

export async function finalizeContestReview(_prev: FormState, fd: FormData): Promise<FormState> {
  const { supabase } = await requireAdmin()
  const note = text(fd, "note", 3000) || null
  const intent = text(fd, "intent", 10)
  const { data, error: loadError } = await loadReview(supabase)
  if (!data) return fail(loadError)
  if (intent === "reopen" && data.state?.announced_at) return fail("이미 발표했습니다. 발표를 먼저 취소해 주세요.")
  if (intent === "finalize") {
    const tracks = (["student", "staff"] as const).map((t) => ({ name: t === "student" ? "트랙 A" : "트랙 B", ...trackReview(data, t) })).filter((t) => t.total > 0)
    if (tracks.length === 0) return fail("제출된 작품이 없습니다.")
    for (const t of tracks) {
      if (t.unchecked > 0) return fail(`${t.name}: 사전 점검이 끝나지 않은 작품이 ${t.unchecked}편 있습니다.`)
      if (t.targets.length > 0 && !t.done) return fail(`${t.name}: 채점을 제출하지 않은 심사위원이 있습니다.`)
      if (t.ranked.some((w) => w.average === null)) return fail(`${t.name}: 모든 위원이 심사에서 빠져 점수가 없는 작품이 있습니다.`)
      if (t.ranked.some((w) => w.award && !canAward(w))) return fail(`${t.name}: 평균 ${MIN_AWARD_SCORE}점 미만인 작품에 본상이 지정되어 있습니다.`)
      if (t.ranked.some(canAward) && !t.ranked.some((w) => w.award)) return fail(`${t.name}: 시상 등급을 정해 주세요.`)
    }
  }
  const finalized_at = intent === "finalize" ? new Date().toISOString() : intent === "reopen" ? null : (data.state?.finalized_at ?? null)
  const { error } = await supabase.from("contest_review_state").update({ note, finalized_at }).eq("contest", "knsu-2026")
  if (error) return fail(error.message)
  return ok(intent === "finalize" ? "심사를 확정했습니다. 참가자에게는 아직 보이지 않습니다." : intent === "reopen" ? "확정을 취소했습니다." : "심의 의견을 저장했습니다.")
}
