import { eduPoten } from "@/content/site"
import type { SurveyAnswers } from "@/lib/contest"

/** contest: 공모전(참가자), event: 에듀-포텐 데이(참석자) */
export type PotenSurveyKind = keyof typeof eduPoten.surveys

/** 이용하지 않은 항목에 고르는 값. 평균에서 뺍니다. */
export const SURVEY_SKIP = 0

/** 폼에서 답변을 읽습니다. 의견을 뺀 문항에 답하지 않았으면 null */
export function readPotenSurvey(kind: PotenSurveyKind, fd: FormData): SurveyAnswers | null {
  const { basic, rating, open } = eduPoten.surveys[kind]
  const text = (key: string, max: number) => String(fd.get(key) ?? "").trim().slice(0, max)
  const answers: SurveyAnswers = {
    basic: basic.map((q, i) => q.options.find((o) => o === text(`basic${i}`, 50)) ?? null),
    rating: rating.map((q, i) => {
      const v = text(`rating${i}`, 1)
      return /^[1-5]$/.test(v) || (q.skip && v === String(SURVEY_SKIP)) ? Number(v) : null
    }),
    open: open.map((_, i) => text(`open${i}`, 1000) || null),
  }
  return answers.basic.includes(null) || answers.rating.includes(null) ? null : answers
}
