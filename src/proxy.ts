import { createServerClient } from "@supabase/ssr"
import { NextResponse, type NextRequest } from "next/server"
import { isSupabaseConfigured, supabaseAnonKey, supabaseUrl } from "@/lib/supabase/env"
import { mainOrigin, stripBase, subsiteForHost, subsiteForPath, toAppPath } from "@/lib/subsites"

/**
 * 1) 서브도메인 (camp.theailab.co 등, src/lib/subsites.ts): 호스트를 보고 해당 구역 페이지를 보여 주거나 본 사이트로 보냅니다.
 * 2) /admin: 요청마다 Supabase 로그인 세션을 갱신합니다.
 *    (서버 컴포넌트는 쿠키를 쓸 수 없어서, 만료 토큰 갱신을 여기서 처리)
 *    실제 권한 확인은 각 페이지의 requireAdmin()과 DB의 RLS가 합니다.
 */
export async function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl

  // 서브도메인으로 들어온 요청
  const sub = subsiteForHost(request.headers.get("host"))
  if (sub) {
    // 예전 주소 모양(/bootcamp/...)은 짧은 주소로
    if (subsiteForPath(pathname) === sub) return redirect(`${sub.origin}${stripBase(pathname, sub.basePath)}${search}`)
    const alias = sub.aliases?.[pathname]
    if (alias) return redirect(`${sub.origin}${alias}${search}`)
    const first = pathname.split("/")[1] ?? ""
    if (pathname === "/" || sub.routes.includes(first)) {
      const url = request.nextUrl.clone()
      url.pathname = toAppPath(pathname, sub.basePath)
      return NextResponse.rewrite(url)
    }
    // 구역 밖 경로(개인정보처리방침, 상담 요청 등)는 본 사이트로
    return redirect(`${mainOrigin}${pathname}${search}`)
  }

  // 본 사이트에서 서브도메인이 켜진 구역 주소로 들어오면 서브도메인으로
  const target = subsiteForPath(pathname)
  if (target) return redirect(`${target.origin}${stripBase(pathname, target.basePath)}${search}`)

  if (pathname.startsWith("/admin")) return refreshAdminSession(request)
  return NextResponse.next()
}

/** 서브도메인 전환은 되돌릴 수 있게 임시 이동(307)으로 보냅니다. */
function redirect(url: string) {
  return NextResponse.redirect(url, 307)
}

async function refreshAdminSession(request: NextRequest) {
  let response = NextResponse.next({ request })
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

  const isLogin = request.nextUrl.pathname.startsWith("/admin/login")
  if (!user && !isLogin) {
    const url = request.nextUrl.clone()
    url.pathname = "/admin/login"
    url.search = ""
    return NextResponse.redirect(url)
  }
  return response
}

export const config = {
  // 빌드 파일·이미지·검색엔진 파일은 건너뜁니다.
  matcher: ["/((?!_next/static|_next/image|images/|favicon\\.ico|robots\\.txt|sitemap\\.xml|.*\\.(?:png|jpg|jpeg|gif|svg|webp|ico|woff2?)$).*)"],
}
