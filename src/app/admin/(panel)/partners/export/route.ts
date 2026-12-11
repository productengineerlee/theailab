import { requireAdmin } from "@/lib/admin"
import { toPartnerApplication } from "@/lib/mappers"
import { internRoleLabel, orgTypeLabel, wayLabel } from "@/lib/partner"
import { PARTNER_STATUS_LABEL } from "@/lib/types"

/** 엑셀에서 바로 열리도록 BOM을 붙인 CSV. 문제는 한 줄에 하나씩 펼칩니다. */
export async function GET() {
  const { supabase } = await requireAdmin()
  const { data, error } = await supabase
    .from("partner_applications")
    .select("*")
    .order("created_at", { ascending: false })
  if (error) return new Response(error.message, { status: 500 })

  const cell = (v: unknown) => {
    const s = String(v ?? "")
    // 엑셀 수식으로 해석되지 않도록 =, +, -, @ 로 시작하면 앞에 '를 붙입니다.
    const safe = /^[=+\-@]/.test(s) ? `'${s}` : s
    return `"${safe.replace(/"/g, '""')}"`
  }
  const head = [
    "접수일", "상태", "기업·기관", "기관 유형", "업종", "직원 수", "소재지", "관심 분야", "참여 방식",
    "담당자", "부서", "연락처", "이메일", "이름 공개",
    "인턴 직무", "인턴 인원", "인턴 시기", "인턴 기간", "근무 형태", "급여", "채용 연계", "원하는 역량",
    "문제 번호", "문제 제목", "현재 상황", "원하는 결과물", "데이터 제공", "데이터 형태", "기업 지원", "결과 공개", "참고 자료",
    "남기신 말씀", "내부 메모",
  ]
  const lines = [head.map(cell).join(",")]
  for (const row of data ?? []) {
    const p = toPartnerApplication(row)
    const base = [
      new Date(p.createdAt).toLocaleDateString("ko-KR"), PARTNER_STATUS_LABEL[p.status], p.orgName, orgTypeLabel(p.orgType),
      p.industry, p.employees, p.region, p.interestFields.join(", "), p.participation.map(wayLabel).join(", "),
      p.contactName, p.contactDept, p.contactPhone, p.contactEmail, p.discloseName ? "동의" : "",
      [...(p.intern?.roles.map(internRoleLabel) ?? []), p.intern?.roleOther].filter(Boolean).join(", "),
      p.intern?.headcount, p.intern?.timings.join(", "), p.intern?.duration, p.intern?.workMode, p.intern?.paid,
      p.intern?.hiring, p.intern?.skills,
    ]
    const tail = [p.message, p.adminMemo]
    const problems = p.problems.length > 0 ? p.problems : [null]
    problems.forEach((q, i) => {
      const prob = q
        ? [i + 1, q.title, q.background, q.outputs.join(", "), q.data, q.dataNote, q.support.join(", "), q.confidential, q.link]
        : Array(9).fill("")
      lines.push([...base, ...prob, ...tail].map(cell).join(","))
    })
  }

  const date = new Date().toISOString().slice(0, 10)
  return new Response("﻿" + lines.join("\r\n"), {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename*=UTF-8''${encodeURIComponent(`부트캠프_참여기업_${date}.csv`)}`,
      "Cache-Control": "no-store",
    },
  })
}
