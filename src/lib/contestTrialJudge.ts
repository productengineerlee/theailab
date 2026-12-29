import { contestTrialWorks } from "@/content/seed"
import type { ContestTrack } from "@/lib/contest"
import type { JudgeHome, ScoreValues } from "@/lib/contestReview"

/** 시험 운영 때 누구나 심사 화면을 써 보는 코드. 예시 작품만 나오고, DB를 읽거나 저장하지 않습니다. */
export const TRIAL_JUDGE_CODES: Record<ContestTrack, string> = { student: "TEST-A", staff: "TEST-B" }

export const trialTrackOf = (code: string) => (Object.keys(TRIAL_JUDGE_CODES) as ContestTrack[]).find((k) => TRIAL_JUDGE_CODES[k] === code)

export const newTrialHome = (track: ContestTrack): JudgeHome => ({
  name: "시험용",
  track,
  pledged: false,
  submittedAt: null,
  finalized: false,
  works: contestTrialWorks.filter((w) => w.track === track).map(({ work }) => ({ ...work, score: null })),
})

export const withTrialScore = (home: JudgeHome, entryId: string | undefined, score: ScoreValues): JudgeHome => ({
  ...home,
  works: home.works.map((w) => (w.id === entryId ? { ...w, score } : w)),
})
