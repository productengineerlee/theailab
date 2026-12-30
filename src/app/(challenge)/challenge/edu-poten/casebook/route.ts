import { NextResponse } from "next/server"
import { eduPoten } from "@/content/site"
import { CONTEST_BUCKET, withDownloadName } from "@/lib/contest"
import { createPublicClient } from "@/lib/supabase/public"

/** 공개한 우수 사례집을 엽니다. ?download를 붙이면 파일로 내려받습니다. 공개를 거두면 DB가 바로 막습니다. */
export async function GET(request: Request) {
  const supabase = createPublicClient()
  const path = ((await supabase.rpc("poten_casebook")).data as { path: string } | null)?.path
  if (!path) return new NextResponse("공개된 사례집이 없습니다.", { status: 404 })
  const { data, error } = await supabase.storage.from(CONTEST_BUCKET).createSignedUrl(path, 600)
  if (error) return new NextResponse("파일을 열지 못했습니다. 잠시 뒤에 다시 시도해 주세요.", { status: 502 })
  const download = new URL(request.url).searchParams.has("download")
  const response = NextResponse.redirect(download ? withDownloadName(data.signedUrl, eduPoten.casebook.filename) : data.signedUrl)
  response.headers.set("Cache-Control", "private, max-age=300")
  return response
}
