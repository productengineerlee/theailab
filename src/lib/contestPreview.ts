import "server-only"
import { createHash } from "node:crypto"
import { cookies } from "next/headers"
import { applyPhase, submitPhase, surveyPhase } from "@/lib/contest"
import { isSupabaseConfigured } from "@/lib/supabase/env"
import { createSessionClient } from "@/lib/supabase/server"

/**
 * 공모전 미리보기: '시작 전'인 기능을 미리 엽니다. 마감된 기능은 열지 않습니다.
 * - 관리자: 로그인만 하면 관리자 화면의 '기능 미리보기'(/admin/contest/preview)에서 열립니다.
 * - 학교 담당자: 전용 링크(/challenge/knsu-2026/preview/코드)를 연 브라우저에서만 열립니다.
 *   코드 원문은 저장소에 두지 않고 SHA-256 값만 둡니다. 값을 지우면 링크는 바로 막힙니다.
 */
const CODE_HASHES = [
  "f93dd7e00d410176ad7973d7fb17570ee53cde7afb171c179c86eda2033ca910", // 학교 담당자 확인용
]

export const PREVIEW_COOKIE = "knsu-2026-preview"
/** 미리보기로 넣은 신청의 이름 앞에 붙여, 관리자가 찾아 지울 수 있게 합니다. */
export const PREVIEW_NAME_PREFIX = "시험_"

export const isPreviewCode = (code: string) => CODE_HASHES.includes(createHash("sha256").update(code).digest("hex"))

async function canPreview() {
  const store = await cookies()
  const code = store.get(PREVIEW_COOKIE)?.value
  if (code && isPreviewCode(code)) return true
  // 로그인 쿠키가 있을 때만 관리자인지 확인합니다. (일반 신청자의 요청은 느려지지 않습니다)
  if (!isSupabaseConfigured || !store.getAll().some((c) => /^sb-.+-auth-token/.test(c.name))) return false
  const { data } = await (await createSessionClient()).rpc("is_admin")
  return data === true
}

/** 지금 보는 사람에게 적용할 기간 상태 */
export async function contestPhases() {
  const preview = await canPreview()
  return { preview, apply: applyPhase(preview), submit: submitPhase(preview), survey: surveyPhase(preview) }
}
