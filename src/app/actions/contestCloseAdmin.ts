"use server"

import { revalidatePath, updateTag } from "next/cache"
import type { FormState } from "@/app/actions/admin"
import { knsu2026 } from "@/content/site"
import { requireAdmin } from "@/lib/admin"
import { CONTEST_BUCKET, OPEN_FOLDER, PURGE_PHRASE } from "@/lib/contest"
import { TAGS } from "@/lib/data"

const PATH = "/admin/contest"
const CONTEST = "knsu-2026"
const MB = 1024 * 1024
const text = (fd: FormData, key: string, max: number) => String(fd.get(key) ?? "").trim().slice(0, max)
const fail = (message: string): FormState => ({ status: "error", message })
const refresh = () => {
  revalidatePath(PATH, "layout")
  updateTag(TAGS.contestWinners)
}
const ok = (message?: string): FormState => {
  refresh()
  return { status: "success", message }
}

/** 브라우저가 올린 사진을 목록에 넣습니다. 공개하기 전까지는 관리자만 봅니다. */
export async function addContestPhoto(photo: { path: string; width: number; height: number; order: number }): Promise<FormState> {
  const { supabase } = await requireAdmin()
  const { error } = await supabase.from("contest_photos").insert({ path: photo.path, width: photo.width, height: photo.height, sort_order: photo.order })
  if (!error) return ok()
  // 목록에 없는 파일이 저장소에 남지 않게 지웁니다.
  if (photo.path.startsWith(`${OPEN_FOLDER}/photo/`)) await supabase.storage.from(CONTEST_BUCKET).remove([photo.path])
  return fail(error.message)
}

export async function saveContestPhoto(id: string, _prev: FormState, fd: FormData): Promise<FormState> {
  const { supabase } = await requireAdmin()
  const order = Number(text(fd, "order", 5))
  if (!Number.isInteger(order)) return fail("순서는 숫자로 입력해 주세요.")
  const { error } = await supabase.from("contest_photos").update({ caption: text(fd, "caption", 100) || null, sort_order: order }).eq("id", id)
  return error ? fail(error.message) : ok("저장했습니다.")
}

export async function setContestPhotoPublished(id: string, on: boolean): Promise<void> {
  const { supabase } = await requireAdmin()
  const { error } = await supabase.from("contest_photos").update({ is_published: on }).eq("id", id)
  if (error) throw new Error(error.message)
  refresh()
}

/** 아직 공개하지 않은 사진을 모두 공개합니다. */
export async function publishContestPhotos(): Promise<void> {
  const { supabase } = await requireAdmin()
  const { error } = await supabase.from("contest_photos").update({ is_published: true }).eq("is_published", false)
  if (error) throw new Error(error.message)
  refresh()
}

export async function deleteContestPhoto(id: string): Promise<void> {
  const { supabase } = await requireAdmin()
  const { data } = await supabase.from("contest_photos").select("path").eq("id", id).maybeSingle()
  if (!data) return refresh()
  const { error: fileError } = await supabase.storage.from(CONTEST_BUCKET).remove([data.path])
  if (fileError) throw new Error(fileError.message)
  const { error } = await supabase.from("contest_photos").delete().eq("id", id)
  if (error) throw new Error(error.message)
  refresh()
}

/** 수상자에게 작품 파일을 사례집에 실어도 되는지 확인한 결과 */
export async function setCasebookCheck(winnerId: string, value: "included" | "excluded" | "none"): Promise<void> {
  const { supabase } = await requireAdmin()
  const { error } =
    value === "none"
      ? await supabase.from("contest_casebook_checks").delete().eq("winner_id", winnerId)
      : await supabase.from("contest_casebook_checks").upsert({ winner_id: winnerId, included: value === "included" })
  if (error) throw new Error(error.message)
  refresh()
}

/** 올린 사례집을 등록합니다. 이전 파일은 지우고, 공개는 다시 눌러야 합니다. */
export async function saveCasebook(path: string, size: number): Promise<FormState> {
  const { supabase } = await requireAdmin()
  const { data: before } = await supabase.from("contest_close").select("casebook_path").maybeSingle()
  const { error } = await supabase.from("contest_close").update({ casebook_path: path, casebook_size: size, casebook_published_at: null }).eq("contest", CONTEST)
  if (error) return fail(error.message)
  if (before?.casebook_path) await supabase.storage.from(CONTEST_BUCKET).remove([before.casebook_path])
  return ok(`사례집을 올렸습니다. (${(size / MB).toFixed(1)}MB) 내용을 확인한 뒤 공개해 주세요.`)
}

export async function publishCasebook(on: boolean): Promise<FormState> {
  const { supabase } = await requireAdmin()
  if (on) {
    const [winners, checks] = await Promise.all([supabase.from("contest_winners").select("id"), supabase.from("contest_casebook_checks").select("winner_id")])
    const error = winners.error ?? checks.error
    if (error) return fail(error.message)
    if (!winners.data?.length) return fail("결과를 발표한 뒤에 공개할 수 있습니다.")
    const left = winners.data.length - (checks.data?.length ?? 0)
    if (left > 0) return fail(`작품 파일을 실어도 되는지 확인하지 않은 수상자가 ${left}명 있습니다.`)
  }
  const { error } = await supabase
    .from("contest_close")
    .update({ casebook_published_at: on ? new Date().toISOString() : null })
    .eq("contest", CONTEST)
  if (error) return fail(error.code === "23514" ? "사례집 파일을 먼저 올려 주세요." : error.message)
  return ok(on ? "사례집을 공개했습니다." : "사례집 공개를 취소했습니다.")
}

/** 적용 현황 등록·수정. 저장하면 수상작 카드에 바로 보입니다. */
export async function saveContestSpread(id: string | null, _prev: FormState, fd: FormData): Promise<FormState> {
  const { supabase } = await requireAdmin()
  const row = { winner_id: text(fd, "winner", 36), place: text(fd, "place", 100), period: text(fd, "period", 50), body: text(fd, "body", 500), status: text(fd, "status", 10) }
  if (!row.winner_id) return fail("수상작을 선택해 주세요.")
  if (!row.place || !row.period || !row.body) return fail("적용한 곳, 시기, 내용을 모두 적어 주세요.")
  if (!(row.status in knsu2026.spread.status)) return fail("상태를 선택해 주세요.")
  const table = supabase.from("contest_spread")
  const { error } = id ? await table.update(row).eq("id", id) : await table.insert(row)
  return error ? fail(error.message) : ok("저장했습니다. 안내 페이지에 바로 보입니다.")
}

export async function deleteContestSpread(id: string): Promise<void> {
  const { supabase } = await requireAdmin()
  const { error } = await supabase.from("contest_spread").delete().eq("id", id)
  if (error) throw new Error(error.message)
  refresh()
}

export async function saveReportDate(_prev: FormState, fd: FormData): Promise<FormState> {
  const { supabase } = await requireAdmin()
  const date = text(fd, "date", 10)
  if (date && !/^\d{4}-\d{2}-\d{2}$/.test(date)) return fail("날짜를 확인해 주세요.")
  const { data, error } = await supabase
    .from("contest_close")
    .update({ report_submitted_on: date || null })
    .eq("contest", CONTEST)
    .is("purged_at", null)
    .select("contest")
  if (error) return fail(error.message)
  return data.length ? ok("저장했습니다.") : fail("이미 파기했습니다.")
}

const PURGE_ERROR: Record<string, string> = {
  already: "이미 파기했습니다.",
  no_report: "결과보고서 제출일을 먼저 저장해 주세요. 제출일 전에는 파기할 수 없습니다.",
  not_announced: "결과를 발표하지 않아 남길 수상 명단이 없습니다. 발표한 뒤에 파기해 주세요.",
  no_backup_note: "DB 백업 보관 기간을 적어 주세요.",
}

/** 개인정보 파기. 되돌릴 수 없습니다. 제출 파일을 먼저 지우고, 남은 파일이 없을 때만 DB 자료를 지웁니다. */
export async function purgeContest(_prev: FormState, fd: FormData): Promise<FormState> {
  const { supabase } = await requireAdmin()
  if (["entries", "review", "mileage", "works"].some((k) => fd.get(k) !== "on")) return fail("필요한 자료를 모두 전달했는지 확인하고 표시해 주세요.")
  const backup = text(fd, "backup", 200)
  if (!backup) return fail(PURGE_ERROR.no_backup_note)
  if (text(fd, "phrase", 20) !== PURGE_PHRASE) return fail(`확인 문구 '${PURGE_PHRASE}'를 정확히 입력해 주세요.`)

  // 파일을 지우기 전에 조건부터 확인합니다. 지운 뒤에 막히면 파일만 사라지기 때문입니다.
  const [close, state] = await Promise.all([supabase.from("contest_close").select("*").maybeSingle(), supabase.from("contest_review_state").select("*").maybeSingle()])
  const loadError = close.error ?? state.error
  if (loadError) return fail(loadError.message)
  const today = new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Seoul" }).format(new Date())
  if (close.data?.purged_at) return fail(PURGE_ERROR.already)
  if (!close.data?.report_submitted_on || close.data.report_submitted_on > today) return fail(PURGE_ERROR.no_report)
  if (!state.data?.announced_at) return fail(PURGE_ERROR.not_announced)

  const files = await supabase.rpc("contest_purge_files")
  if (files.error) return fail(files.error.message)
  const paths = files.data as string[]
  for (let i = 0; i < paths.length; i += 100) {
    const { error } = await supabase.storage.from(CONTEST_BUCKET).remove(paths.slice(i, i + 100))
    if (error) return fail(`제출 파일을 지우다 멈췄습니다. 신청 자료는 그대로 있습니다. 다시 실행해 주세요. (${error.message})`)
  }
  const { data, error } = await supabase.rpc("contest_purge", { p_backup_note: backup })
  if (error) return fail(error.message)
  if (data !== "ok") return fail(PURGE_ERROR[data as string] ?? "지워지지 않은 제출 파일이 있어 멈췄습니다. 신청 자료는 그대로 있습니다. 다시 실행해 주세요.")
  return ok("개인정보를 파기했습니다.")
}
