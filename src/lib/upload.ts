/**
 * 관리자 업로드 규칙. 브라우저(직접 업로드)와 서버(주소 확인)가 함께 씁니다.
 * Vercel은 서버로 보내는 요청을 약 4.5MB로 제한하므로, 파일은 브라우저에서 Supabase 저장소로 바로 올리고
 * 서버 액션에는 올라간 주소만 보냅니다.
 */
export const MEDIA_BUCKET = "media"
export const MAX_IMAGE = 4 * 1024 * 1024
export const MAX_FILE = 10 * 1024 * 1024
export const FILE_EXT = ["pdf", "ppt", "pptx", "doc", "docx", "xls", "xlsx", "hwp", "hwpx", "zip", "png", "jpg", "jpeg", "webp", "gif", "mp4"]

/** 폼의 파일 칸 이름 → 저장 폴더와 종류 */
export const UPLOAD_FIELDS: Record<string, { folder: string; kind: "image" | "file" }> = {
  logoFile: { folder: "logos", kind: "image" },
  coverFile: { folder: "covers", kind: "image" },
  photoFiles: { folder: "photos", kind: "image" },
  photoFile: { folder: "experts", kind: "image" },
  imageFile: { folder: "images", kind: "image" },
  outFile: { folder: "outputs", kind: "file" },
}

export const fileExt = (name: string) => name.split(".").pop()?.toLowerCase() ?? ""

/** 올릴 수 없는 파일이면 이유를, 괜찮으면 null을 돌려줍니다. */
export function checkUpload(file: { name: string; size: number; type: string }, kind: "image" | "file"): string | null {
  if (kind === "image") {
    if (!file.type.startsWith("image/")) return `이미지 파일만 올릴 수 있습니다: ${file.name}`
    if (file.size > MAX_IMAGE) return `이미지는 4MB 이하만 올릴 수 있습니다: ${file.name}`
    return null
  }
  if (!FILE_EXT.includes(fileExt(file.name))) return `올릴 수 없는 파일 형식입니다: ${file.name}`
  if (file.size > MAX_FILE) return `파일은 10MB 이하만 올릴 수 있습니다: ${file.name}`
  return null
}
