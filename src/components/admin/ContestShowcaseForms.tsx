"use client"

import { useActionState, useState, type ChangeEvent } from "react"
import { useRouter } from "next/navigation"
import { Loader2 } from "lucide-react"
import type { FormState } from "@/app/actions/admin"
import { addContestPhoto, publishContestPhotos, saveContestPhoto, saveContestSpread } from "@/app/actions/contestCloseAdmin"
import { FormMessage } from "@/components/admin/FormMessage"
import { submitWithoutReset } from "@/components/admin/submitWithoutReset"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { knsu2026 } from "@/content/site"
import { CONTEST_BUCKET, OPEN_FOLDER, type ContestPhoto, type ContestSpread } from "@/lib/contest"
import { createBrowserSupabase } from "@/lib/supabase/browser"

const idle: FormState = { status: "idle" }
const MAX_SIDE = 1920
const MAX_CASEBOOK = 50 * 1024 * 1024

/** 긴 변을 1920px로 줄여 JPG로 다시 만듭니다. 다시 그리므로 촬영 위치 같은 정보가 남지 않습니다. */
async function shrink(file: File): Promise<{ blob: Blob; width: number; height: number }> {
  const bitmap = await createImageBitmap(file, { imageOrientation: "from-image" }).catch(() => {
    throw new Error("열 수 없는 형식입니다. JPG나 PNG로 바꿔 올려 주세요.")
  })
  const scale = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height))
  const canvas = document.createElement("canvas")
  canvas.width = Math.max(1, Math.round(bitmap.width * scale))
  canvas.height = Math.max(1, Math.round(bitmap.height * scale))
  canvas.getContext("2d")!.drawImage(bitmap, 0, 0, canvas.width, canvas.height)
  bitmap.close()
  const blob = await new Promise<Blob | null>((done) => canvas.toBlob(done, "image/jpeg", 0.85))
  if (!blob) throw new Error("사진을 줄이지 못했습니다.")
  return { blob, width: canvas.width, height: canvas.height }
}

export function PhotoUpload({ nextOrder }: { nextOrder: number }) {
  const router = useRouter()
  const [progress, setProgress] = useState<string | null>(null)
  const [state, setState] = useState<FormState>(idle)

  const upload = async (ev: ChangeEvent<HTMLInputElement>) => {
    const input = ev.currentTarget
    const files = [...(input.files ?? [])]
    if (files.length === 0) return
    const storage = createBrowserSupabase().storage.from(CONTEST_BUCKET)
    const problems: string[] = []
    setState(idle)
    for (const [i, file] of files.entries()) {
      setProgress(`${files.length}장 가운데 ${i + 1}번째를 올리고 있습니다.`)
      try {
        const { blob, width, height } = await shrink(file)
        const path = `${OPEN_FOLDER}/photo/${crypto.randomUUID()}.jpg`
        const { error } = await storage.upload(path, blob, { contentType: "image/jpeg" })
        if (error) throw new Error(error.message)
        const saved = await addContestPhoto({ path, width, height, order: nextOrder + i })
        if (saved.status === "error") throw new Error(saved.message)
      } catch (err) {
        problems.push(`${file.name}: ${(err as Error).message}`)
      }
    }
    input.value = ""
    setProgress(null)
    const done = files.length - problems.length
    setState(
      problems.length
        ? { status: "error", message: `${done}장을 올렸고, ${problems.length}장은 올리지 못했습니다. ${problems.join(" / ")}` }
        : { status: "success", message: `${done}장을 올렸습니다. 확인한 뒤 공개해 주세요.` },
    )
    router.refresh()
  }

  return (
    <div className="space-y-2">
      <Label htmlFor="photo-files">사진 올리기 (여러 장 선택 가능)</Label>
      <Input id="photo-files" type="file" accept="image/*" multiple disabled={progress !== null} onChange={upload} className="bg-white" />
      {progress && (
        <p role="status" className="flex items-center gap-2 text-sm text-muted-foreground">
          <Loader2 className="size-4 animate-spin" /> {progress}
        </p>
      )}
      <FormMessage state={state} />
    </div>
  )
}

export function PhotoPublishButton({ count }: { count: number }) {
  return (
    <form
      action={publishContestPhotos}
      onSubmit={(ev) => {
        if (!window.confirm(`아직 공개하지 않은 사진 ${count}장을 안내 페이지에 공개할까요?`)) ev.preventDefault()
      }}
    >
      <Button type="submit">사진 공개하기 ({count}장)</Button>
    </form>
  )
}

export function PhotoForm({ photo }: { photo: ContestPhoto }) {
  const [state, action, pending] = useActionState<FormState, FormData>(saveContestPhoto.bind(null, photo.id), idle)
  return (
    <form onSubmit={submitWithoutReset(action)} className="space-y-2">
      <div className="flex gap-2">
        <Input name="order" type="number" defaultValue={photo.sort_order} aria-label="순서" className="w-20" />
        <Input name="caption" maxLength={100} defaultValue={photo.caption ?? ""} placeholder="예: 대상 시상 (이름은 적지 마세요)" aria-label="사진 설명" />
        <Button type="submit" variant="outline" disabled={pending}>
          저장
        </Button>
      </div>
      <FormMessage state={state} />
    </form>
  )
}

interface CasebookFormProps {
  uploaded: boolean
  published: boolean
  /** 저장소에서 사례집을 두는 폴더 */
  folder: string
  save: (path: string, size: number) => Promise<FormState>
  publish: (on: boolean) => Promise<FormState>
}

export function CasebookForm({ uploaded, published, folder, save, publish }: CasebookFormProps) {
  const router = useRouter()
  const [busy, setBusy] = useState(false)
  const [state, setState] = useState<FormState>(idle)

  const run = async (work: () => Promise<FormState>) => {
    setBusy(true)
    setState(idle)
    try {
      setState(await work())
    } catch (err) {
      setState({ status: "error", message: (err as Error).message })
    } finally {
      setBusy(false)
      router.refresh()
    }
  }

  const upload = (ev: ChangeEvent<HTMLInputElement>) => {
    const input = ev.currentTarget
    const file = input.files?.[0]
    if (!file) return
    if (uploaded && !window.confirm("지금 있는 사례집을 새 파일로 바꿀까요? 공개 중이면 공개가 취소됩니다.")) {
      input.value = ""
      return
    }
    return run(async () => {
      input.value = ""
      if (!/\.pdf$/i.test(file.name)) return { status: "error", message: "PDF 파일만 올릴 수 있습니다." }
      if (file.size > MAX_CASEBOOK) return { status: "error", message: "50MB 이하만 올릴 수 있습니다." }
      const path = `${folder}/casebook/${crypto.randomUUID()}.pdf`
      const storage = createBrowserSupabase().storage.from(CONTEST_BUCKET)
      const { error } = await storage.upload(path, file, { contentType: "application/pdf" })
      if (error) throw new Error(error.message)
      const saved = await save(path, file.size)
      if (saved.status === "error") await storage.remove([path])
      return saved
    })
  }

  return (
    <div className="space-y-3">
      <Label htmlFor="casebook-file">{uploaded ? "사례집 바꾸기" : "사례집 올리기"} (PDF, 50MB 이하)</Label>
      <Input id="casebook-file" type="file" accept="application/pdf,.pdf" disabled={busy} onChange={upload} className="bg-white" />
      <FormMessage state={state} />
      {uploaded && (
        <Button type="button" variant={published ? "outline" : "default"} disabled={busy} onClick={() => run(() => publish(!published))}>
          {busy && <Loader2 className="animate-spin" />}
          {published ? "사례집 공개 취소" : "사례집 공개하기"}
        </Button>
      )}
    </div>
  )
}

interface SpreadFormProps {
  winners: { id: string; label: string }[]
  /** 있으면 수정, 없으면 새로 등록 */
  spread?: ContestSpread
}

export function SpreadForm({ winners, spread }: SpreadFormProps) {
  const [state, action, pending] = useActionState<FormState, FormData>(saveContestSpread.bind(null, spread?.id ?? null), idle)
  return (
    <form onSubmit={submitWithoutReset(action)} className="space-y-3">
      <div className="grid gap-3 md:grid-cols-2">
        <Select name="winner" defaultValue={spread?.winner_id}>
          <SelectTrigger className="w-full bg-white" aria-label="수상작">
            <SelectValue placeholder="수상작 선택" />
          </SelectTrigger>
          <SelectContent>
            {winners.map((w) => (
              <SelectItem key={w.id} value={w.id}>
                {w.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select name="status" defaultValue={spread?.status ?? "review"}>
          <SelectTrigger className="w-full bg-white" aria-label="상태">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {Object.entries(knsu2026.spread.status).map(([value, label]) => (
              <SelectItem key={value} value={value}>
                {label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Input name="place" maxLength={100} defaultValue={spread?.place} placeholder="적용한 부서나 수업" aria-label="적용한 부서나 수업" className="bg-white" />
        <Input name="period" maxLength={50} defaultValue={spread?.period} placeholder="시기 (예: 2027년 1학기)" aria-label="시기" className="bg-white" />
      </div>
      <Textarea name="body" rows={3} maxLength={500} defaultValue={spread?.body} placeholder="무엇을 어떻게 적용했는지, 학교에서 확인한 사실만 적어 주세요." aria-label="적용 내용" className="bg-white" />
      <FormMessage state={state} />
      <Button type="submit" variant={spread ? "outline" : "default"} disabled={pending}>
        {spread ? "수정 저장" : "적용 현황 등록"}
      </Button>
    </form>
  )
}
