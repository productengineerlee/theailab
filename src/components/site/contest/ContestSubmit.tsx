"use client"

import { useId, useState, type ChangeEvent, type FormEvent, type ReactNode } from "react"
import { FileText, Loader2, Paperclip, X } from "lucide-react"
import { prepareContestUpload } from "@/app/actions/contest"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { knsu2026Form } from "@/content/site"
import { checkContestFile, CONTEST_BUCKET, CONTEST_FILE_RULES, contestTopicsFor, formatKst, formatSize, type ContestFileKind, type ContestMine } from "@/lib/contest"
import { createBrowserSupabase } from "@/lib/supabase/browser"

const t = knsu2026Form.submit
const kinds: ContestFileKind[] = ["report", "result", "extra"]

/** 화면에 담아 둔 파일. id가 있으면 이미 저장소에 올라간 파일입니다. */
interface Item {
  key: string
  kind: ContestFileKind
  name: string
  size: number
  id?: string
  file?: File
}

interface ContestSubmitProps {
  mine: ContestMine
  auth: { receipt: string; phone: string }
  open: boolean
  pending: boolean
  message: ReactNode
  onSubmit: (fd: FormData) => void
}

/** 작품 제출. 파일은 제출 버튼을 눌렀을 때 비공개 저장소로 바로 올립니다. */
export function ContestSubmit({ mine, auth, open, pending, message, onSubmit }: ContestSubmitProps) {
  const work = mine.submission
  const uid = useId()
  const [items, setItems] = useState<Item[]>(() => (work?.files ?? []).map((f) => ({ ...f, key: f.id })))
  const [problem, setProblem] = useState<string>()
  const [progress, setProgress] = useState<string>()
  const busy = pending || !!progress

  const done = work && (
    <p className="mt-4 rounded-xl bg-emerald-50 p-4 font-semibold break-words text-emerald-700">
      {t.done} · {formatKst(work.submittedAt)} · {work.title}
    </p>
  )

  if (!open) {
    return (
      <div className="mt-1.5">
        <p className="text-muted-foreground">{t.closed}</p>
        {done ?? <p className="mt-4 rounded-xl bg-muted/60 p-4 text-sm">{t.none}</p>}
        <ul className="mt-3 space-y-1 text-sm">
          {items.map((x) => (
            <li key={x.key} className="break-all">
              {t.files[x.kind].label}: {x.name}
            </li>
          ))}
        </ul>
      </div>
    )
  }

  const add = (kind: ContestFileKind) => (ev: ChangeEvent<HTMLInputElement>) => {
    const picked = [...(ev.target.files ?? [])]
    ev.target.value = ""
    if (picked.length === 0) return
    const { count } = CONTEST_FILE_RULES[kind]
    const bad = picked.map((f) => checkContestFile(kind, f)).find(Boolean)
    // 한 개만 받는 칸은 새로 고른 파일로 바꿉니다.
    const kept = count === 1 ? items.filter((x) => x.kind !== kind) : items
    const tooMany = kept.filter((x) => x.kind === kind).length + picked.length > count
    setProblem(bad ?? (tooMany ? `${t.files[kind].label}: ${count}개까지 낼 수 있습니다.` : undefined))
    if (bad || tooMany) return
    setItems([...kept, ...picked.map((file) => ({ key: crypto.randomUUID(), kind, name: file.name, size: file.size, file }))])
  }

  const submit = async (ev: FormEvent<HTMLFormElement>) => {
    ev.preventDefault()
    const fd = new FormData(ev.currentTarget)
    const has = (key: string) => String(fd.get(key) ?? "").trim()
    // 파일을 올리기 전에 빠진 것을 먼저 알려 드립니다. (서버에서도 다시 확인합니다)
    const missing = !has("workTitle")
      ? "작품 제목을 입력해 주세요."
      : !has("topic")
        ? "응모 주제를 선택해 주세요."
        : !has("summary")
          ? "작품 소개를 입력해 주세요."
          : !items.some((x) => x.kind === "report")
            ? "AI 활용 사례 보고서를 올려 주세요."
            : !items.some((x) => x.kind === "result") && !has("resultUrl")
              ? "결과물은 파일이나 링크 가운데 하나를 꼭 내 주세요."
              : [has("resultUrl"), has("videoUrl")].some((u) => u && !/^https?:\/\//.test(u))
                ? "링크는 https://로 시작하는 전체 주소를 입력해 주세요."
                : fd.get("pledge") !== "on"
                  ? "제출 전 확인 사항에 동의해 주세요."
                  : undefined
    setProblem(missing)
    if (missing) return

    let ready = items
    const waiting = items.filter((x) => !x.id)
    try {
      if (waiting.length > 0) {
        setProgress(`파일 올리는 중 (0/${waiting.length}) · 큰 파일은 몇 분 걸릴 수 있으니 창을 닫지 마세요`)
        const res = await prepareContestUpload(auth.receipt, auth.phone, waiting.map(({ kind, name, size }) => ({ kind, name, size })))
        if ("error" in res) throw new Error(res.error)
        const storage = createBrowserSupabase().storage.from(CONTEST_BUCKET)
        for (const [i, x] of waiting.entries()) {
          const slot = res.slots[i]
          const type = "application/octet-stream"
          const { error } = await storage.upload(slot.path, x.file!.slice(0, x.size, type), { contentType: type })
          if (error) throw new Error(`파일을 올리지 못했습니다: ${x.name}. 다시 제출해 주세요.`)
          // 올라간 파일은 표시해 두어, 중간에 끊겨도 다시 올리지 않습니다.
          ready = ready.map((r) => (r.key === x.key ? { ...r, id: slot.id } : r))
          setItems(ready)
          setProgress(`파일 올리는 중 (${i + 1}/${waiting.length})`)
        }
      }
      fd.set("intent", "submit")
      fd.set("receipt", auth.receipt)
      fd.set("phone", auth.phone)
      for (const x of ready) fd.append("fileId", x.id!)
      onSubmit(fd)
    } catch (err) {
      setProblem((err as Error).message)
    } finally {
      setProgress(undefined)
    }
  }

  return (
    <>
      {mine.fixNote != null ? (
        <div className="mt-4 rounded-xl bg-amber-50 p-4 text-amber-900">
          <p className="font-bold">{t.fixTitle}</p>
          <p className="mt-1 leading-relaxed">{t.fix}</p>
          <p className="mt-2 leading-relaxed break-words whitespace-pre-wrap">{mine.fixNote}</p>
        </div>
      ) : (
        <p className="mt-1.5 leading-relaxed text-muted-foreground">{t.open}</p>
      )}
      <p className="mt-3 leading-relaxed font-medium">{t.anonymous}</p>
      {done}
      <form onSubmit={submit} className="mt-5 space-y-6 rounded-xl bg-muted/50 p-4 md:p-5" noValidate aria-busy={busy}>
        <div className="space-y-2">
          <Label htmlFor={`${uid}-title`}>{t.title} *</Label>
          <Input id={`${uid}-title`} name="workTitle" maxLength={100} defaultValue={work?.title} className="bg-white" />
        </div>
        <div className="space-y-2">
          <Label htmlFor={`${uid}-topic`}>{t.topic} *</Label>
          <Select name="topic" defaultValue={work?.topic}>
            <SelectTrigger id={`${uid}-topic`} className="w-full bg-white">
              <SelectValue placeholder={t.topicHint} />
            </SelectTrigger>
            <SelectContent>
              {contestTopicsFor(mine.track, mine.staffType).map((x) => (
                <SelectItem key={x} value={x}>
                  {x}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor={`${uid}-summary`}>{t.summary} *</Label>
          <Textarea id={`${uid}-summary`} name="summary" rows={3} maxLength={300} placeholder={t.summaryHint} defaultValue={work?.summary} className="bg-white" />
        </div>

        {kinds.map((kind) => {
          const own = items.filter((x) => x.kind === kind)
          const { count, ext } = CONTEST_FILE_RULES[kind]
          const f = t.files[kind]
          return (
            <div key={kind} className="space-y-3">
              <div>
                <p className="text-sm font-medium">
                  {f.label} {f.required && "*"}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{f.hint}</p>
              </div>
              {own.length > 0 && (
                <ul className="space-y-2">
                  {own.map((x) => (
                    <li key={x.key} className="flex items-center gap-2 rounded-lg border bg-white py-1.5 pr-1.5 pl-3 text-sm">
                      <FileText className="size-4 shrink-0 text-brand" />
                      <span className="min-w-0 flex-1 break-all">{x.name}</span>
                      <span className="shrink-0 text-muted-foreground">{formatSize(x.size)}</span>
                      <Button type="button" variant="ghost" size="icon" disabled={busy} aria-label={`${x.name} ${t.remove}`} onClick={() => setItems(items.filter((y) => y.key !== x.key))}>
                        <X />
                      </Button>
                    </li>
                  ))}
                </ul>
              )}
              {(count === 1 || own.length < count) && (
                <Button asChild variant="outline" size="sm" className="focus-within:ring-2 focus-within:ring-ring">
                  <label className="cursor-pointer">
                    <Paperclip /> {t.choose}
                    <input type="file" className="sr-only" aria-label={`${f.label} ${t.choose}`} multiple={count > 1} accept={ext.map((x) => `.${x}`).join(",")} disabled={busy} onChange={add(kind)} />
                  </label>
                </Button>
              )}
              {kind === "result" && (
                <div className="space-y-2">
                  <Label htmlFor={`${uid}-result`}>{t.resultUrl}</Label>
                  <Input id={`${uid}-result`} name="resultUrl" type="url" maxLength={500} placeholder={t.urlHint} defaultValue={work?.resultUrl ?? ""} className="bg-white" />
                </div>
              )}
            </div>
          )
        })}

        <div className="space-y-2">
          <Label htmlFor={`${uid}-video`}>{t.videoUrl}</Label>
          <Input id={`${uid}-video`} name="videoUrl" type="url" maxLength={500} placeholder={t.urlHint} defaultValue={work?.videoUrl ?? ""} className="bg-white" />
          <p className="text-sm text-muted-foreground">{t.linkNote}</p>
        </div>

        <div className="flex items-start gap-3 rounded-lg border bg-white p-4">
          <Checkbox id={`${uid}-pledge`} name="pledge" className="mt-0.5" />
          <Label htmlFor={`${uid}-pledge`} className="leading-relaxed">
            {t.pledge}
          </Label>
        </div>

        {problem ? (
          <p role="alert" className="rounded-lg bg-destructive/10 p-3 text-sm text-destructive">
            {problem}
          </p>
        ) : (
          !busy && message
        )}
        <Button type="submit" size="lg" className="w-full" disabled={busy}>
          {busy && <Loader2 className="animate-spin" />}
          {progress ?? (pending ? t.pending : work ? t.resubmit : t.submit)}
        </Button>
      </form>
    </>
  )
}
