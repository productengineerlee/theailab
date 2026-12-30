"use server"

import { CONTEST_BUCKET, isContestTrial, withDownloadName } from "@/lib/contest"
import { CRITERIA, isScored, type CriterionKey, type JudgeHome } from "@/lib/contestReview"
import { newTrialHome, trialTrackOf, withTrialScore } from "@/lib/contestTrialJudge"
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

/** 입력한 점수. 범위를 벗어나면 안내 문구를 돌려줍니다. */
function readScores(fd: FormData, recused: boolean): Record<CriterionKey, number | null> | string {
  const scores: Record<CriterionKey, number | null> = { creativity: null, effect: null, ethics: null, spread: null }
  if (recused) return scores
  for (const c of CRITERIA) {
    const raw = text(fd, c.key, 5)
    const n = raw === "" ? null : Number(raw)
    if (n !== null && !(Number.isInteger(n) && n >= 0 && n <= c.max)) return `${c.label}은 0점부터 ${c.max}점까지 정수로 입력해 주세요.`
    scores[c.key] = n
  }
  return scores
}

const savedMessage = (scores: Record<CriterionKey, number | null>, recused: boolean) =>
  !recused && Object.values(scores).includes(null) ? "임시 저장했습니다. 비어 있는 점수를 채워 주세요." : "저장했습니다."

/** 시험 운영용 심사. 예시 작품과 점수를 화면 상태에만 두고 DB는 쓰지 않습니다. */
function trialJudge(prev: JudgeState, fd: FormData, intent: string, code: string): JudgeState {
  if (!isContestTrial()) return { status: "error", message: "시험 운영이 끝났습니다. 운영진에게 받은 접속 코드를 입력해 주세요." }
  const home = (intent !== "enter" && prev.home) || newTrialHome(trialTrackOf(code)!)
  const ok = (next: typeof home, message?: string, entryId?: string): JudgeState => ({ status: "ok", message, code, home: next, entryId })
  if (intent === "pledge") {
    if (fd.get("agree") !== "on") return { ...prev, status: "error", message: "서약에 동의해 주세요.", entryId: undefined }
    return ok({ ...home, pledged: true })
  }
  if (intent === "save") {
    const entryId = text(fd, "entryId", 40)
    const recused = fd.get("recused") === "on"
    const scores = readScores(fd, recused)
    if (typeof scores === "string") return { ...prev, status: "error", message: scores, entryId }
    return ok(withTrialScore(home, entryId, { ...scores, recused, comment: text(fd, "comment", 1000) || null }), savedMessage(scores, recused), entryId)
  }
  if (intent === "submit") {
    if (!home.works.every((w) => isScored(w.score))) return { ...prev, status: "error", message: MESSAGE.incomplete, entryId: undefined }
    return ok({ ...home, submittedAt: new Date().toISOString() }, knsu2026Form.review.trial.submitted)
  }
  return ok(home)
}

/** 심사위원 화면의 모든 동작: 들어가기(enter), 서약(pledge), 저장(save), 최종 제출(submit) */
export async function contestJudgeAction(prev: JudgeState, fd: FormData): Promise<JudgeState> {
  const intent = text(fd, "intent", 20)
  if (intent === "logout") return { status: "idle" }
  const code = text(fd, "code", 30).toUpperCase()
  if (trialTrackOf(code)) return trialJudge(prev, fd, intent, code)
  if (!isSupabaseConfigured) return { status: "error", message: "심사 저장소가 아직 연결되지 않았습니다." }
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
      const read = readScores(fd, recused)
      if (typeof read === "string") return { ...prev, status: "error", message: read, entryId }
      const scores = Object.fromEntries(CRITERIA.map((c) => [`p_${c.key}`, read[c.key]]))
      const { data, error } = await supabase.rpc("contest_judge_save", { p_code: code, p_entry: entryId, ...scores, p_recused: recused, p_comment: text(fd, "comment", 1000) })
      if (error) throw new Error(error.message)
      result = data
      message = savedMessage(read, recused)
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
  if (trialTrackOf(String(code))) return { error: knsu2026Form.review.trial.noFile }
  const supabase = createPublicClient()
  const { data, error } = await supabase.rpc("contest_judge_file", { p_code: String(code), p_file: String(fileId) })
  if (error || !data) return { error: "파일을 열지 못했습니다. 화면을 새로 열어 다시 시도해 주세요." }
  const ext = String(data.path).split(".").pop()
  const { data: signed, error: signError } = await supabase.storage
    .from(CONTEST_BUCKET)
    .createSignedUrl(data.path, 60)
  if (signError) {
    console.error("[openJudgeFile]", signError.message)
    return { error: "파일을 열지 못했습니다. 잠시 후 다시 시도해 주세요." }
  }
  return { url: withDownloadName(signed.signedUrl, `${data.receiptNo}_${String(label).slice(0, 40)}.${ext}`) }
}
