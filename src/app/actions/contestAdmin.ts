"use server"

import { revalidatePath } from "next/cache"
import type { FormState } from "@/app/actions/admin"
import { knsu2026 } from "@/content/site"
import { requireAdmin } from "@/lib/admin"
import { CONTEST_BUCKET, CONTEST_TRIAL_PREFIX, MENTORING_CAPACITY, type MentoringStatus } from "@/lib/contest"

const PATH = "/admin/contest"

/** 주제 컨설팅 회신. 내용을 비우고 저장하면 회신을 거둡니다. */
export async function replyContestTopic(id: string, _prev: FormState, fd: FormData): Promise<FormState> {
  const { supabase } = await requireAdmin()
  const reply = String(fd.get("reply") ?? "").trim().slice(0, 3000)
  const mentor = String(fd.get("mentor") ?? "")
  if (reply && !knsu2026.mentors.some((m) => m.name === mentor)) return { status: "error", message: "회신하는 멘토를 선택해 주세요." }

  const { data, error } = await supabase
    .from("contest_topics")
    .update(reply ? { reply, replied_by: mentor, replied_at: new Date().toISOString() } : { reply: null, replied_by: null, replied_at: null })
    .eq("id", id)
    .select("id")
  if (error || !data?.length) return { status: "error", message: error?.message ?? "글을 찾을 수 없습니다." }
  revalidatePath(PATH, "layout")
  return { status: "success", message: reply ? "회신했습니다. 신청자 화면에 바로 보입니다." : "회신을 거두었습니다." }
}

/** 만족도 조사 답변 하나 삭제 (시험 답변 정리용). 누구의 답변인지는 알 수 없습니다. */
export async function deleteSurveyAnswer(id: string) {
  const { supabase } = await requireAdmin()
  const { error } = await supabase.from("contest_survey_answers").delete().eq("id", id)
  if (error) throw new Error(error.message)
  revalidatePath(PATH, "layout")
}

/** 라이브 멘토링 선발. 정원(10명)을 넘겨 선발할 수 없습니다. */
export async function setMentoringStatus(id: string, status: Exclude<MentoringStatus, "none">): Promise<FormState> {
  const { supabase } = await requireAdmin()
  if (!["applied", "selected", "declined"].includes(status)) return { status: "error", message: "잘못된 상태입니다." }
  if (status === "selected") {
    const { count, error } = await supabase.from("contest_entries").select("id", { count: "exact", head: true }).eq("mentoring_status", "selected").neq("id", id)
    if (error) return { status: "error", message: error.message }
    if ((count ?? 0) >= MENTORING_CAPACITY) return { status: "error", message: `이미 ${MENTORING_CAPACITY}명을 선발했습니다.` }
  }
  const { error } = await supabase.from("contest_entries").update({ mentoring_status: status }).eq("id", id).neq("mentoring_status", "none")
  if (error) return { status: "error", message: error.message }
  revalidatePath(PATH, "layout")
  return { status: "success" }
}

/** 시험 운영 때 받은 신청(이름이 '시험_'으로 시작하고 신청 시작 전에 접수)을 파일까지 한 번에 지웁니다. */
export async function deleteTrialEntries() {
  const { supabase } = await requireAdmin()
  const { data, error: listError } = await supabase.from("contest_entries").select("id, name").lt("created_at", knsu2026.applyStart)
  if (listError) throw new Error(listError.message)
  const ids = data.filter((e) => e.name.startsWith(CONTEST_TRIAL_PREFIX)).map((e) => e.id)
  for (const id of ids) await deleteContestEntry(id)
  revalidatePath(PATH, "layout")
}

/** 참가 신청 삭제 (올린 주제와 제출한 작품도 함께 지워집니다) */
export async function deleteContestEntry(id: string) {
  const { supabase } = await requireAdmin()
  // 파일은 DB에서 함께 지워지지 않으므로 먼저 지웁니다. 실패하면 신청도 남겨 다시 시도할 수 있게 합니다.
  const { data: files } = await supabase.from("contest_files").select("path").eq("entry_id", id)
  if (files?.length) {
    const { error: fileError } = await supabase.storage.from(CONTEST_BUCKET).remove(files.map((f) => f.path))
    if (fileError) throw new Error(fileError.message)
  }
  const { error } = await supabase.from("contest_entries").delete().eq("id", id)
  if (error) throw new Error(error.message)
  revalidatePath(PATH, "layout")
}
