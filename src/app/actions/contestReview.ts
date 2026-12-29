"use server"

import { CONTEST_BUCKET } from "@/lib/contest"
import { CRITERIA, type JudgeHome } from "@/lib/contestReview"
import { isSupabaseConfigured } from "@/lib/supabase/env"
import { createPublicClient } from "@/lib/supabase/public"
import { knsu2026Form } from "@/content/site"

export interface JudgeState {
  status: "idle" | "ok" | "error"
  message?: string
  code?: string
  home?: JudgeHome
  /** 방금 저장한 작품. 안내 문구를 그 작품 옆에 보입니다. */
  entryId?: string
}

const text = (fd: FormData, key: string, max: number) => String(fd.get(key) ?? "").trim().slice(0, max)
const ERROR = "처리하는 중 문제가 생겼습니다. 잠시 후 다시 시도해 주세요."
const MESSAGE: Record<string, string> = {
  locked: "이미 최종 제출했거나 심사가 확정되어 바꿀 수 없습니다.",
  incomplete: "아직 채점하지 않은 작품이 있습니다.",
  not_found: "심사할 수 없는 작품입니다. 화면을 새로 열어 확인해 주세요.",
}

/** 심사위원 화면의 모든 동작: 들어가기(enter), 서약(pledge), 저장(save), 최종 제출(submit) */
export async function contestJudgeAction(prev: JudgeState, fd: FormData): Promise<JudgeState> {
  const intent = text(fd, "intent", 20)
  if (intent === "logout") return { status: "idle" }
  if (!isSupabaseConfigured) return { status: "error", message: "심사 저장소가 아직 연결되지 않았습니다." }
  const code = text(fd, "code", 30).toUpperCase()
  if (!code) return { status: "error", message: "접속 코드를 입력해 주세요." }

  const supabase = createPublicClient()
  const entryId = text(fd, "entryId", 40) || undefined
  try {
    let result = "ok"
    let message: string | undefined
    if (intent === "pledge") {
      if (fd.get("agree") !== "on") return { ...prev, status: "error", message: "서약에 동의해 주세요.", entryId: undefined }
      const { data, error } = await supabase.rpc("contest_judge_pledge", { p_code: code })
      if (error) throw new Error(error.message)
      result = data
    }
    if (intent === "save") {
      const recused = fd.get("recused") === "on"
      const scores: Record<string, number | null> = {}
      for (const c of CRITERIA) {
        const raw = text(fd, c.key, 5)
        const n = raw === "" ? null : Number(raw)
        if (!recused && n !== null && !(Number.isInteger(n) && n >= 0 && n <= c.max)) {
          return { ...prev, status: "error", message: `${c.label}은 0점부터 ${c.max}점까지 정수로 입력해 주세요.`, entryId }
        }
        scores[`p_${c.key}`] = recused ? null : n
      }
      const { data, error } = await supabase.rpc("contest_judge_save", { p_code: code, p_entry: entryId, ...scores, p_recused: recused, p_comment: text(fd, "comment", 1000) })
      if (error) throw new Error(error.message)
      result = data
      message = !recused && Object.values(scores).some((v) => v === null) ? "임시 저장했습니다. 비어 있는 점수를 채워 주세요." : "저장했습니다."
    }
    if (intent === "submit") {
      const { data, error } = await supabase.rpc("contest_judge_submit", { p_code: code })
      if (error) throw new Error(error.message)
      result = data
      message = knsu2026Form.review.submitted
    }

    const { data, error } = await supabase.rpc("contest_judge_home", { p_code: code })
    if (error) throw new Error(error.message)
    if (!data) return { status: "error", message: "접속 코드를 확인해 주세요." }
    const failed = result !== "ok"
    return { status: failed ? "error" : "ok", message: failed ? (MESSAGE[result] ?? ERROR) : message, code, home: data as JudgeHome, entryId: intent === "save" ? entryId : undefined }
  } catch (err) {
    console.error("[contestJudgeAction]", intent, (err as Error).message)
    return { ...prev, status: "error", message: ERROR, entryId: intent === "save" ? entryId : undefined }
  }
}

/** 작품 파일을 1분 동안 여는 주소. 파일 이름은 접수번호와 종류로만 만듭니다. */
export async function openJudgeFile(code: string, fileId: string, label: string): Promise<{ url: string } | { error: string }> {
  const supabase = createPublicClient()
  const { data, error } = await supabase.rpc("contest_judge_file", { p_code: String(code), p_file: String(fileId) })
  if (error || !data) return { error: "파일을 열지 못했습니다. 화면을 새로 열어 다시 시도해 주세요." }
  const ext = String(data.path).split(".").pop()
  const { data: signed, error: signError } = await supabase.storage
    .from(CONTEST_BUCKET)
    .createSignedUrl(data.path, 60, { download: `${data.receiptNo}_${String(label).slice(0, 40)}.${ext}` })
  if (signError) {
    console.error("[openJudgeFile]", signError.message)
    return { error: "파일을 열지 못했습니다. 잠시 후 다시 시도해 주세요." }
  }
  return { url: signed.signedUrl }
}
