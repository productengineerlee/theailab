"use server"

import { randomBytes } from "node:crypto"
import { revalidatePath, updateTag } from "next/cache"
import type { FormState } from "@/app/actions/admin"
import { eduPoten } from "@/content/site"
import { requireAdmin } from "@/lib/admin"
import type { CheckStatus } from "@/lib/contestReview"
import { TAGS } from "@/lib/data"
import { potenTrack, type PotenTrack } from "@/lib/poten"
import { canAwardPoten, POTEN_JUDGING, suggestPotenAwards, trackPoten } from "@/lib/potenReview"
import { loadPotenReview } from "@/lib/potenReviewData"

// 심사 동작은 화면이 보여 준 쪽(시험 또는 실제)을 trial로 받습니다. 화면을 연 뒤 시험 운영이 끝나도 섞이지 않습니다.
const text = (fd: FormData, key: string, max: number) => String(fd.get(key) ?? "").trim().slice(0, max)
const fail = (message: string): FormState => ({ status: "error", message })
const ok = (message?: string): FormState => {
  revalidatePath("/admin/edu-poten")
  return { status: "success", message }
}

export async function addPotenJudge(trial: boolean, _prev: FormState, fd: FormData): Promise<FormState> {
  const { supabase } = await requireAdmin()
  const track = text(fd, "track", 10)
  const name = text(fd, "name", 50)
  if (!potenTrack(track)) return fail("트랙을 선택해 주세요.")
  if (!name) return fail("이름을 입력해 주세요.")
  const code = `J-${randomBytes(6).toString("hex").toUpperCase().match(/.{4}/g)!.join("-")}`
  const { error } = await supabase
    .from("poten_judges")
    .insert({ is_trial: trial, track, name, affiliation: text(fd, "affiliation", 100) || null, is_external: fd.get("external") === "on", code })
  return error ? fail(error.message) : ok(`${name} 위원을 등록했습니다. 접속 코드를 전달해 주세요.`)
}

export async function deletePotenJudge(trial: boolean, id: string) {
  const { supabase } = await requireAdmin()
  const { data: state, error: stateError } = await supabase.from("poten_review_state").select("*").eq("is_trial", trial).maybeSingle()
  if (stateError) throw new Error(stateError.message)
  if (state?.finalized_at) throw new Error("심사가 확정되어 심사위원을 삭제할 수 없습니다.")
  const { error } = await supabase.from("poten_judges").delete().eq("id", id).eq("is_trial", trial)
  if (error) throw new Error(error.message)
  ok()
}

/** 최종 제출한 위원이 점수를 고칠 수 있게 풉니다. */
export async function unlockPotenJudge(id: string) {
  const { supabase } = await requireAdmin()
  const { error } = await supabase.from("poten_judges").update({ submitted_at: null }).eq("id", id)
  if (error) throw new Error(error.message)
  ok()
}

/** 사전 점검. 심사 대상으로 표시한 작품만 심사위원에게 보입니다. */
export async function checkPotenWork(id: string, _prev: FormState, fd: FormData): Promise<FormState> {
  const { supabase } = await requireAdmin()
  const status = text(fd, "status", 10) as CheckStatus
  const note = text(fd, "note", 500)
  if (!["pending", "ok", "fix", "excluded"].includes(status)) return fail("점검 결과를 선택해 주세요.")
  if ((status === "fix" || status === "excluded") && !note) return fail("사유를 적어 주세요.")
  const row = { entry_id: id, check_status: status, check_note: note || null, ...(status === "ok" ? {} : { award: null }) }
  const { error } = await supabase.from("poten_reviews").upsert(row)
  if (error) return fail(error.message)
  return ok(status === "fix" ? "저장했습니다. 신청자의 '내 신청 확인'에 안내가 보입니다. 연락은 따로 해 주세요." : "저장했습니다.")
}

export async function setPotenAward(trial: boolean, track: PotenTrack, id: string, _prev: FormState, fd: FormData): Promise<FormState> {
  const { supabase } = await requireAdmin()
  const award = text(fd, "award", 10)
  const { data, error: loadError } = await loadPotenReview(supabase, trial)
  if (!data) return fail(loadError)
  const { ranked } = trackPoten(data, track)
  const work = ranked.find((w) => w.entryId === id)
  if (!work) return fail("심사 대상이 아닌 작품입니다.")
  if (award !== "none") {
    const { rows, unit } = eduPoten.awards[track]
    const slot = rows.find((a) => a.grade === award)
    if (!slot) return fail("시상 등급을 확인해 주세요.")
    if (!canAwardPoten(work)) return fail(`평균 ${POTEN_JUDGING.minAverage}점 미만은 본상에서 제외합니다.`)
    if (ranked.filter((w) => w.award === award && w.entryId !== id).length >= slot.count) return fail(`${award}은 ${slot.count}${unit}까지입니다.`)
  }
  const { error } = await supabase.from("poten_reviews").update({ award: award === "none" ? null : award }).eq("entry_id", id)
  return error ? fail(error.message) : ok()
}

/** 순위대로 등급을 채웁니다. 이미 정한 등급은 지우고 다시 채웁니다. */
export async function fillPotenAwards(trial: boolean, track: PotenTrack): Promise<FormState> {
  const { supabase } = await requireAdmin()
  const { data, error: loadError } = await loadPotenReview(supabase, trial)
  if (!data) return fail(loadError)
  const { ranked, done } = trackPoten(data, track)
  if (!done) return fail("모든 심사위원이 채점을 제출한 뒤에 채울 수 있습니다.")
  const awards = suggestPotenAwards(track, ranked)
  for (const w of ranked) {
    const award = awards.get(w.entryId) ?? null
    if (award === w.award) continue
    const { error } = await supabase.from("poten_reviews").update({ award }).eq("entry_id", w.entryId)
    if (error) return fail(error.message)
  }
  return ok(ranked.some((w) => w.tied && canAwardPoten(w) && !awards.has(w.entryId)) ? "순위대로 채웠습니다. 비어 있는 동점 작품은 심의로 정해 주세요." : "순위대로 채웠습니다.")
}

export async function finalizePotenReview(trial: boolean, _prev: FormState, fd: FormData): Promise<FormState> {
  const { supabase } = await requireAdmin()
  const note = text(fd, "note", 3000) || null
  const intent = text(fd, "intent", 10)
  const { data, error: loadError } = await loadPotenReview(supabase, trial)
  if (!data) return fail(loadError)
  if (intent === "reopen" && data.state?.announced_at) return fail("이미 발표했습니다. 발표를 먼저 취소해 주세요.")
  if (intent === "finalize") {
    const tracks = eduPoten.tracks.map((t) => ({ name: t.name, ...trackPoten(data, t.key) })).filter((t) => t.total > 0)
    if (tracks.length === 0) return fail("제출된 작품이 없습니다.")
    for (const t of tracks) {
      if (t.unchecked > 0) return fail(`${t.name}: 사전 점검이 끝나지 않은 작품이 ${t.unchecked}편 있습니다.`)
      if (t.targets.length > 0 && !t.done) return fail(`${t.name}: 채점을 제출하지 않은 심사위원이 있습니다.`)
      if (t.ranked.some((w) => w.average === null)) return fail(`${t.name}: 모든 위원이 심사에서 빠져 점수가 없는 작품이 있습니다.`)
      if (t.ranked.some((w) => w.award && !canAwardPoten(w))) return fail(`${t.name}: 평균 ${POTEN_JUDGING.minAverage}점 미만인 작품에 본상이 지정되어 있습니다.`)
      if (t.ranked.some(canAwardPoten) && !t.ranked.some((w) => w.award)) return fail(`${t.name}: 시상 등급을 정해 주세요.`)
    }
  }
  const finalized_at = intent === "finalize" ? new Date().toISOString() : intent === "reopen" ? null : (data.state?.finalized_at ?? null)
  const { error } = await supabase.from("poten_review_state").update({ note, finalized_at }).eq("is_trial", trial)
  if (error) return fail(error.message)
  return ok(intent === "finalize" ? "심사를 확정했습니다. 참가자에게는 아직 보이지 않습니다." : intent === "reopen" ? "확정을 취소했습니다." : "심의 의견을 저장했습니다.")
}

/** 결과 발표 또는 발표 취소. 시험 결과는 본인의 '내 신청 확인'에만 보이고 안내 페이지에는 나오지 않습니다. */
export async function announcePotenResult(trial: boolean, on: boolean): Promise<FormState> {
  const { supabase } = await requireAdmin()
  const { data, error } = await supabase.rpc("poten_announce", { p_trial: trial, p_on: on })
  if (error) return fail(error.message)
  if (data !== "ok") return fail("심사를 확정한 뒤에 발표할 수 있습니다.")
  updateTag(TAGS.potenWinners)
  if (!on) return ok("발표를 취소했습니다. 결과가 더 이상 보이지 않습니다.")
  return ok(trial ? "시험 발표했습니다. 결과는 '내 신청 확인'에만 보입니다." : "발표했습니다. 안내 페이지와 '내 신청 확인'에 결과가 보입니다.")
}
