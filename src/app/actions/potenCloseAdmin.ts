"use server"

import { revalidatePath, updateTag } from "next/cache"
import type { FormState } from "@/app/actions/admin"
import { requireAdmin } from "@/lib/admin"
import { CONTEST_BUCKET, PURGE_ERROR, PURGE_PHRASE } from "@/lib/contest"
import { TAGS } from "@/lib/data"
import { POTEN_HANDOVER } from "@/lib/poten"

const text = (fd: FormData, key: string, max: number) => String(fd.get(key) ?? "").trim().slice(0, max)
const fail = (message: string): FormState => ({ status: "error", message })
const refresh = () => {
  revalidatePath("/admin/edu-poten")
  updateTag(TAGS.potenWinners)
}
const ok = (message?: string): FormState => {
  refresh()
  return { status: "success", message }
}

/** 수상자에게 작품 파일을 사례집에 실어도 되는지 확인한 결과. null이면 확인 전 */
export async function setPotenCasebookCheck(winnerId: string, value: boolean | null): Promise<void> {
  const { supabase } = await requireAdmin()
  const { error } = await supabase.from("poten_winners").update({ casebook_ok: value }).eq("id", winnerId)
  if (error) throw new Error(error.message)
  refresh()
}

/** 올린 사례집을 등록합니다. 이전 파일은 지우고, 공개는 다시 눌러야 합니다. */
export async function savePotenCasebook(trial: boolean, path: string, size: number): Promise<FormState> {
  const { supabase } = await requireAdmin()
  const { data: before } = await supabase.from("poten_close").select("casebook_path").eq("is_trial", trial).maybeSingle()
  const { error } = await supabase.from("poten_close").update({ casebook_path: path, casebook_size: size, casebook_published_at: null }).eq("is_trial", trial)
  if (error) return fail(error.message)
  if (before?.casebook_path) await supabase.storage.from(CONTEST_BUCKET).remove([before.casebook_path])
  return ok("사례집을 올렸습니다. 내용을 확인한 뒤 공개해 주세요.")
}

export async function publishPotenCasebook(trial: boolean, on: boolean): Promise<FormState> {
  const { supabase } = await requireAdmin()
  if (on) {
    const { data, error } = await supabase.from("poten_winners").select("casebook_ok").eq("is_trial", trial)
    if (error) return fail(error.message)
    if (!data.length) return fail("결과를 발표한 뒤에 공개할 수 있습니다.")
    const left = data.filter((w) => w.casebook_ok === null).length
    if (left > 0) return fail(`작품 파일을 실어도 되는지 확인하지 않은 수상작이 ${left}건 있습니다.`)
  }
  const { error } = await supabase
    .from("poten_close")
    .update({ casebook_published_at: on ? new Date().toISOString() : null })
    .eq("is_trial", trial)
  if (error) return fail(error.code === "23514" ? "사례집 파일을 먼저 올려 주세요." : error.message)
  if (!on) return ok("사례집 공개를 취소했습니다.")
  return ok(trial ? "시험 공개했습니다. 시험 사례집은 안내 페이지에 나오지 않습니다." : "사례집을 공개했습니다. 안내 페이지의 수상작 위에 보입니다.")
}

export async function savePotenReportDate(trial: boolean, _prev: FormState, fd: FormData): Promise<FormState> {
  const { supabase } = await requireAdmin()
  const date = text(fd, "date", 10)
  if (date && !/^\d{4}-\d{2}-\d{2}$/.test(date)) return fail("날짜를 확인해 주세요.")
  const { data, error } = await supabase
    .from("poten_close")
    .update({ report_submitted_on: date || null })
    .eq("is_trial", trial)
    .is("purged_at", null)
    .select("is_trial")
  if (error) return fail(error.message)
  return data.length ? ok("저장했습니다.") : fail(PURGE_ERROR.already)
}

/** 개인정보 파기. 되돌릴 수 없습니다. 제출 파일을 먼저 지우고, 남은 파일이 없을 때만 DB 자료를 지웁니다. 시험이면 시험 자료만 지웁니다. */
export async function purgePoten(trial: boolean, _prev: FormState, fd: FormData): Promise<FormState> {
  const { supabase } = await requireAdmin()
  if (POTEN_HANDOVER.some((h) => fd.get(h.name) !== "on")) return fail("필요한 자료를 모두 전달했는지 확인하고 표시해 주세요.")
  const backup = text(fd, "backup", 200)
  if (!backup) return fail(PURGE_ERROR.no_backup_note)
  if (text(fd, "phrase", 20) !== PURGE_PHRASE) return fail(`확인 문구 '${PURGE_PHRASE}'를 정확히 입력해 주세요.`)

  // 파일을 지우기 전에 조건부터 확인합니다. 지운 뒤에 막히면 파일만 사라지기 때문입니다.
  const [close, state] = await Promise.all([
    supabase.from("poten_close").select("*").eq("is_trial", trial).maybeSingle(),
    supabase.from("poten_review_state").select("*").eq("is_trial", trial).maybeSingle(),
  ])
  const loadError = close.error ?? state.error
  if (loadError) return fail(loadError.message)
  const today = new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Seoul" }).format(new Date())
  if (close.data?.purged_at) return fail(PURGE_ERROR.already)
  if (!close.data?.report_submitted_on || close.data.report_submitted_on > today) return fail(PURGE_ERROR.no_report)
  if (!state.data?.announced_at) return fail(PURGE_ERROR.not_announced)

  const files = await supabase.rpc("poten_purge_files", { p_trial: trial })
  if (files.error) return fail(files.error.message)
  const paths = files.data as string[]
  for (let i = 0; i < paths.length; i += 100) {
    const { error } = await supabase.storage.from(CONTEST_BUCKET).remove(paths.slice(i, i + 100))
    if (error) return fail(`제출 파일을 지우다 멈췄습니다. 신청 자료는 그대로 있습니다. 다시 실행해 주세요. (${error.message})`)
  }
  const { data, error } = await supabase.rpc("poten_purge", { p_trial: trial, p_backup_note: backup })
  if (error) return fail(error.message)
  if (data !== "ok") return fail(PURGE_ERROR[data as string] ?? PURGE_ERROR.files_left)
  return ok(trial ? "시험 자료를 파기했습니다." : "개인정보를 파기했습니다.")
}
