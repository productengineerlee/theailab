"use server"

import { company } from "@/content/site"
import { isSupabaseConfigured } from "@/lib/supabase/env"
import { createPublicClient } from "@/lib/supabase/public"
import {
  BOOTCAMP_BUSINESS_LABEL,
  BOOTCAMP_TYPE_LABEL,
  type BootcampBusinessPick,
  type BootcampTypePick,
} from "@/lib/types"

export interface BootcampInquiryState {
  status: "idle" | "success" | "error"
  message?: string
  fieldErrors?: Partial<Record<string, string>>
  /** 오류 시 입력값을 유지하기 위해 돌려주는 값 */
  values?: Record<string, string | string[]>
}

/** 부트캠프 상담 알림 받는 주소. 환경변수 BOOTCAMP_NOTIFY_EMAIL이 있으면 그 값을 씁니다(쉼표로 여러 명). */
const DEFAULT_BOOTCAMP_NOTIFY = "sanders@codingx.ai"

const BUSINESSES = Object.keys(BOOTCAMP_BUSINESS_LABEL) as BootcampBusinessPick[]
const TYPES = Object.keys(BOOTCAMP_TYPE_LABEL) as BootcampTypePick[]

const text = (fd: FormData, key: string, max = 200) => String(fd.get(key) ?? "").trim().slice(0, max)

function formValues(fd: FormData) {
  const out: Record<string, string | string[]> = {}
  for (const k of new Set(fd.keys())) {
    if (k.startsWith("$")) continue
    const all = fd.getAll(k).filter((v): v is string => typeof v === "string")
    out[k] = k === "types" || k === "business" ? all : (all[0] ?? "")
  }
  return out
}

export async function submitBootcampInquiry(_prev: BootcampInquiryState, fd: FormData): Promise<BootcampInquiryState> {
  // 스팸 방지: 사람에게 보이지 않는 필드에 값이 있으면 봇으로 보고 조용히 성공 처리
  if (text(fd, "website")) return { status: "success" }

  // 관심 사업은 여러 개 선택. '아직 정하지 않음'은 다른 사업과 함께 고르면 뺍니다.
  let businesses = [...new Set(fd.getAll("business").map(String))].filter((b): b is BootcampBusinessPick =>
    (BUSINESSES as string[]).includes(b),
  )
  if (businesses.length > 1) businesses = businesses.filter((b) => b !== "undecided")
  const types = fd
    .getAll("types")
    .map(String)
    .filter((t): t is BootcampTypePick => (TYPES as string[]).includes(t))

  const data = {
    inquiry_type: "bootcamp" as const,
    client_type: "university" as const,
    organization: text(fd, "organization", 100),
    department: text(fd, "department", 100) || null,
    name: text(fd, "name", 50),
    phone: text(fd, "phone", 30),
    email: text(fd, "email", 120),
    headcount: text(fd, "headcount", 50) || null,
    preferred_timing: text(fd, "preferredTiming", 100) || null,
    message: text(fd, "message", 3000) || null,
    source_page: text(fd, "source", 100) || null,
    bootcamp_businesses: businesses,
    bootcamp_types: [...new Set(types)],
  }

  const fieldErrors: BootcampInquiryState["fieldErrors"] = {}
  if (businesses.length === 0) fieldErrors.business = "관심 사업을 하나 이상 선택해 주세요."
  if (!data.organization) fieldErrors.organization = "대학·기관명을 입력해 주세요."
  if (!data.name) fieldErrors.name = "담당자명을 입력해 주세요."
  if (!/^[0-9+\-\s()]{8,}$/.test(data.phone)) fieldErrors.phone = "연락 가능한 전화번호를 입력해 주세요."
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) fieldErrors.email = "올바른 이메일 주소를 입력해 주세요."
  if (fd.get("consent") !== "on") fieldErrors.consent = "개인정보 수집·이용에 동의해 주세요."

  if (Object.keys(fieldErrors).length > 0) {
    return { status: "error", message: "입력 내용을 확인해 주세요.", fieldErrors, values: formValues(fd) }
  }

  if (!isSupabaseConfigured) {
    console.info("[부트캠프 상담 - 저장소 미연결]", data)
    return { status: "success", message: "(개발 모드) Supabase가 연결되지 않아 서버 로그에만 기록했습니다." }
  }

  const { error } = await createPublicClient().from("inquiries").insert(data)
  if (error) {
    console.error("[submitBootcampInquiry]", error.message)
    return {
      status: "error",
      message: `접수 중 문제가 생겼습니다. 잠시 후 다시 시도하시거나 ${company.tel}로 연락해 주세요.`,
      values: formValues(fd),
    }
  }

  await notifyBootcampInquiry(data).catch((e) => console.error("[notifyBootcampInquiry]", e))
  return { status: "success" }
}

/** 새 부트캠프 상담 알림 메일. RESEND_API_KEY가 있을 때만 보냅니다. */
async function notifyBootcampInquiry(d: {
  organization: string
  department: string | null
  name: string
  phone: string
  email: string
  headcount: string | null
  preferred_timing: string | null
  message: string | null
  bootcamp_businesses: BootcampBusinessPick[]
  bootcamp_types: BootcampTypePick[]
}) {
  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    console.warn("[notifyBootcampInquiry] RESEND_API_KEY가 없어 메일을 보내지 않았습니다.")
    return
  }
  const bizLabel = d.bootcamp_businesses.map((b) => BOOTCAMP_BUSINESS_LABEL[b]).join(", ")
  const to = (process.env.BOOTCAMP_NOTIFY_EMAIL || DEFAULT_BOOTCAMP_NOTIFY).split(",").map((s) => s.trim())

  const lines = [
    `관심 사업: ${bizLabel}`,
    `관심 유형: ${d.bootcamp_types.map((t) => BOOTCAMP_TYPE_LABEL[t]).join(", ") || "-"}`,
    `대학·기관: ${d.organization}${d.department ? ` (${d.department})` : ""}`,
    `담당자: ${d.name} / ${d.phone} / ${d.email}`,
    `예상 인원: ${d.headcount ?? "-"}`,
    `희망 시기: ${d.preferred_timing ?? "-"}`,
    "",
    d.message ?? "(내용 없음)",
    "",
    "관리자 화면: 상담 관리 > 부트캠프",
  ]

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.INQUIRY_FROM_EMAIL ?? "onboarding@resend.dev",
      to,
      reply_to: d.email,
      subject: `[부트캠프 상담] ${d.organization} · ${bizLabel}`,
      text: lines.join("\n"),
    }),
  })
  if (!res.ok) console.error("[notifyBootcampInquiry] Resend", res.status, await res.text())
}
