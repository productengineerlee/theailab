"use server"

import { bootcampPartner, company } from "@/content/site"
import { isSupabaseConfigured } from "@/lib/supabase/env"
import { createPublicClient } from "@/lib/supabase/public"
import type { PartnerIntern, PartnerProblem, PartnerWay } from "@/lib/types"

export interface PartnerState {
  status: "idle" | "success" | "error"
  message?: string
  fieldErrors?: Partial<Record<string, string>>
}

const WAYS: PartnerWay[] = ["intern", "problem", "mentor", "hiring"]
const ORG_TYPES = bootcampPartner.orgTypes.map((o) => o.value)

const text = (fd: FormData, key: string, max = 200) => String(fd.get(key) ?? "").trim().slice(0, max)
/** 체크박스 여러 개: 허용된 값만 남깁니다. */
const picks = (fd: FormData, key: string, allowed: readonly string[]) =>
  [...new Set(fd.getAll(key).map(String))].filter((v) => allowed.includes(v))
/** 라디오 하나: 허용된 값이 아니면 빈 문자열 */
const pick = (fd: FormData, key: string, allowed: readonly string[]) => {
  const v = text(fd, key)
  return allowed.includes(v) ? v : ""
}

export async function submitPartner(_prev: PartnerState, fd: FormData): Promise<PartnerState> {
  // 스팸 방지: 사람에게 보이지 않는 필드에 값이 있으면 봇으로 보고 조용히 성공 처리
  if (text(fd, "website")) return { status: "success" }

  const { intern: io, problem: po } = bootcampPartner
  const participation = picks(fd, "participation", WAYS) as PartnerWay[]

  const intern: PartnerIntern | null = participation.includes("intern")
    ? {
        roles: picks(fd, "internRoles", io.roles.map((r) => r.value)),
        roleOther: text(fd, "internRoleOther", 100),
        headcount: text(fd, "internHeadcount", 50),
        timings: picks(fd, "internTimings", io.timings),
        duration: text(fd, "internDuration", 50),
        workMode: pick(fd, "internWorkMode", io.workModes),
        paid: pick(fd, "internPaid", io.paid),
        hiring: pick(fd, "internHiring", io.hiring),
        skills: text(fd, "internSkills", 1000),
      }
    : null

  const problemCount = Math.min(Number(text(fd, "problemCount")) || 0, po.max)
  const problems: PartnerProblem[] = participation.includes("problem")
    ? Array.from({ length: problemCount }, (_, i) => ({
        title: text(fd, `p${i}Title`, 100),
        background: text(fd, `p${i}Background`, 2000),
        outputs: picks(fd, `p${i}Outputs`, po.outputs),
        data: pick(fd, `p${i}Data`, po.data),
        dataNote: text(fd, `p${i}DataNote`, 500),
        support: picks(fd, `p${i}Support`, po.support),
        confidential: pick(fd, `p${i}Confidential`, po.confidential),
        link: text(fd, `p${i}Link`, 300),
      })).filter((p) => p.title || p.background)
    : []

  const data = {
    org_name: text(fd, "orgName", 100),
    org_type: text(fd, "orgType"),
    industry: text(fd, "industry", 100) || null,
    employees: pick(fd, "employees", bootcampPartner.employees) || null,
    region: pick(fd, "region", bootcampPartner.regions),
    org_url: text(fd, "orgUrl", 300) || null,
    interest_fields: picks(fd, "interestFields", bootcampPartner.interestFields),
    contact_name: text(fd, "contactName", 50),
    contact_dept: text(fd, "contactDept", 100) || null,
    contact_phone: text(fd, "contactPhone", 30),
    contact_email: text(fd, "contactEmail", 120),
    participation,
    intern,
    problems,
    message: text(fd, "message", 3000) || null,
    disclose_name: fd.get("discloseName") === "on",
  }

  const fieldErrors: PartnerState["fieldErrors"] = {}
  if (!data.org_name) fieldErrors.orgName = "기업·기관명을 입력해 주세요."
  if (!ORG_TYPES.includes(data.org_type)) fieldErrors.orgType = "기관 유형을 선택해 주세요."
  if (!data.region) fieldErrors.region = "소재지를 선택해 주세요."
  if (!data.contact_name) fieldErrors.contactName = "담당자명을 입력해 주세요."
  if (!/^[0-9+\-\s()]{8,}$/.test(data.contact_phone)) fieldErrors.contactPhone = "연락 가능한 전화번호를 입력해 주세요."
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.contact_email)) fieldErrors.contactEmail = "올바른 이메일 주소를 입력해 주세요."
  if (participation.length === 0) fieldErrors.participation = "참여 방식을 하나 이상 선택해 주세요."
  if (intern && intern.roles.length === 0) fieldErrors.internRoles = "받을 수 있는 직무를 하나 이상 선택해 주세요."
  if (participation.includes("problem")) {
    if (problems.length === 0) fieldErrors.problems = "제시할 문제를 하나 이상 적어 주세요."
    else if (problems.some((p) => !p.title || !p.background))
      fieldErrors.problems = "각 문제의 제목과 현재 상황을 모두 적어 주세요."
  }
  if (fd.get("consent") !== "on") fieldErrors.consent = "개인정보 수집·이용에 동의해 주세요."

  if (Object.keys(fieldErrors).length > 0) {
    return { status: "error", message: "입력 내용을 확인해 주세요.", fieldErrors }
  }

  if (!isSupabaseConfigured) {
    console.info("[부트캠프 참여 신청 - 저장소 미연결]", data)
    return { status: "success", message: "(개발 모드) Supabase가 연결되지 않아 서버 로그에만 기록했습니다." }
  }

  const { error } = await createPublicClient().from("partner_applications").insert(data)
  if (error) {
    console.error("[submitPartner]", error.message)
    return {
      status: "error",
      message: `접수 중 문제가 생겼습니다. 잠시 후 다시 시도하시거나 ${company.tel}로 연락해 주세요.`,
    }
  }

  await notifyNewPartner(data.org_name, data.participation, data.region).catch((e) =>
    console.error("[notifyNewPartner]", e),
  )
  return { status: "success" }
}

/** 새 신청 알림 메일. 상담 알림과 같은 설정(RESEND_API_KEY, INQUIRY_NOTIFY_EMAIL)이 있을 때만 보냅니다. */
async function notifyNewPartner(org: string, ways: PartnerWay[], region: string) {
  const apiKey = process.env.RESEND_API_KEY
  const to = process.env.INQUIRY_NOTIFY_EMAIL
  if (!apiKey || !to) return
  const label = (w: PartnerWay) => bootcampPartner.ways.find((x) => x.value === w)?.title ?? w
  await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.INQUIRY_FROM_EMAIL ?? "onboarding@resend.dev",
      to: to.split(",").map((s) => s.trim()),
      subject: `[부트캠프 참여 신청] ${org} · ${ways.map(label).join(", ")}`,
      text: `기업·기관: ${org}\n소재지: ${region}\n참여 방식: ${ways.map(label).join(", ")}\n\n관리자 화면에서 자세히 확인하세요.`,
    }),
  })
}
