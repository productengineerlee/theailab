"use server"

import { revalidatePath, updateTag } from "next/cache"
import { redirect } from "next/navigation"
import { requireAdmin } from "@/lib/admin"
import { TAGS } from "@/lib/data"
import { isSupabaseConfigured } from "@/lib/supabase/env"
import { createSessionClient } from "@/lib/supabase/server"
import type { CaseType, ClientType, ExpertArea, InquiryStatus } from "@/lib/types"

export interface FormState {
  status: "idle" | "success" | "error"
  message?: string
}

const text = (fd: FormData, key: string) => String(fd.get(key) ?? "").trim()
const textOrNull = (fd: FormData, key: string) => text(fd, key) || null
const numOrNull = (fd: FormData, key: string) => {
  const v = text(fd, key)
  if (!v) return null
  const n = Number(v)
  return Number.isFinite(n) ? n : null
}

/* ───────────── 로그인 / 로그아웃 ───────────── */

export async function signIn(_prev: FormState, fd: FormData): Promise<FormState> {
  if (!isSupabaseConfigured) {
    return { status: "error", message: "Supabase가 아직 연결되지 않았습니다. .env.local 설정을 먼저 해 주세요." }
  }
  const supabase = await createSessionClient()
  const { error } = await supabase.auth.signInWithPassword({
    email: text(fd, "email"),
    password: String(fd.get("password") ?? ""),
  })
  if (error) return { status: "error", message: "이메일 또는 비밀번호가 올바르지 않습니다." }

  const { data: isAdmin } = await supabase.rpc("is_admin")
  if (!isAdmin) {
    await supabase.auth.signOut()
    return { status: "error", message: "관리자 권한이 없는 계정입니다." }
  }
  redirect("/admin")
}

export async function signOut() {
  const supabase = await createSessionClient()
  await supabase.auth.signOut()
  redirect("/admin/login")
}

/* ───────────── 상담 ───────────── */

export async function updateInquiry(id: string, _prev: FormState, fd: FormData): Promise<FormState> {
  const { supabase } = await requireAdmin()
  const { error } = await supabase
    .from("inquiries")
    .update({ status: text(fd, "status") as InquiryStatus, admin_memo: textOrNull(fd, "adminMemo") })
    .eq("id", id)
  if (error) return { status: "error", message: error.message }
  revalidatePath("/admin", "layout")
  return { status: "success", message: "저장했습니다." }
}

export async function deleteInquiry(id: string) {
  const { supabase } = await requireAdmin()
  await supabase.from("inquiries").delete().eq("id", id)
  redirect("/admin/inquiries")
}

/* ───────────── 이미지 업로드 ───────────── */

const MAX_IMAGE = 4 * 1024 * 1024

async function uploadImage(
  supabase: Awaited<ReturnType<typeof requireAdmin>>["supabase"],
  file: FormDataEntryValue | null,
  folder: string,
): Promise<string | null> {
  if (!(file instanceof File) || file.size === 0) return null
  if (!file.type.startsWith("image/")) throw new Error("이미지 파일만 올릴 수 있습니다.")
  if (file.size > MAX_IMAGE) throw new Error("이미지는 4MB 이하만 올릴 수 있습니다.")

  const ext = file.name.split(".").pop()?.toLowerCase() ?? "png"
  const path = `${folder}/${crypto.randomUUID()}.${ext}`
  const { error } = await supabase.storage.from("media").upload(path, file, { contentType: file.type })
  if (error) throw new Error(`이미지 업로드 실패: ${error.message}`)
  return supabase.storage.from("media").getPublicUrl(path).data.publicUrl
}

/* ───────────── 레퍼런스 ───────────── */

export async function saveCase(id: string | null, _prev: FormState, fd: FormData): Promise<FormState> {
  const { supabase } = await requireAdmin()

  const slug = text(fd, "slug").toLowerCase()
  if (!text(fd, "title") || !text(fd, "clientName") || !text(fd, "summary")) {
    return { status: "error", message: "제목, 고객명, 요약은 필수입니다." }
  }
  if (!/^[a-z0-9-]+$/.test(slug)) {
    return { status: "error", message: "주소(slug)는 영문 소문자, 숫자, 하이픈(-)만 쓸 수 있습니다." }
  }

  let logoUrl: string | null
  let coverUrl: string | null
  try {
    logoUrl = (await uploadImage(supabase, fd.get("logoFile"), "logos")) ?? textOrNull(fd, "clientLogoUrl")
    coverUrl = (await uploadImage(supabase, fd.get("coverFile"), "covers")) ?? textOrNull(fd, "coverImageUrl")
  } catch (e) {
    return { status: "error", message: (e as Error).message }
  }

  const row = {
    slug,
    title: text(fd, "title"),
    case_type: text(fd, "caseType") as CaseType,
    client_type: text(fd, "clientType") as ClientType,
    client_name: text(fd, "clientName"),
    client_logo_url: logoUrl,
    target_group: textOrNull(fd, "targetGroup"),
    period_start: textOrNull(fd, "periodStart"),
    period_end: textOrNull(fd, "periodEnd"),
    hours: numOrNull(fd, "hours"),
    participants: numOrNull(fd, "participants"),
    satisfaction: numOrNull(fd, "satisfaction"),
    outputs_count: numOrNull(fd, "outputsCount"),
    summary: text(fd, "summary"),
    challenge: textOrNull(fd, "challenge"),
    approach: textOrNull(fd, "approach"),
    outputs: text(fd, "outputs")
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean),
    impact: textOrNull(fd, "impact"),
    testimonial: textOrNull(fd, "testimonial"),
    cover_image_url: coverUrl,
    has_detail_page: fd.get("hasDetailPage") === "on",
    is_published: fd.get("isPublished") === "on",
    sort_order: numOrNull(fd, "sortOrder") ?? 0,
  }

  const { error } = id
    ? await supabase.from("cases").update(row).eq("id", id)
    : await supabase.from("cases").insert(row)

  if (error) {
    const dup = error.code === "23505"
    return { status: "error", message: dup ? "같은 주소(slug)를 쓰는 레퍼런스가 이미 있습니다." : error.message }
  }
  updateTag(TAGS.cases)
  redirect("/admin/cases")
}

export async function deleteCase(id: string) {
  const { supabase } = await requireAdmin()
  await supabase.from("cases").delete().eq("id", id)
  updateTag(TAGS.cases)
  redirect("/admin/cases")
}

/* ───────────── 결과물 예시 ───────────── */

export async function saveShowcase(id: string | null, _prev: FormState, fd: FormData): Promise<FormState> {
  const { supabase } = await requireAdmin()
  if (!text(fd, "title") || !text(fd, "role") || !text(fd, "description")) {
    return { status: "error", message: "제목, 직무, 설명은 필수입니다." }
  }

  let imageUrl: string | null
  try {
    imageUrl = (await uploadImage(supabase, fd.get("imageFile"), "showcases")) ?? textOrNull(fd, "imageUrl")
  } catch (e) {
    return { status: "error", message: (e as Error).message }
  }

  const row = {
    title: text(fd, "title"),
    role: text(fd, "role"),
    client_type: text(fd, "clientType") as ClientType,
    description: text(fd, "description"),
    image_url: imageUrl,
    is_published: fd.get("isPublished") === "on",
    sort_order: numOrNull(fd, "sortOrder") ?? 0,
  }
  const { error } = id
    ? await supabase.from("showcases").update(row).eq("id", id)
    : await supabase.from("showcases").insert(row)
  if (error) return { status: "error", message: error.message }

  updateTag(TAGS.showcases)
  redirect("/admin/showcases")
}

export async function deleteShowcase(id: string) {
  const { supabase } = await requireAdmin()
  await supabase.from("showcases").delete().eq("id", id)
  updateTag(TAGS.showcases)
  redirect("/admin/showcases")
}

/* ───────────── 전문가 ───────────── */

const lines = (fd: FormData, key: string) =>
  text(fd, key)
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean)

export async function saveExpert(id: string | null, _prev: FormState, fd: FormData): Promise<FormState> {
  const { supabase } = await requireAdmin()
  if (!text(fd, "name") || !text(fd, "title") || !text(fd, "summary")) {
    return { status: "error", message: "이름, 직함, 한 줄 소개는 필수입니다." }
  }
  const areas = fd
    .getAll("areas")
    .map(String)
    .filter((a): a is ExpertArea => a === "education" || a === "ax")
  if (areas.length === 0) return { status: "error", message: "담당 분야를 하나 이상 선택해 주세요." }
  const slug = text(fd, "slug").toLowerCase()
  if (!/^[a-z0-9-]+$/.test(slug)) {
    return { status: "error", message: "주소(slug)는 영문 소문자, 숫자, 하이픈(-)만 쓸 수 있습니다." }
  }

  let photoUrl: string | null
  try {
    photoUrl = (await uploadImage(supabase, fd.get("photoFile"), "experts")) ?? textOrNull(fd, "photoUrl")
  } catch (e) {
    return { status: "error", message: (e as Error).message }
  }

  const row = {
    slug,
    name: text(fd, "name"),
    title: text(fd, "title"),
    areas,
    tags: text(fd, "tags")
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean),
    summary: text(fd, "summary"),
    photo_url: photoUrl,
    profile: lines(fd, "profile"),
    career: lines(fd, "career"),
    highlights: lines(fd, "highlights"),
    is_published: fd.get("isPublished") === "on",
    sort_order: numOrNull(fd, "sortOrder") ?? 0,
  }
  const { error } = id
    ? await supabase.from("experts").update(row).eq("id", id)
    : await supabase.from("experts").insert(row)
  if (error) {
    const dup = error.code === "23505"
    return { status: "error", message: dup ? "같은 주소(slug)를 쓰는 전문가가 이미 있습니다." : error.message }
  }

  updateTag(TAGS.experts)
  redirect("/admin/experts")
}

export async function deleteExpert(id: string) {
  const { supabase } = await requireAdmin()
  await supabase.from("experts").delete().eq("id", id)
  updateTag(TAGS.experts)
  redirect("/admin/experts")
}

/* ───────────── 실적 숫자 ───────────── */

export async function saveStats(_prev: FormState, fd: FormData): Promise<FormState> {
  const { supabase } = await requireAdmin()
  const keys = fd.getAll("key").map(String)
  const rows = keys.map((key, i) => ({
    key,
    label: String(fd.getAll("label")[i] ?? "").trim(),
    value: String(fd.getAll("value")[i] ?? "").trim(),
    suffix: String(fd.getAll("suffix")[i] ?? "").trim(),
    sort_order: i + 1,
  }))
  if (rows.some((r) => !r.label || !r.value)) {
    return { status: "error", message: "항목명과 숫자는 비울 수 없습니다." }
  }
  const { error } = await supabase.from("site_stats").upsert(rows, { onConflict: "key" })
  if (error) return { status: "error", message: error.message }

  updateTag(TAGS.stats)
  return { status: "success", message: "저장했습니다. 사이트에 바로 반영됩니다." }
}
