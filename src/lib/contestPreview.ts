import "server-only"
import { createHash } from "node:crypto"
import { cookies } from "next/headers"
import { applyPhase, submitPhase, surveyPhase } from "@/lib/contest"

/**
 * 공모전 미리보기: 전용 링크(/challenge/knsu-2026/preview/코드)를 연 브라우저에서만 '시작 전'인 기능을 미리 엽니다.
 * 마감된 기능은 열지 않습니다. 코드 원문은 저장소에 두지 않고 SHA-256 값만 둡니다. 줄을 지우면 그 링크는 바로 막힙니다.
 */
const CODE_HASHES = [
  "8c96c7dc78e6a6d8ea27b105eb04f23aae1cb506d92de34c759c03d24930f106", // 운영사 확인용
  "f93dd7e00d410176ad7973d7fb17570ee53cde7afb171c179c86eda2033ca910", // 학교 담당자 확인용
]

export const PREVIEW_COOKIE = "knsu-2026-preview"
/** 미리보기로 넣은 신청의 이름 앞에 붙여, 관리자가 찾아 지울 수 있게 합니다. */
export const PREVIEW_NAME_PREFIX = "시험_"

export const isPreviewCode = (code: string) => CODE_HASHES.includes(createHash("sha256").update(code).digest("hex"))

/** 지금 보는 사람에게 적용할 기간 상태 */
export async function contestPhases() {
  const code = (await cookies()).get(PREVIEW_COOKIE)?.value
  const preview = !!code && isPreviewCode(code)
  return { preview, apply: applyPhase(preview), submit: submitPhase(preview), survey: surveyPhase(preview) }
}
