"use server"

import { revalidatePath, updateTag } from "next/cache"
import type { FormState } from "@/app/actions/admin"
import { knsu2026 } from "@/content/site"
import { requireAdmin } from "@/lib/admin"
import { TAGS } from "@/lib/data"
import { CONTEST_BUCKET, type MentoringStatus } from "@/lib/contest"
import { POTEN_MENTORING_CAPACITY } from "@/lib/poten"

const PATH = "/admin/edu-poten"

/** 주제 컨설팅 회신. 내용을 비우고 저장하면 회신을 거둡니다. */
export async function replyPotenTopic(id: string, _prev: FormState, fd: FormData): Promise<FormState> {
  const { supabase } = await requireAdmin()
  const reply = String(fd.get("reply") ?? "").trim().slice(0, 3000)
  const mentor = String(fd.get("mentor") ?? "")
  if (reply && !knsu2026.mentors.some((m) => m.name === mentor)) return { status: "error", message: "회신하는 멘토를 선택해 주세요." }

  const { data, error } = await supabase
    .from("poten_topics")
    .update(reply ? { reply, replied_by: mentor, replied_at: new Date().toISOString() } : { reply: null, replied_by: null, replied_at: null })
    .eq("id", id)
    .select("id")
  if (error || !data?.length) return { status: "error", message: error?.message ?? "글을 찾을 수 없습니다." }
  revalidatePath(PATH)
  return { status: "success", message: reply ? "회신했습니다. 신청자 화면에 바로 보입니다." : "회신을 거두었습니다." }
}

/** 전문가 멘토링 선발. 트랙별 정원을 넘겨 선발할 수 없습니다. 시험 신청은 정원을 따로 셉니다. */
export async function setPotenMentoring(id: string, status: Exclude<MentoringStatus, "none">): Promise<FormState> {
  const { supabase } = await requireAdmin()
  if (!["applied", "selected", "declined"].includes(status)) return { status: "error", message: "잘못된 상태입니다." }
  if (status === "selected") {
    const { data: rows, error } = await supabase.from("poten_entries").select("id, track, is_trial").or(`id.eq.${id},mentoring_status.eq.selected`)
    if (error) return { status: "error", message: error.message }
    const me = rows.find((r) => r.id === id)
    if (!me) return { status: "error", message: "신청을 찾을 수 없습니다." }
    const taken = rows.filter((r) => r.id !== id && r.track === me.track && r.is_trial === me.is_trial).length
    if (taken >= POTEN_MENTORING_CAPACITY) return { status: "error", message: `이 트랙은 이미 ${POTEN_MENTORING_CAPACITY}팀(명)을 선발했습니다.` }
  }
  const { error } = await supabase.from("poten_entries").update({ mentoring_status: status }).eq("id", id).neq("mentoring_status", "none")
  if (error) return { status: "error", message: error.message }
  revalidatePath(PATH)
  return { status: "success" }
}

/** 참가 신청 삭제 (참가자, 올린 주제, 제출한 작품과 파일도 함께 지워집니다) */
export async function deletePotenEntry(id: string) {
  const { supabase } = await requireAdmin()
  // 파일은 DB에서 함께 지워지지 않으므로 먼저 지웁니다. 실패하면 신청도 남겨 다시 시도할 수 있게 합니다.
  const { data: files, error: listError } = await supabase.from("poten_files").select("path").eq("entry_id", id)
  if (listError) throw new Error(listError.message)
  if (files.length > 0) {
    const { error: fileError } = await supabase.storage.from(CONTEST_BUCKET).remove(files.map((f) => f.path))
    if (fileError) throw new Error(fileError.message)
  }
  const { error } = await supabase.from("poten_entries").delete().eq("id", id)
  if (error) throw new Error(error.message)
  // 발표한 수상작이면 DB가 공개 명단에서도 지웁니다.
  updateTag(TAGS.potenWinners)
  revalidatePath(PATH)
}

/** 만족도 조사 답변 하나를 지웁니다. */
export async function deletePotenSurveyAnswer(id: string) {
  const { supabase } = await requireAdmin()
  const { error } = await supabase.from("poten_survey_answers").delete().eq("id", id)
  if (error) throw new Error(error.message)
  revalidatePath(PATH)
}

/** 시험 운영 때 받은 신청, 시험용 심사위원, 조사 답변, 사례집과 파기 기록을 한 번에 지웁니다. */
export async function deletePotenTrials() {
  const { supabase } = await requireAdmin()
  // 사례집을 공개했거나 파기한 뒤에는 DB가 심사 상태를 잠그므로 가장 먼저 되돌립니다.
  const { data: close, error: closeError } = await supabase.from("poten_close").select("casebook_path").eq("is_trial", true).maybeSingle()
  if (closeError) throw new Error(closeError.message)
  if (close?.casebook_path) {
    const { error: fileError } = await supabase.storage.from(CONTEST_BUCKET).remove([close.casebook_path])
    if (fileError) throw new Error(fileError.message)
  }
  const { error: resetError } = await supabase
    .from("poten_close")
    .update({ casebook_path: null, casebook_size: null, casebook_published_at: null, report_submitted_on: null, purged_at: null, purge_counts: null, backup_note: null })
    .eq("is_trial", true)
  if (resetError) throw new Error(resetError.message)

  const { data, error } = await supabase.from("poten_entries").select("id").eq("is_trial", true)
  if (error) throw new Error(error.message)
  for (const { id } of data) await deletePotenEntry(id)
  const { error: surveyError } = await supabase.from("poten_survey_answers").delete().eq("is_trial", true)
  if (surveyError) throw new Error(surveyError.message)
  // 시험 파기 뒤에는 수상 명단이 신청과 끊어져 함께 지워지지 않습니다.
  const { error: winnerError } = await supabase.from("poten_winners").delete().eq("is_trial", true)
  if (winnerError) throw new Error(winnerError.message)
  const { error: judgeError } = await supabase.from("poten_judges").delete().eq("is_trial", true)
  if (judgeError) throw new Error(judgeError.message)
  const { error: stateError } = await supabase.from("poten_review_state").update({ note: null, finalized_at: null, announced_at: null }).eq("is_trial", true)
  if (stateError) throw new Error(stateError.message)
  revalidatePath(PATH)
}
