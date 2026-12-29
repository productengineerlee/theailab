import { Suspense } from "react"
import { ContestAdminNav, ContestAdminNavLinks } from "@/components/admin/ContestAdminNav"
import { requireAdmin } from "@/lib/admin"

/** 메뉴 옆 숫자. 아직 만들지 않은 표가 있어도 메뉴는 그대로 보이게 합니다. */
async function NavWithCounts() {
  const { supabase } = await requireAdmin()
  const [entries, topics, works] = await Promise.all([
    supabase.from("contest_entries").select("mentoring_status"),
    supabase.from("contest_topics").select("reply"),
    supabase.from("contest_submissions").select("entry_id"),
  ])
  if (entries.error || topics.error || works.error) return <ContestAdminNav />
  const asked = entries.data.filter((e) => e.mentoring_status !== "none")
  return (
    <ContestAdminNav
      counts={{
        entries: entries.data.length,
        waiting: topics.data.filter((t) => !t.reply).length,
        selected: asked.filter((e) => e.mentoring_status === "selected").length,
        mentoring: asked.length,
        works: works.data.length,
      }}
    />
  )
}

export default function AdminContestLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Suspense fallback={<ContestAdminNavLinks />}>
        <NavWithCounts />
      </Suspense>
      {children}
    </>
  )
}
