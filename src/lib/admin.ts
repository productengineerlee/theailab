import "server-only"
import { redirect } from "next/navigation"
import { isSupabaseConfigured } from "@/lib/supabase/env"
import { createSessionClient } from "@/lib/supabase/server"

/**
 * 어드민 접근 확인 (요청 시점에 실행).
 * 로그인했고 admins 테이블에 등록된 사용자만 통과합니다.
 * 실제 데이터 접근은 DB의 RLS 정책(is_admin())이 한 번 더 막습니다.
 */
export async function requireAdmin() {
  if (!isSupabaseConfigured) redirect("/admin/login")

  const supabase = await createSessionClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) redirect("/admin/login")

  const { data: isAdmin } = await supabase.rpc("is_admin")
  if (!isAdmin) redirect("/admin/login?error=forbidden")

  return { supabase, user }
}
