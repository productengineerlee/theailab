"use server"

import { eduPotenForm } from "@/content/site"
import { checkContestFile } from "@/lib/contest"
import { isHttpUrl, isPotenTrial, potenApplyPhase, potenFileFields, potenSubmitPhase, potenSurveyPhase, potenTrack, type PotenFileKind, type PotenMine } from "@/lib/poten"
import { readPotenSurvey } from "@/lib/potenSurvey"
import { isSupabaseConfigured } from "@/lib/supabase/env"
import { createPublicClient } from "@/lib/supabase/public"

export interface PotenApplyState {
  status: "idle" | "success" | "error"
  message?: string
  receiptNo?: string
  fieldErrors?: Partial<Record<string, string>>
}

export interface PotenMyState {
  status: "idle" | "ok" | "error"
  message?: string
  mine?: PotenMine
  receipt?: string
  phone?: string
  /** 안내 문구를 어느 메뉴에 보일지 정합니다. */
  intent?: string
}

const text = (fd: FormData, key: string, max: number) => String(fd.get(key) ?? "").trim().slice(0, max)
const digits = (s: string) => s.replace(/\D/g, "")
const SAVE_ERROR = "저장하는 중 문제가 생겼습니다. 잠시 후 다시 시도해 주세요."
const NO_DB = "신청 저장소가 아직 연결되지 않았습니다."

/** 참가 신청. 참가자 칸은 name·studentNo·department를 사람 수만큼 차례로 받고, 첫 사람이 대표자입니다. */
export async function submitPotenEntry(_prev: PotenApplyState, fd: FormData): Promise<PotenApplyState> {
  // 스팸 방지: 사람에게 보이지 않는 칸이 채워져 있으면 저장하지 않습니다.
  if (text(fd, "website", 100)) return { status: "error", message: SAVE_ERROR }
  if (potenApplyPhase() !== "open") return { status: "error", message: "지금은 참가 신청 기간이 아닙니다." }

  const track = potenTrack(text(fd, "track", 20))
  if (!track) return { status: "error", message: "참가 트랙을 선택해 주세요." }
  const column = (key: string, max: number) => fd.getAll(key).map((v) => String(v).trim().slice(0, max))
  const [names, numbers, departments] = [column("name", 50), column("studentNo", 30), column("department", 100)]
  const members = names.map((name, i) => ({ name, studentNo: (numbers[i] ?? "").replace(/[^0-9A-Za-z]/g, "").toUpperCase(), department: departments[i] ?? "" }))
  const team = members.length > 1
  const teamName = text(fd, "teamName", 50)
  const phone = digits(text(fd, "phone", 30))

  const [min, max] = track.size
  if (members.length < min || members.length > max) return { status: "error", message: `${track.name} 트랙은 ${track.join}입니다. 참가 인원을 확인해 주세요.` }

  const e: Record<string, string> = {}
  if (team && !teamName) e.teamName = "팀 이름을 입력해 주세요."
  members.forEach((m, i) => {
    if (!m.name) e[`name${i}`] = "이름을 입력해 주세요."
    if (!/^[0-9A-Z]{4,20}$/.test(m.studentNo)) e[`studentNo${i}`] = "학번을 확인해 주세요."
    else if (members.findIndex((x) => x.studentNo === m.studentNo) !== i) e[`studentNo${i}`] = "같은 학번을 두 번 적었습니다."
    if (!m.department) e[`department${i}`] = "학과를 입력해 주세요."
  })
  if (!/^\d{9,11}$/.test(phone)) e.phone = "연락 가능한 전화번호를 입력해 주세요."
  if (fd.get("privacy") !== "on") e.privacy = "개인정보 수집·이용에 동의해 주세요."
  if (fd.get("entrust") !== "on") e.entrust = "개인정보 처리 위탁에 동의해 주세요."
  if (team && fd.get("members") !== "on") e.members = "팀원 모두의 동의를 받은 뒤 확인해 주세요."
  if (Object.keys(e).length > 0) return { status: "error", message: "입력 내용을 확인해 주세요.", fieldErrors: e }

  if (!isSupabaseConfigured) return { status: "error", message: NO_DB }
  const { data, error } = await createPublicClient().rpc("poten_apply", {
    p_track: track.key,
    p_team_name: teamName,
    p_phone: phone,
    p_members: members,
    p_photo_consent: fd.get("photo") === "on",
    p_trial: isPotenTrial(),
  })
  if (error) {
    if (error.code === "23505") {
      return { status: "error", message: `${team ? "팀원 가운데 " : ""}이미 이 트랙에 신청한 학번이 있습니다. 한 사람은 트랙마다 한 번만 참가할 수 있습니다.` }
    }
    console.error("[submitPotenEntry]", error.code, error.message)
    return { status: "error", message: SAVE_ERROR }
  }
  return { status: "success", receiptNo: String(data) }
}

async function lookup(receipt: string, phone: string): Promise<PotenMine | null> {
  const supabase = createPublicClient()
  const auth = { p_receipt: receipt, p_phone: phone }
  const [entry, submission, fix, result, surveyed] = await Promise.all([
    supabase.rpc("poten_lookup", auth),
    supabase.rpc("poten_my_submission", auth),
    supabase.rpc("poten_fix_note", auth),
    supabase.rpc("poten_my_result", auth),
    supabase.rpc("poten_survey_done", auth),
  ])
  if (entry.error) throw new Error(entry.error.message)
  // 제출한 작품이 없는 것처럼 보이면 다시 내다가 내용을 잃을 수 있으므로, 제출 내역을 못 읽어도 오류로 봅니다.
  if (submission.error) throw new Error(submission.error.message)
  if (fix.error) throw new Error(fix.error.message)
  if (result.error) throw new Error(result.error.message)
  if (surveyed.error) throw new Error(surveyed.error.message)
  return entry.data ? { ...(entry.data as Omit<PotenMine, "submission" | "fixNote" | "result" | "surveyed">), submission: submission.data, fixNote: fix.data, result: result.data, surveyed: surveyed.data } : null
}

/** 제출할 수 없으면 이유를 돌려줍니다. 마감 뒤라도 보완 요청을 받았으면 낼 수 있습니다. 시험 신청으로는 실제 제출 기간에 낼 수 없습니다. */
function submitBlocked(mine: PotenMine | null): string | null {
  if (!mine) return "일치하는 신청이 없습니다."
  if (potenSubmitPhase() !== "open" && mine.fixNote === null) return "지금은 작품 제출 기간이 아닙니다."
  if (mine.isTrial && !isPotenTrial() && process.env.NODE_ENV !== "development") return "시험 신청으로는 작품을 제출할 수 없습니다."
  return null
}

interface UploadRequest {
  kind: PotenFileKind
  name: string
  size: number
}

/** 파일을 올릴 자리를 받습니다. 파일은 브라우저가 비공개 저장소에 바로 올립니다. (Vercel 요청 크기 제한) */
export async function preparePotenUpload(receipt: string, phone: string, files: UploadRequest[]): Promise<{ error: string } | { slots: { id: string; path: string }[] }> {
  if (!isSupabaseConfigured) return { error: NO_DB }
  if (!Array.isArray(files) || files.length > 4) return { error: "파일 개수를 확인해 주세요." }
  try {
    const mine = await lookup(String(receipt), String(phone))
    const blocked = submitBlocked(mine)
    if (blocked) return { error: blocked }
    const supabase = createPublicClient()
    const slots: { id: string; path: string }[] = []
    for (const { kind, name, size } of files) {
      if (!potenFileFields(mine!.track).some((f) => f.kind === kind)) return { error: "파일 종류를 확인해 주세요." }
      const problem = checkContestFile(kind, { name: String(name), size: Number(size) })
      if (problem) return { error: problem }
      const { data, error } = await supabase.rpc("poten_upload_slot", { p_receipt: String(receipt), p_phone: String(phone), p_kind: kind, p_name: String(name), p_size: Number(size) })
      if (error) throw new Error(error.message)
      if (data.error) return { error: data.error === "limit" ? "파일을 너무 여러 번 올렸습니다. 문의처로 연락해 주세요." : SAVE_ERROR }
      slots.push(data)
    }
    return { slots }
  } catch (err) {
    console.error("[preparePotenUpload]", (err as Error).message)
    return { error: SAVE_ERROR }
  }
}

const SUBMIT_MESSAGE: Record<string, string> = {
  file_missing: "올리지 못한 파일이 있습니다. 파일을 빼고 다시 선택해 주세요.",
  no_report: "보고서(제안서)를 1개 올려 주세요.",
  no_result: eduPotenForm.submit.errors.fileOrLink,
  too_many: "파일은 3개까지 낼 수 있습니다.",
}

/** 작품 제출. 문제가 있으면 안내 문구를, 제출했으면 null을 돌려줍니다. */
async function submitWork(receipt: string, phone: string, fd: FormData): Promise<string | null> {
  const blocked = submitBlocked(await lookup(receipt, phone))
  if (blocked) return blocked
  const { errors } = eduPotenForm.submit
  const title = text(fd, "workTitle", 100)
  const summary = text(fd, "summary", 300)
  const url = text(fd, "resultUrl", 500)
  if (!title) return errors.title
  if (!summary) return errors.summary
  if (url && !isHttpUrl(url)) return errors.url
  if (fd.get("pledge") !== "on") return errors.pledge
  const { data, error } = await createPublicClient().rpc("poten_submit", {
    p_receipt: receipt,
    p_phone: phone,
    p_title: title,
    p_summary: summary,
    p_result_url: url,
    p_files: fd.getAll("fileId").map(String).slice(0, 10),
  })
  if (error) throw new Error(error.message)
  return data === "ok" ? null : (SUBMIT_MESSAGE[data as string] ?? SAVE_ERROR)
}

/** 공모전 만족도 조사. 문제가 있으면 안내 문구를, 제출했으면 null을 돌려줍니다. */
async function submitSurvey(receipt: string, phone: string, fd: FormData): Promise<string | null> {
  const { errors } = eduPotenForm.survey
  if (potenSurveyPhase() !== "open") return errors.phase
  const position = text(fd, "position", 1)
  if (!/^[0-5]$/.test(position)) return errors.who
  const answers = readPotenSurvey("contest", fd)
  if (!answers) return errors.missing
  const { data, error } = await createPublicClient().rpc("poten_survey_submit", { p_receipt: receipt, p_phone: phone, p_position: Number(position), p_answers: answers })
  if (error) throw new Error(error.message)
  return data === "ok" ? null : data === "already" ? errors.already : errors.save
}

const RESULT_MESSAGE: Record<string, string> = {
  limit: "주제는 5개까지 올릴 수 있습니다.",
  already: "이미 멘토링을 신청했습니다.",
}

/** 내 신청 화면의 동작: 조회(lookup), 주제 올리기(topic), 멘토링 신청(mentoring), 작품 제출(submit), 만족도 조사(survey) */
export async function potenMyAction(prev: PotenMyState, fd: FormData): Promise<PotenMyState> {
  const intent = text(fd, "intent", 20)
  if (intent === "logout") return { status: "idle" }
  if (!isSupabaseConfigured) return { status: "error", message: NO_DB }

  const receipt = text(fd, "receipt", 20).toUpperCase()
  const phone = digits(text(fd, "phone", 30))
  if (!receipt || !phone) return { status: "error", message: "접수번호와 연락처를 모두 입력해 주세요." }

  const fail = (message: string): PotenMyState => ({ ...prev, status: "error", message, intent })
  const auth = { p_receipt: receipt, p_phone: phone }
  const supabase = createPublicClient()
  let message: string | undefined
  let failed = false
  try {
    if (intent === "submit") {
      const problem = await submitWork(receipt, phone, fd)
      if (problem) return fail(problem)
      message = eduPotenForm.submit.success
    }
    if (intent === "survey") {
      const problem = await submitSurvey(receipt, phone, fd)
      if (problem) return fail(problem)
      message = eduPotenForm.survey.done
    }
    if (intent === "topic" || intent === "mentoring") {
      if (potenApplyPhase() !== "open") return fail("지금은 신청 기간이 아닙니다.")
      const title = text(fd, "title", 100)
      const body = text(fd, "body", 2000)
      const question = text(fd, "question", 1000)
      if (intent === "topic" && (!title || !body)) return fail("주제와 내용을 모두 입력해 주세요.")
      if (intent === "mentoring" && !question) return fail("멘토에게 묻고 싶은 것을 적어 주세요.")
      const { data, error } =
        intent === "topic"
          ? await supabase.rpc("poten_add_topic", { ...auth, p_title: title, p_body: body })
          : await supabase.rpc("poten_request_mentoring", { ...auth, p_question: question })
      if (error) throw new Error(error.message)
      failed = data !== "ok"
      message = failed ? RESULT_MESSAGE[data as string] : intent === "topic" ? "주제를 올렸습니다. 회신은 이 화면에서 확인해 주세요." : "멘토링을 신청했습니다."
    }
    const mine = await lookup(receipt, phone)
    if (!mine) return { status: "error", message: "일치하는 신청이 없습니다. 접수번호와 연락처를 확인해 주세요." }
    return { status: failed ? "error" : "ok", message, mine, receipt, phone, intent }
  } catch (err) {
    console.error("[potenMyAction]", intent, (err as Error).message)
    return fail("처리하는 중 문제가 생겼습니다. 잠시 후 다시 시도해 주세요.")
  }
}
