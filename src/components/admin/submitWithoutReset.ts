import { startTransition, type FormEvent } from "react"
import { createBrowserSupabase } from "@/lib/supabase/browser"
import { isSupabaseConfigured } from "@/lib/supabase/env"
import { checkUpload, fileExt, MEDIA_BUCKET, UPLOAD_FIELDS } from "@/lib/upload"

/**
 * 폼에 고른 파일을 브라우저에서 Supabase 저장소로 바로 올리고, 같은 칸에 올라간 주소(문자열)를 넣습니다.
 * 서버 액션에는 주소만 가므로 Vercel의 요청 크기 제한(약 4.5MB)에 걸리지 않습니다.
 * 빈 파일 칸은 빈 문자열로 바꿔, 결과물처럼 여러 줄인 칸의 순서를 유지합니다.
 */
async function uploadFormFiles(fd: FormData): Promise<FormData> {
  const entries = [...fd.entries()]
  if (!entries.some(([, v]) => v instanceof File && v.size > 0)) return fd

  // 먼저 모두 확인해서, 하나라도 문제가 있으면 아무것도 올리지 않습니다.
  for (const [key, v] of entries) {
    const rule = UPLOAD_FIELDS[key]
    if (rule && v instanceof File && v.size > 0) {
      const problem = checkUpload(v, rule.kind)
      if (problem) throw new Error(problem)
    }
  }

  const supabase = createBrowserSupabase()
  const out = new FormData()
  for (const [key, v] of entries) {
    if (!(v instanceof File)) {
      out.append(key, v)
      continue
    }
    const rule = UPLOAD_FIELDS[key]
    if (!rule || v.size === 0) {
      out.append(key, "")
      continue
    }
    const ext = fileExt(v.name) || (rule.kind === "image" ? "png" : "bin")
    const path = `${rule.folder}/${crypto.randomUUID()}.${ext}`
    const { error } = await supabase.storage
      .from(MEDIA_BUCKET)
      .upload(path, v, { contentType: v.type || "application/octet-stream" })
    if (error) throw new Error(`업로드 실패(${v.name}): ${error.message}`)
    const { publicUrl } = supabase.storage
      .from(MEDIA_BUCKET)
      .getPublicUrl(path, rule.kind === "file" ? { download: v.name } : undefined).data
    out.append(key, publicUrl)
  }
  return out
}

/**
 * React 19는 폼 액션이 끝나면 입력값을 초기화합니다.
 * 어드민 폼은 오류가 나도 입력이 남아야 하므로, 제출을 직접 처리해 초기화를 막습니다.
 * 파일이 있으면 먼저 저장소에 올린 뒤 액션을 부릅니다. 올리는 동안 저장 버튼은 잠깁니다.
 */
export function submitWithoutReset(action: (fd: FormData) => void) {
  return async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const submitter = (e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null
    let fd = new FormData(form, submitter)

    if (isSupabaseConfigured) {
      if (submitter) submitter.disabled = true
      form.setAttribute("aria-busy", "true")
      try {
        fd = await uploadFormFiles(fd)
      } catch (err) {
        window.alert((err as Error).message)
        return
      } finally {
        if (submitter) submitter.disabled = false
        form.removeAttribute("aria-busy")
      }
    }
    startTransition(() => action(fd))
  }
}
