"use server"

import { company } from "@/content/site"
import { isSupabaseConfigured } from "@/lib/supabase/env"
import { createPublicClient } from "@/lib/supabase/public"
import { CHALLENGE_FORMATS, challengeFormatLabel, CLIENT_TYPE_LABEL, type ClientType } from "@/lib/types"

export interface ChallengeInquiryState {
  status: "idle" | "success" | "error"
  message?: string
  fieldErrors?: Partial<Record<string, string>>
  /** 오류 시 입력값을 유지하기 위해 돌려주는 값 */
  values?: Record<string, string | string[]>
}

/** AI 챌린지 상담 알림 받는 주소. CHALLENGE_NOTIFY_EMAIL → BOOTCAMP_NOTIFY_EMAIL → 기본값 순서로 씁니다(쉼표로 여러 명). */
const DEFAULT_CHALLENGE_NOTIFY = "sanders@codingx.ai"

const CLIENT_TYPES = Object.keys(CLIENT_TYPE_LABEL) as ClientType[]

const text = (fd: FormData, key: string, max = 200) => String(fd.get(key) ?? "").trim().slice(0, max)

function formValues(fd: FormData) {
  const out: Record<string, string | string[]> = {}
  for (const k of new Set(fd.keys())) {
    if (k.startsWith("$")) continue
    const all = fd.getAll(k).filter((v): v is string => typeof v === "string")
    out[k] = k === "formats" ? all : (all[0] ?? "")
  }
  return out
}

/** 없는 값은 버리고, 형태를 하나라도 골랐으면 '아직 정하지 않음'은 뺍니다. 화면 순서대로 저장합니다. */
function normalizeFormats(raw: string[]): string[] {
  let picked = CHALLENGE_FORMATS.filter((f) => raw.includes(f)) as string[]
  if (picked.length > 1) picked = picked.filter((f) => f !== "undecided")
  return picked
}

export async function submitChallengeInquiry(_prev: ChallengeInquiryState, fd: FormData): Promise<ChallengeInquiryState> {
  // 스팸 방지: 사람에게 보이지 않는 필드에 값이 있으면 봇으로 보고 조용히 성공 처리
  if (text(fd, "website")) return { status: "success" }

  const formats = normalizeFormats(fd.getAll("formats").map(String))
  const clientType = text(fd, "clientType") as ClientType

  const data = {
    inquiry_type: "challenge" as const,
    client_type: clientType,
    organization: text(fd, "organization", 100),
    department: text(fd, "department", 100) || null,
    name: text(fd, "name", 50),
    phone: text(fd, "phone", 30),
    email: text(fd, "email", 120),
    headcount: text(fd, "headcount", 50) || null,
    preferred_timing: text(fd, "preferredTiming", 100) || null,
    message: text(fd, "message", 3000) || null,
    source_page: text(fd, "source", 100) || null,
    challenge_formats: formats,
  }

  const fieldErrors: ChallengeInquiryState["fieldErrors"] = {}
  if (formats.length === 0) fieldErrors.formats = "관심 있는 대회 형태를 하나 이상 선택해 주세요."
  if (!CLIENT_TYPES.includes(clientType)) fieldErrors.clientType = "기관 유형을 선택해 주세요."
  if (!data.organization) fieldErrors.organization = "기관명을 입력해 주세요."
  if (!data.name) fieldErrors.name = "담당자명을 입력해 주세요."
  if (!/^[0-9+\-\s()]{8,}$/.test(data.phone)) fieldErrors.phone = "연락 가능한 전화번호를 입력해 주세요."
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) fieldErrors.email = "올바른 이메일 주소를 입력해 주세요."
  if (fd.get("consent") !== "on") fieldErrors.consent = "개인정보 수집·이용에 동의해 주세요."

  if (Object.keys(fieldErrors).length > 0) {
    return { status: "error", message: "입력 내용을 확인해 주세요.", fieldErrors, values: formValues(fd) }
  }

  if (!isSupabaseConfigured) {
    console.info("[AI 챌린지 상담 - 저장소 미연결]", data)
    return { status: "success", message: "(개발 모드) Supabase가 연결되지 않아 서버 로그에만 기록했습니다." }
  }

  const { error } = await createPublicClient().from("inquiries").insert(data)
  if (error) {
    console.error("[submitChallengeInquiry]", error.message)
    return {
      status: "error",
      message: `접수 중 문제가 생겼습니다. 잠시 후 다시 시도하시거나 ${company.tel}로 연락해 주세요.`,
      values: formValues(fd),
    }
  }

  await notifyChallengeInquiry(data).catch((e) => console.error("[notifyChallengeInquiry]", e))
  return { status: "success" }
}

/** 새 AI 챌린지 상담 알림 메일. RESEND_API_KEY가 있을 때만 보냅니다. */
async function notifyChallengeInquiry(d: {
  client_type: ClientType
  organization: string
  department: string | null
  name: string
  phone: string
  email: string
  headcount: string | null
  preferred_timing: string | null
  message: string | null
  challenge_formats: string[]
}) {
  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    console.warn("[notifyChallengeInquiry] RESEND_API_KEY가 없어 메일을 보내지 않았습니다.")
    return
  }
  const formatLabels = d.challenge_formats.map(challengeFormatLabel)
  const to = (process.env.CHALLENGE_NOTIFY_EMAIL || process.env.BOOTCAMP_NOTIFY_EMAIL || DEFAULT_CHALLENGE_NOTIFY)
    .split(",")
    .map((s) => s.trim())

  const lines = [
    `관심 대회 형태: ${formatLabels.join(", ")}`,
    `기관: ${d.organization} (${CLIENT_TYPE_LABEL[d.client_type]})${d.department ? ` / ${d.department}` : ""}`,
    `담당자: ${d.name} / ${d.phone} / ${d.email}`,
    `예상 참가 규모: ${d.headcount ?? "-"}`,
    `희망 시기: ${d.preferred_timing ?? "-"}`,
    "",
    d.message ?? "(내용 없음)",
    "",
    "관리자 화면: 상담 관리 > AI 챌린지",
  ]

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.INQUIRY_FROM_EMAIL ?? "onboarding@resend.dev",
      to,
      reply_to: d.email,
      subject: `[AI 챌린지 상담] ${d.organization} · ${formatLabels.join(", ")}`,
      text: lines.join("\n"),
    }),
  })
  if (!res.ok) console.error("[notifyChallengeInquiry] Resend", res.status, await res.text())
}
