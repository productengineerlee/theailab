import "server-only"
import type { requireAdmin } from "@/lib/admin"
import type { ReviewData } from "@/lib/contestReview"

type AdminClient = Awaited<ReturnType<typeof requireAdmin>>["supabase"]

/** 심사 집계에 필요한 자료를 한꺼번에 읽습니다. (관리자 세션으로만 읽힙니다) */
export async function loadReview(supabase: AdminClient): Promise<{ data: ReviewData; error?: undefined } | { data: null; error: string }> {
  const [judges, scores, reviews, state, entries, works] = await Promise.all([
    supabase.from("contest_judges").select("*").order("created_at", { ascending: true }),
    supabase.from("contest_scores").select("*"),
    supabase.from("contest_reviews").select("*"),
    supabase.from("contest_review_state").select("*").maybeSingle(),
    supabase.from("contest_entries").select("*").order("receipt_no", { ascending: true }),
    supabase.from("contest_submissions").select("*"),
  ])
  const failed = [judges, scores, reviews, state, entries, works].find((r) => r.error)
  if (failed) return { data: null, error: failed.error!.message }
  return {
    data: {
      judges: judges.data ?? [],
      scores: scores.data ?? [],
      reviews: reviews.data ?? [],
      state: state.data,
      entries: entries.data ?? [],
      works: works.data ?? [],
    },
  }
}
