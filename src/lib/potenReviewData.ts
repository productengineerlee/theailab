import "server-only"
import type { requireAdmin } from "@/lib/admin"
import type { PotenReviewData } from "@/lib/potenReview"

type AdminClient = Awaited<ReturnType<typeof requireAdmin>>["supabase"]

interface PersonRow {
  entry_id: string
  position: number
  name: string
  department: string
}

/** 관리자 화면에 보이는 참가자: '팀 이름 (대표 이름)' 또는 '학과 이름' */
export function potenWho(teamName: string | null, leader?: Pick<PersonRow, "name" | "department">) {
  return teamName ? `${teamName} (대표 ${leader?.name})` : `${leader?.department} ${leader?.name}`
}

/** 심사 집계에 필요한 자료를 한꺼번에 읽습니다. trial이면 시험 신청과 시험용 심사위원만 읽습니다. */
export async function loadPotenReview(supabase: AdminClient, trial: boolean): Promise<{ data: PotenReviewData; error?: undefined } | { data: null; error: string }> {
  const [judges, scores, reviews, state, entries, works, leaders, winners] = await Promise.all([
    supabase.from("poten_judges").select("*").eq("is_trial", trial).order("created_at", { ascending: true }),
    supabase.from("poten_scores").select("*"),
    supabase.from("poten_reviews").select("*"),
    supabase.from("poten_review_state").select("*").eq("is_trial", trial).maybeSingle(),
    supabase.from("poten_entries").select("*").eq("is_trial", trial).order("receipt_no", { ascending: true }),
    supabase.from("poten_submissions").select("*"),
    supabase.from("poten_members").select("*").eq("position", 0),
    supabase.rpc("poten_award_rows", { p_trial: trial }),
  ])
  const failed = [judges, scores, reviews, state, entries, works, leaders, winners].find((r) => r.error)
  if (failed) return { data: null, error: failed.error!.message }
  const people = (leaders.data ?? []) as PersonRow[]
  return {
    data: {
      judges: judges.data ?? [],
      scores: scores.data ?? [],
      reviews: reviews.data ?? [],
      state: state.data,
      entries: (entries.data ?? []).map((e) => ({ id: e.id, receipt_no: e.receipt_no, track: e.track, who: potenWho(e.team_name, people.find((p) => p.entry_id === e.id)) })),
      works: works.data ?? [],
      winners: winners.data ?? [],
    },
  }
}
