import { NextResponse } from "next/server"
import { requireAdmin } from "@/lib/admin"
import { CONTEST_BUCKET } from "@/lib/contest"

/** 관리자 미리 보기: 공개하기 전의 시상식 사진과 사례집("casebook")도 엽니다. */
export async function GET(_request: Request, { params }: RouteContext<"/admin/contest/photo/[id]">) {
  const { id } = await params
  const { supabase } = await requireAdmin()
  const path =
    id === "casebook"
      ? (await supabase.from("contest_close").select("casebook_path").maybeSingle()).data?.casebook_path
      : (await supabase.from("contest_photos").select("path").eq("id", id).maybeSingle()).data?.path
  if (!path) return new NextResponse("파일을 찾을 수 없습니다.", { status: 404 })
  const { data, error } = await supabase.storage.from(CONTEST_BUCKET).createSignedUrl(path, 60)
  if (error) return new NextResponse(`파일을 열지 못했습니다. (${error.message})`, { status: 502 })
  return NextResponse.redirect(data.signedUrl)
}
