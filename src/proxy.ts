import { createServerClient } from "@supabase/ssr"
import { NextResponse, type NextRequest } from "next/server"
import { isSupabaseConfigured, supabaseAnonKey, supabaseUrl } from "@/lib/supabase/env"

/**
 * 공개 전 잠금: 관리자로 로그인한 사람만 사이트를 볼 수 있습니다.
 * - 기본값: *.vercel.app 주소에서만 잠급니다. theailab.co로 옮기면 그 주소는 자동으로 열립니다.
 * - SITE_LOCK=on 이면 모든 주소에서 잠그고, SITE_LOCK=off 이면 어디서도 잠그지 않습니다.
 */
function isLocked(request: NextRequest) {
  const mode = process.env.SITE_LOCK
  if (mode === "on") return true
  if (mode === "off") return false
  return request.nextUrl.hostname.endsWith(".vercel.app")
}

/**
 * /admin 요청마다 Supabase 로그인 세션을 갱신합니다.
 * (서버 컴포넌트는 쿠키를 쓸 수 없어서, 만료 토큰 갱신을 여기서 처리)
 * 실제 권한 확인은 각 페이지의 requireAdmin()과 DB의 RLS가 합니다.
 * 잠금 중에는 공개 페이지도 관리자인지 확인합니다.
 */
export async function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl
  const isAdminArea = pathname.startsWith("/admin")
  const locked = !isAdminArea && isLocked(request)

  let response = NextResponse.next({ request })
  if (!isAdminArea && !locked) return response
  if (!isSupabaseConfigured) return response

  const supabase = createServerClient(supabaseUrl, supabaseAnonKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll()
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value))
        response = NextResponse.next({ request })
        cookiesToSet.forEach(({ name, value, options }) => response.cookies.set(name, value, options))
      },
    },
  })

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (locked) {
    const { data: isAdmin } = user ? await supabase.rpc("is_admin") : { data: false }
    if (!isAdmin) {
      const url = request.nextUrl.clone()
      url.pathname = "/admin/login"
      url.search = `?next=${encodeURIComponent(pathname + search)}`
      const redirect = NextResponse.redirect(url)
      redirect.headers.set("X-Robots-Tag", "noindex, nofollow")
      return redirect
    }
    response.headers.set("X-Robots-Tag", "noindex, nofollow")
    return response
  }

  const isLogin = pathname.startsWith("/admin/login")
  if (!user && !isLogin) {
    const url = request.nextUrl.clone()
    url.pathname = "/admin/login"
    url.search = ""
    return NextResponse.redirect(url)
  }
  return response
}

export const config = {
  // 정적 파일·이미지는 잠금 대상에서 뺍니다. (로그인 화면의 로고 등)
  matcher: ["/((?!_next/static|_next/image|images/|favicon.ico|.*\\.(?:png|jpg|jpeg|gif|webp|svg|ico)$).*)"],
}
