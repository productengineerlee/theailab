"use server"

import { company } from "@/content/site"
import { isSupabaseConfigured } from "@/lib/supabase/env"
import { createPublicClient } from "@/lib/supabase/public"
import {
  CLIENT_TYPE_LABEL,
  INQUIRY_TYPE_LABEL,
  type ClientType,
  type InquiryType,
} from "@/lib/types"

export interface InquiryState {
  status: "idle" | "success" | "error"
  message?: string
  fieldErrors?: Partial<Record<string, string>>
  /** 오류 시 입력값을 유지하기 위해 돌려주는 값 */
  values?: Record<string, string>
}

const INQUIRY_TYPES: InquiryType[] = ["education", "ax", "both"] // 부트캠프는 bootcampInquiry.ts, AI 챌린지는 challengeInquiry.ts
const CLIENT_TYPES: ClientType[] = ["company", "university", "public", "other"]

const text = (fd: FormData, key: string, max = 200) => String(fd.get(key) ?? "").trim().slice(0, max)

function formValues(fd: FormData) {
  const out: Record<string, string> = {}
  for (const [k, v] of fd.entries()) if (typeof v === "string" && !k.startsWith("$")) out[k] = v
  return out
}

export async function submitInquiry(_prev: InquiryState, fd: FormData): Promise<InquiryState> {
  // 스팸 방지: 사람에게 보이지 않는 필드에 값이 있으면 봇으로 보고 조용히 성공 처리
  if (text(fd, "website")) return { status: "success" }

  const data = {
    inquiry_type: text(fd, "inquiryType") as InquiryType,
    client_type: text(fd, "clientType") as ClientType,
    organization: text(fd, "organization", 100),
    name: text(fd, "name", 50),
    phone: text(fd, "phone", 30),
    email: text(fd, "email", 120),
    department: text(fd, "department", 100) || null,
    headcount: text(fd, "headcount", 50) || null,
    preferred_timing: text(fd, "preferredTiming", 100) || null,
    message: text(fd, "message", 3000) || null,
    source_page: text(fd, "source", 100) || null,
  }

  const fieldErrors: InquiryState["fieldErrors"] = {}
  if (!INQUIRY_TYPES.includes(data.inquiry_type)) fieldErrors.inquiryType = "문의 유형을 선택해 주세요."
  if (!CLIENT_TYPES.includes(data.client_type)) fieldErrors.clientType = "고객 유형을 선택해 주세요."
  if (!data.organization) fieldErrors.organization = "회사·기관명을 입력해 주세요."
  if (!data.name) fieldErrors.name = "담당자명을 입력해 주세요."
  if (!/^[0-9+\-\s()]{8,}$/.test(data.phone)) fieldErrors.phone = "연락 가능한 전화번호를 입력해 주세요."
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) fieldErrors.email = "올바른 이메일 주소를 입력해 주세요."
  if (fd.get("consent") !== "on") fieldErrors.consent = "개인정보 수집·이용에 동의해 주세요."

  if (Object.keys(fieldErrors).length > 0) {
    return { status: "error", message: "입력 내용을 확인해 주세요.", fieldErrors, values: formValues(fd) }
  }

  if (!isSupabaseConfigured) {
    // 개발 환경: 저장소가 연결되기 전에는 서버 로그로만 확인합니다.
    console.info("[상담 요청 - 저장소 미연결]", data)
    return {
      status: "success",
      message: "(개발 모드) Supabase가 연결되지 않아 서버 로그에만 기록했습니다.",
    }
  }

  const { error } = await createPublicClient().from("inquiries").insert(data)
  if (error) {
    console.error("[submitInquiry]", error.message)
    return {
      status: "error",
      message: `접수 중 문제가 생겼습니다. 잠시 후 다시 시도하시거나 ${company.tel}로 연락해 주세요.`,
      values: formValues(fd),
    }
  }

  await notifyNewInquiry(data).catch((e) => console.error("[notifyNewInquiry]", e))
  return { status: "success" }
}

/** 새 상담 알림 메일. RESEND_API_KEY와 INQUIRY_NOTIFY_EMAIL이 있을 때만 보냅니다. */
async function notifyNewInquiry(d: {
  inquiry_type: InquiryType
  client_type: ClientType
  organization: string
  name: string
  phone: string
  email: string
  message: string | null
}) {
  const apiKey = process.env.RESEND_API_KEY
  const to = process.env.INQUIRY_NOTIFY_EMAIL
  if (!apiKey || !to) return

  const lines = [
    `문의 유형: ${INQUIRY_TYPE_LABEL[d.inquiry_type]}`,
    `고객 유형: ${CLIENT_TYPE_LABEL[d.client_type]}`,
    `회사·기관: ${d.organization}`,
    `담당자: ${d.name} / ${d.phone} / ${d.email}`,
    "",
    d.message ?? "(내용 없음)",
  ]

  await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.INQUIRY_FROM_EMAIL ?? "onboarding@resend.dev",
      to: to.split(",").map((s) => s.trim()),
      subject: `[상담 요청] ${d.organization} · ${INQUIRY_TYPE_LABEL[d.inquiry_type]}`,
      text: lines.join("\n"),
    }),
  })
}
