"use server"

import { isSupabaseConfigured } from "@/lib/supabase/env"
import { createPublicClient } from "@/lib/supabase/public"
import { applyPhase, type ContestMine } from "@/lib/contest"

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
    p_name: d.name,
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
  return data as ContestMine | null
}

/** 내 신청 화면의 모든 동작: 조회(lookup), 주제 올리기(topic), 멘토링 신청(mentoring) */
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
    if (intent === "topic" || intent === "mentoring") {
      if (applyPhase() !== "open") return { ...prev, status: "error", message: "신청 기간이 끝났습니다." }
      const title = text(fd, "title", 100)
      const body = text(fd, "body", 2000)
      const question = text(fd, "question", 1000)
      if (intent === "topic" && (!title || !body)) return { ...prev, status: "error", message: "주제와 내용을 모두 입력해 주세요." }
      if (intent === "mentoring" && !question) return { ...prev, status: "error", message: "멘토에게 묻고 싶은 것을 적어 주세요." }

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
    return { status: failed ? "error" : "ok", message, mine, receipt, phone }
  } catch (err) {
    console.error("[contestMyAction]", intent, (err as Error).message)
    return { ...prev, status: "error", message: "처리하는 중 문제가 생겼습니다. 잠시 후 다시 시도해 주세요." }
  }
}
