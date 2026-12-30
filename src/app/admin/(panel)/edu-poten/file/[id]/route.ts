import { NextResponse } from "next/server"
import { requireAdmin } from "@/lib/admin"
import { CONTEST_BUCKET, withDownloadName } from "@/lib/contest"
import { isPotenTrial } from "@/lib/poten"

/** 제출 파일 내려받기: 1분 동안만 열리는 주소로 보냅니다. 파일 이름 앞에 접수번호를 붙입니다. */
export async function GET(_request: Request, { params }: RouteContext<"/admin/edu-poten/file/[id]">) {
  const { id } = await params
  const { supabase } = await requireAdmin()
  // 관리자 미리 보기: 공개하기 전의 우수 사례집도 엽니다.
  if (id === "casebook") {
    const { data: close } = await supabase.from("poten_close").select("casebook_path").eq("is_trial", isPotenTrial()).maybeSingle()
    if (!close?.casebook_path) return new NextResponse("올린 사례집이 없습니다.", { status: 404 })
    const { data, error } = await supabase.storage.from(CONTEST_BUCKET).createSignedUrl(close.casebook_path, 60)
    if (error) return new NextResponse(`파일을 열지 못했습니다. (${error.message})`, { status: 502 })
    return NextResponse.redirect(data.signedUrl)
  }
  const { data: file } = await supabase.from("poten_files").select("name, path, entry_id").eq("id", id).maybeSingle()
  if (!file) return new NextResponse("파일을 찾을 수 없습니다.", { status: 404 })
  const { data: entry } = await supabase.from("poten_entries").select("receipt_no").eq("id", file.entry_id).maybeSingle()

  const { data, error } = await supabase.storage.from(CONTEST_BUCKET).createSignedUrl(file.path, 60)
  if (error) return new NextResponse(`파일을 열지 못했습니다. (${error.message})`, { status: 502 })
  return NextResponse.redirect(withDownloadName(data.signedUrl, `${entry?.receipt_no ?? "제출"}_${file.name}`))
}
