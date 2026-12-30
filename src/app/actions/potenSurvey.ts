"use server"

import { eduPotenForm } from "@/content/site"
import { isPotenTrial, potenEventSurveyPhase } from "@/lib/poten"
import { readPotenSurvey } from "@/lib/potenSurvey"
import { isSupabaseConfigured } from "@/lib/supabase/env"
import { createPublicClient } from "@/lib/supabase/public"

export interface PotenEventSurveyState {
  status: "idle" | "success" | "error"
  message?: string
}

const t = eduPotenForm.survey

/** 에듀-포텐 데이 만족도 조사. 이름을 묻지 않고, 행사장에서 안내한 참여 코드만 확인합니다. */
export async function submitPotenEventSurvey(_prev: PotenEventSurveyState, fd: FormData): Promise<PotenEventSurveyState> {
  const fail = (message: string): PotenEventSurveyState => ({ status: "error", message })
  if (potenEventSurveyPhase() !== "open") return fail(t.errors.phase)
  if (!isSupabaseConfigured) return fail(t.errors.save)
  const code = String(fd.get("code") ?? "").trim().slice(0, 20)
  if (!code) return fail(t.errors.code)
  const answers = readPotenSurvey("event", fd)
  if (!answers) return fail(t.errors.missing)
  const { data, error } = await createPublicClient().rpc("poten_event_survey_submit", { p_code: code, p_trial: isPotenTrial(), p_answers: answers })
  if (error || data === "limit") {
    console.error("[submitPotenEventSurvey]", error?.message ?? data)
    return fail(t.errors.save)
  }
  return data === "ok" ? { status: "success" } : fail(t.errors.badCode)
}
