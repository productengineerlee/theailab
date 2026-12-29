"use server"

import { knsu2026, knsu2026Form } from "@/content/site"
import { isSupabaseConfigured } from "@/lib/supabase/env"
import { createPublicClient } from "@/lib/supabase/public"
import { applyPhase, checkContestFile, CONTEST_TRIAL_PREFIX, contestTopicsFor, isContestTrial, submitPhase, surveyPhase, type ContestFileKind, type ContestMine, type ContestResult, type SurveyAnswers } from "@/lib/contest"

export interface ContestApplyState {
  status: "idle" | "success" | "error"
  message?: string
  receiptNo?: string
  fieldErrors?: Partial<Record<string, string>>
  values?: Record<string, string>
}

export interface ContestMyState {
  status: "idle" | "ok" | "error"
  message?: string
  /** 조회에 성공한 신청. 이후 글 올리기·멘토링 신청에 같은 접수번호와 연락처를 씁니다. */
  mine?: ContestMine
  receipt?: string
  phone?: string
  /** 안내 문구를 어느 칸 옆에 보일지 정합니다. */
  intent?: string
}

const text = (fd: FormData, key: string, max: number) => String(fd.get(key) ?? "").trim().slice(0, max)
const digits = (s: string) => s.replace(/\D/g, "")
const SAVE_ERROR = "저장하는 중 문제가 생겼습니다. 잠시 후 다시 시도해 주세요."

export async function submitContestEntry(_prev: ContestApplyState, fd: FormData): Promise<ContestApplyState> {
  const values = Object.fromEntries([...fd.entries()].filter(([k, v]) => !k.startsWith("$") && typeof v === "string")) as Record<string, string>
  // 스팸 방지: 사람에게 보이지 않는 칸이 채워져 있으면 저장하지 않습니다.
  if (text(fd, "website", 100)) return { status: "error", message: SAVE_ERROR, values }
  if (applyPhase() !== "open") return { status: "error", message: "지금은 참가 신청 기간이 아닙니다.", values }

  const track = text(fd, "track", 10)
  const isStudent = track === "student"
  const d = {
    name: text(fd, "name", 50),
    studentNo: isStudent ? text(fd, "studentNo", 20) : "",
    department: text(fd, "department", 100),
    staffType: isStudent ? "" : text(fd, "staffType", 10),
    phone: digits(text(fd, "phone", 30)),
  }

  const e: Record<string, string> = {}
  if (!isStudent && track !== "staff") e.track = "참가 트랙을 선택해 주세요."
  if (!d.name) e.name = "이름을 입력해 주세요."
  if (isStudent && !/^[0-9A-Za-z-]{4,20}$/.test(d.studentNo)) e.studentNo = "학번을 확인해 주세요."
  if (!isStudent && !["faculty", "employee"].includes(d.staffType)) e.staffType = "교원과 직원 중에서 선택해 주세요."
  if (!d.department) e.department = isStudent ? "학과를 입력해 주세요." : "소속을 입력해 주세요."
  if (!/^\d{9,11}$/.test(d.phone)) e.phone = "연락 가능한 전화번호를 입력해 주세요."
  if (fd.get("privacy") !== "on") e.privacy = "개인정보 수집·이용에 동의해 주세요."
  if (fd.get("entrust") !== "on") e.entrust = "개인정보 처리 위탁에 동의해 주세요."
  if (Object.keys(e).length > 0) return { status: "error", message: "입력 내용을 확인해 주세요.", fieldErrors: e, values }

  if (!isSupabaseConfigured) return { status: "error", message: "신청 저장소가 아직 연결되지 않았습니다.", values }

  const { data, error } = await createPublicClient().rpc("contest_apply", {
    p_track: track,
    p_name: isContestTrial() ? `${CONTEST_TRIAL_PREFIX}${d.name}`.slice(0, 50) : d.name,
    p_student_no: d.studentNo,
    p_department: d.department,
    p_staff_type: d.staffType,
    p_phone: d.phone,
    p_photo_consent: fd.get("photo") === "on",
  })
  if (error) {
    if (error.code === "23505") {
      return { status: "error", message: "이미 신청한 연락처 또는 학번입니다. '내 신청 확인'에서 접수번호로 확인해 주세요.", values }
    }
    console.error("[submitContestEntry]", error.code, error.message)
    return { status: "error", message: SAVE_ERROR, values }
  }
  return { status: "success", receiptNo: String(data) }
}

async function lookup(receipt: string, phone: string): Promise<ContestMine | null> {
  const { data, error } = await createPublicClient().rpc("contest_lookup", { p_receipt: receipt, p_phone: phone })
  if (error) throw new Error(error.message)
  if (!data) return null
  const mine = data as ContestMine
  if (submitPhase() === "before") return mine
  const { data: submission, error: submissionError } = await createPublicClient().rpc("contest_my_submission", { p_receipt: receipt, p_phone: phone })
  if (submissionError) throw new Error(submissionError.message)
  // 결과용 SQL을 실행하기 전에도 화면은 열려야 하므로, 오류면 결과만 비웁니다.
  const [note, result] = await Promise.all([fixNote(receipt, phone), createPublicClient().rpc("contest_my_result", { p_receipt: receipt, p_phone: phone })])
  if (result.error) console.error("[contest_my_result]", result.error.message)
  return { ...mine, submission, fixNote: note, result: result.error ? null : (result.data as ContestResult) }
}

/** 만족도 조사 제출. 문제가 있으면 안내 문구를, 제출했으면 null을 돌려줍니다. */
async function submitSurvey(receipt: string, phone: string, fd: FormData): Promise<string | null> {
  if (surveyPhase() !== "open") return "지금은 만족도 조사 기간이 아닙니다."
  const { basic, rating, open } = knsu2026.survey
  const answers: SurveyAnswers = {
    basic: basic.map((q, i) => q.options.find((o) => o === text(fd, `basic${i}`, 50)) ?? null),
    rating: rating.map((q, i) => (!q.off && /^[1-5]$/.test(text(fd, `rating${i}`, 1)) ? Number(text(fd, `rating${i}`, 1)) : null)),
    open: open.map((_, i) => text(fd, `open${i}`, 1000) || null),
  }
  if (answers.basic.includes(null) || rating.some((q, i) => !q.off && answers.rating[i] === null)) return "답하지 않은 문항이 있습니다. 의견을 적는 문항을 뺀 모든 문항에 답해 주세요."
  // 답변은 누구의 것인지 알 수 없어 나중에 골라 지우기 어려우므로, 시험 운영 중에는 저장하지 않습니다.
  if (isContestTrial()) return null
  const { data, error } = await createPublicClient().rpc("contest_survey_submit", { p_receipt: receipt, p_phone: phone, p_answers: answers })
  if (error) throw new Error(error.message)
  if (data === "already") return "이미 만족도 조사에 참여했습니다."
  return data === "ok" ? null : "일치하는 신청이 없습니다."
}

/** 보완 요청 안내. 요청이 없으면 null (심사용 SQL을 실행하기 전에도 화면은 열려야 하므로 오류는 요청 없음으로 봅니다) */
async function fixNote(receipt: string, phone: string): Promise<string | null> {
  const { data, error } = await createPublicClient().rpc("contest_fix_note", { p_receipt: receipt, p_phone: phone })
  if (error) console.error("[fixNote]", error.message)
  return error ? null : (data as string | null)
}

/** 제출 기간이거나, 마감 뒤라도 보완 요청을 받았으면 제출할 수 있습니다. */
async function canSubmit(receipt: string, phone: string) {
  const phase = submitPhase()
  return phase === "open" || (phase === "after" && (await fixNote(receipt, phone)) !== null)
}

interface UploadRequest {
  kind: ContestFileKind
  name: string
  size: number
}

/** 파일을 올릴 자리를 받습니다. 파일은 브라우저가 비공개 저장소에 바로 올립니다. (Vercel 요청 크기 제한) */
export async function prepareContestUpload(receipt: string, phone: string, files: UploadRequest[]): Promise<{ error: string } | { slots: { id: string; path: string }[] }> {
  if (!isSupabaseConfigured) return { error: "제출 저장소가 아직 연결되지 않았습니다." }
  if (!(await canSubmit(String(receipt), String(phone)))) return { error: "지금은 작품 제출 기간이 아닙니다." }
  if (!Array.isArray(files) || files.length > 7) return { error: "파일 개수를 확인해 주세요." }
  const supabase = createPublicClient()
  const slots: { id: string; path: string }[] = []
  for (const { kind, name, size } of files) {
    const problem = checkContestFile(kind, { name: String(name), size: Number(size) })
    if (problem) return { error: problem }
    const { data, error } = await supabase.rpc("contest_upload_slot", { p_receipt: String(receipt), p_phone: String(phone), p_kind: kind, p_name: String(name), p_size: Number(size) })
    if (error || data?.error) {
      console.error("[prepareContestUpload]", error?.message ?? data.error)
      return { error: data?.error === "limit" ? "파일을 너무 여러 번 올렸습니다. 문의처로 연락해 주세요." : SAVE_ERROR }
    }
    slots.push(data)
  }
  return { slots }
}

const SUBMIT_MESSAGE: Record<string, string> = {
  file_missing: "올리지 못한 파일이 있습니다. 파일을 빼고 다시 선택해 주세요.",
  no_report: "AI 활용 사례 보고서를 1개 올려 주세요.",
  no_result: "결과물은 파일이나 링크 가운데 하나를 꼭 내 주세요.",
  too_many: "결과물과 보조 자료는 각각 3개까지 낼 수 있습니다.",
}

/** 작품 제출. 문제가 있으면 안내 문구를, 제출했으면 null을 돌려줍니다. */
async function submitWork(receipt: string, phone: string, fd: FormData): Promise<string | null> {
  if (!(await canSubmit(receipt, phone))) return "지금은 작품 제출 기간이 아닙니다."
  const mine = await lookup(receipt, phone)
  if (!mine) return "일치하는 신청이 없습니다."
  const title = text(fd, "workTitle", 100)
  const topic = text(fd, "topic", 100)
  const summary = text(fd, "summary", 300)
  const resultUrl = text(fd, "resultUrl", 500)
  const videoUrl = text(fd, "videoUrl", 500)
  if (!title) return "작품 제목을 입력해 주세요."
  if (!contestTopicsFor(mine.track, mine.staffType).includes(topic)) return "응모 주제를 선택해 주세요."
  if (!summary) return "작품 소개를 입력해 주세요."
  if ([resultUrl, videoUrl].some((u) => u && !(/^https?:\/\//.test(u) && URL.canParse(u)))) return "링크는 https://로 시작하는 전체 주소를 입력해 주세요."
  if (fd.get("pledge") !== "on") return "제출 전 확인 사항에 동의해 주세요."

  const { data, error } = await createPublicClient().rpc("contest_submit", {
    p_receipt: receipt,
    p_phone: phone,
    p_title: title,
    p_topic: topic,
    p_summary: summary,
    p_result_url: resultUrl,
    p_video_url: videoUrl,
    p_files: fd.getAll("fileId").map(String).slice(0, 10),
  })
  if (error) throw new Error(error.message)
  return data === "ok" ? null : (SUBMIT_MESSAGE[data as string] ?? SAVE_ERROR)
}

/** 내 신청 화면의 모든 동작: 조회(lookup), 주제 올리기(topic), 멘토링 신청(mentoring), 작품 제출(submit), 만족도 조사(survey) */
export async function contestMyAction(prev: ContestMyState, fd: FormData): Promise<ContestMyState> {
  const intent = text(fd, "intent", 20)
  if (intent === "logout") return { status: "idle" }
  if (!isSupabaseConfigured) return { status: "error", message: "신청 저장소가 아직 연결되지 않았습니다." }

  const receipt = text(fd, "receipt", 20).toUpperCase()
  const phone = digits(text(fd, "phone", 30))
  if (!receipt || !phone) return { status: "error", message: "접수번호와 연락처를 모두 입력해 주세요.", receipt }

  const supabase = createPublicClient()
  let message: string | undefined
  let failed = false
  try {
    if (intent === "submit") {
      const problem = await submitWork(receipt, phone, fd)
      if (problem) return { ...prev, status: "error", message: problem, intent }
      message = knsu2026Form.submit.success
    }
    if (intent === "survey") {
      const problem = await submitSurvey(receipt, phone, fd)
      if (problem) return { ...prev, status: "error", message: problem, intent }
      if (isContestTrial()) message = knsu2026Form.trial.survey
    }
    if (intent === "topic" || intent === "mentoring") {
      if (applyPhase() !== "open") return { ...prev, status: "error", message: "신청 기간이 끝났습니다.", intent }
      const title = text(fd, "title", 100)
      const body = text(fd, "body", 2000)
      const question = text(fd, "question", 1000)
      if (intent === "topic" && (!title || !body)) return { ...prev, status: "error", message: "주제와 내용을 모두 입력해 주세요.", intent }
      if (intent === "mentoring" && !question) return { ...prev, status: "error", message: "멘토에게 묻고 싶은 것을 적어 주세요.", intent }

      const { data, error } =
        intent === "topic"
          ? await supabase.rpc("contest_add_topic", { p_receipt: receipt, p_phone: phone, p_title: title, p_body: body })
          : await supabase.rpc("contest_request_mentoring", { p_receipt: receipt, p_phone: phone, p_question: question })
      if (error) throw new Error(error.message)
      failed = data !== "ok"
      if (data === "ok") message = intent === "topic" ? "주제를 올렸습니다. 멘토 회신은 이 화면에서 확인해 주세요." : "멘토링을 신청했습니다."
      if (data === "limit") message = "주제는 5개까지 올릴 수 있습니다."
      if (data === "already") message = "이미 멘토링을 신청했습니다."
    }
    const mine = await lookup(receipt, phone)
    if (!mine) return { status: "error", message: "일치하는 신청이 없습니다. 접수번호와 연락처를 확인해 주세요.", receipt }
    return { status: failed ? "error" : "ok", message, mine, receipt, phone, intent }
  } catch (err) {
    console.error("[contestMyAction]", intent, (err as Error).message)
    return { ...prev, status: "error", message: "처리하는 중 문제가 생겼습니다. 잠시 후 다시 시도해 주세요.", intent }
  }
}
