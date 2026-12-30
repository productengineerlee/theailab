"use server"

import { eduPotenForm } from "@/content/site"
import { CONTEST_BUCKET, withDownloadName } from "@/lib/contest"
import { POTEN_JUDGING, potenCriteria, type PotenJudgeHome } from "@/lib/potenReview"
import { isSupabaseConfigured } from "@/lib/supabase/env"
import { createPublicClient } from "@/lib/supabase/public"

export interface PotenJudgeState {
  status: "idle" | "ok" | "error"
  message?: string
  code?: string
  home?: PotenJudgeHome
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
export async function potenJudgeAction(prev: PotenJudgeState, fd: FormData): Promise<PotenJudgeState> {
  const intent = text(fd, "intent", 20)
  if (intent === "logout") return { status: "idle" }
  if (!isSupabaseConfigured) return { status: "error", message: "심사 저장소가 아직 연결되지 않았습니다." }
  const code = text(fd, "code", 30).toUpperCase()
  if (!code) return { status: "error", message: "접속 코드를 입력해 주세요." }

  const supabase = createPublicClient()
  const entryId = intent === "save" ? text(fd, "entryId", 40) : undefined
  const fail = (message: string): PotenJudgeState => ({ ...prev, status: "error", message, entryId })
  const call = async (fn: string, args: Record<string, unknown> = {}) => {
    const { data, error } = await supabase.rpc(fn, { p_code: code, ...args })
    if (error) throw new Error(error.message)
    return data
  }
  try {
    let result = "ok"
    let message: string | undefined
    if (intent === "pledge") {
      if (fd.get("agree") !== "on") return fail("서약에 동의해 주세요.")
      result = await call("poten_judge_pledge")
    }
    if (intent === "save") {
      if (!prev.home) return fail(ERROR)
      const recused = fd.get("recused") === "on"
      const max = POTEN_JUDGING.itemMax
      const scores: (number | null)[] = []
      if (!recused) {
        for (const [i, c] of potenCriteria(prev.home.track).entries()) {
          const raw = text(fd, `score${i}`, 5)
          const n = raw === "" ? null : Number(raw)
          if (n !== null && !(Number.isInteger(n) && n >= 0 && n <= max)) return fail(`${c.label}: 0점부터 ${max}점까지 정수로 입력해 주세요.`)
          scores.push(n)
        }
      }
      result = await call("poten_judge_save", { p_entry: entryId, p_scores: recused ? null : scores, p_recused: recused, p_comment: text(fd, "comment", 1000) })
      message = scores.includes(null) ? "임시 저장했습니다. 비어 있는 점수를 채워 주세요." : "저장했습니다."
    }
    if (intent === "submit") {
      result = await call("poten_judge_submit")
      message = eduPotenForm.review.submitted
    }
    const home = (await call("poten_judge_home")) as PotenJudgeHome | null
    if (!home) return { status: "error", message: "접속 코드를 확인해 주세요." }
    const failed = result !== "ok"
    return { status: failed ? "error" : "ok", message: failed ? (MESSAGE[result] ?? ERROR) : message, code, home, entryId }
  } catch (err) {
    console.error("[potenJudgeAction]", intent, (err as Error).message)
    return fail(ERROR)
  }
}

/** 작품 파일을 1분 동안 여는 주소. 파일 이름은 접수번호와 종류로만 만듭니다. */
export async function openPotenJudgeFile(code: string, fileId: string, label: string): Promise<{ url: string } | { error: string }> {
  const supabase = createPublicClient()
  const { data, error } = await supabase.rpc("poten_judge_file", { p_code: String(code), p_file: String(fileId) })
  if (error || !data) return { error: "파일을 열지 못했습니다. 화면을 새로 열어 다시 시도해 주세요." }
  const ext = String(data.path).split(".").pop()
  const { data: signed, error: signError } = await supabase.storage
    .from(CONTEST_BUCKET)
    .createSignedUrl(data.path, 60)
  if (signError) {
    console.error("[openPotenJudgeFile]", signError.message)
    return { error: "파일을 열지 못했습니다. 잠시 후 다시 시도해 주세요." }
  }
  return { url: withDownloadName(signed.signedUrl, `${data.receiptNo}_${String(label).slice(0, 40)}.${ext}`) }
}
