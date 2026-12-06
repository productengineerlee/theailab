import { createBrowserClient } from "@supabase/ssr"
import { supabaseAnonKey, supabaseUrl } from "./env"

/** 브라우저용 클라이언트. 관리자 로그인 쿠키를 그대로 써서 저장소에 직접 업로드할 때 사용 */
export function createBrowserSupabase() {
  return createBrowserClient(supabaseUrl, supabaseAnonKey)
}
