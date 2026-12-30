import { NextResponse } from "next/server"
import { knsu2026 } from "@/content/site"
import { CONTEST_BUCKET, withDownloadName } from "@/lib/contest"
import { createPublicClient } from "@/lib/supabase/public"

/** 공개한 시상식 사진(번호)과 사례집("casebook")을 엽니다. 공개를 거두면 DB가 바로 막습니다. */
export async function GET(_request: Request, { params }: RouteContext<"/challenge/knsu-2026/file/[id]">) {
  const { id } = await params
  const supabase = createPublicClient()
  const casebook = id === "casebook"
  let path: string | undefined
  if (casebook) path = ((await supabase.rpc("contest_casebook")).data as { path: string } | null)?.path
  else if (/^[0-9a-f-]{36}$/.test(id)) path = (await supabase.from("contest_photos").select("path").eq("id", id).maybeSingle()).data?.path
  if (!path) return new NextResponse("공개된 파일이 아닙니다.", { status: 404 })

  const { data, error } = await supabase.storage.from(CONTEST_BUCKET).createSignedUrl(path, 600)
  if (error) return new NextResponse("파일을 열지 못했습니다. 잠시 뒤에 다시 시도해 주세요.", { status: 502 })
  const response = NextResponse.redirect(casebook ? withDownloadName(data.signedUrl, `${knsu2026.shortName} 우수작 사례집.pdf`) : data.signedUrl)
  response.headers.set("Cache-Control", "private, max-age=300")
  return response
}
