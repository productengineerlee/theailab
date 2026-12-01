export const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? ""
export const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? ""

/** Supabase 환경변수가 설정됐는지 여부. 없으면 예시 데이터로 동작합니다. */
export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey)
