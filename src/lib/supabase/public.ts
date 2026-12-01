import { createClient } from "@supabase/supabase-js"
import { supabaseAnonKey, supabaseUrl } from "./env"

/** 쿠키 없이 공개 데이터만 읽는 클라이언트 (캐시되는 함수 안에서 사용) */
export function createPublicClient() {
  return createClient(supabaseUrl, supabaseAnonKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  })
}
