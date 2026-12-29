import { NextResponse, type NextRequest } from "next/server"
import { knsu2026 } from "@/content/site"
import { isPreviewCode, PREVIEW_COOKIE } from "@/lib/contestPreview"
import { subsiteHref } from "@/lib/subsites"

/** 미리보기 시작(전용 코드)과 끝내기("off") */
export async function GET(request: NextRequest, { params }: RouteContext<"/challenge/knsu-2026/preview/[code]">) {
  const { code } = await params
  const off = code === "off"
  if (!off && !isPreviewCode(code)) return new NextResponse("사용할 수 없는 미리보기 링크입니다.", { status: 404 })

  const response = NextResponse.redirect(new URL(subsiteHref(`/challenge/${knsu2026.slug}${off ? "" : "/apply"}`), request.nextUrl.origin))
  response.headers.set("Cache-Control", "no-store")
  response.headers.set("Referrer-Policy", "no-referrer")
  if (off) response.cookies.delete(PREVIEW_COOKIE)
  else response.cookies.set(PREVIEW_COOKIE, code, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/", maxAge: 60 * 86400 })
  return response
}
