"use client"

import { useId, useState, type ChangeEvent, type FormEvent, type ReactNode } from "react"
import { FileText, Loader2, Paperclip, X } from "lucide-react"
import { preparePotenUpload } from "@/app/actions/poten"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { eduPotenForm } from "@/content/site"
import { checkContestFile, CONTEST_BUCKET, CONTEST_FILE_RULES, formatKst, formatSize } from "@/lib/contest"
import { isHttpUrl, potenFileFields, type PotenFileKind, type PotenMine } from "@/lib/poten"
import { createBrowserSupabase } from "@/lib/supabase/browser"

const t = eduPotenForm.submit

/** 화면에 담아 둔 파일. id가 있으면 이미 저장소에 올라간 파일입니다. */
interface Item {
  key: string
  kind: PotenFileKind
  name: string
  size: number
  id?: string
  file?: File
}

interface PotenSubmitProps {
  mine: PotenMine
  auth: { receipt: string; phone: string }
  open: boolean
  pending: boolean
  message: ReactNode
  onSubmit: (fd: FormData) => void
}

/** 작품 제출. 트랙마다 받는 파일이 다릅니다. 파일은 제출 버튼을 눌렀을 때 비공개 저장소로 바로 올립니다. */
export function PotenSubmit({ mine, auth, open, pending, message, onSubmit }: PotenSubmitProps) {
  const work = mine.submission
  const uid = useId()
  const [items, setItems] = useState<Item[]>(() => (work?.files ?? []).map((f) => ({ ...f, key: f.id })))
  const [problem, setProblem] = useState<string>()
  const [progress, setProgress] = useState<string>()
  const busy = pending || !!progress
  const fields = potenFileFields(mine.track)

  const done = work && (
    <p className="mt-4 rounded-xl bg-emerald-50 p-4 font-semibold break-words text-emerald-700">
      {t.done} · {formatKst(work.submittedAt)} · {work.title}
    </p>
  )

  if (!open) {
    return (
      <>
        <p className="mt-1.5 text-muted-foreground">{t.closed}</p>
        {done ?? <p className="mt-4 rounded-xl bg-muted/60 p-4 text-sm">{t.none}</p>}
        {work && (
          <ul className="mt-3 space-y-1 text-sm">
            {fields.flatMap((f) => work.files.filter((x) => x.kind === f.kind).map((x) => <li key={x.id} className="break-all">{`${f.label}: ${x.name}`}</li>))}
            {work.resultUrl && <li className="break-all">{`${t.resultUrl}: ${work.resultUrl}`}</li>}
          </ul>
        )}
      </>
    )
  }

  const add = (kind: PotenFileKind, label: string) => (ev: ChangeEvent<HTMLInputElement>) => {
    const picked = [...(ev.target.files ?? [])]
    ev.target.value = ""
    if (picked.length === 0) return
    const { count } = CONTEST_FILE_RULES[kind]
    const bad = picked.map((f) => checkContestFile(kind, f)).find(Boolean)
    // 한 개만 받는 칸은 새로 고른 파일로 바꿉니다.
    const kept = count === 1 ? items.filter((x) => x.kind !== kind) : items
    const tooMany = kept.filter((x) => x.kind === kind).length + picked.length > count
    setProblem(bad ?? (tooMany ? `${label}: ${count}개까지 낼 수 있습니다.` : undefined))
    if (bad || tooMany) return
    setItems([...kept, ...picked.map((file) => ({ key: crypto.randomUUID(), kind, name: file.name, size: file.size, file }))])
  }

  /** 파일을 올리기 전에 빠진 것을 먼저 알려 드립니다. (서버에서도 다시 확인합니다) */
  const findProblem = (fd: FormData) => {
    const value = (key: string) => String(fd.get(key) ?? "").trim()
    if (!value("workTitle")) return t.errors.title
    if (!value("summary")) return t.errors.summary
    const url = value("resultUrl")
    for (const { kind, label } of fields) {
      if (items.some((x) => x.kind === kind)) continue
      if (kind === "report") return `${label}: ${t.errors.file}`
      if (!url) return `${label}: ${t.errors.fileOrLink}`
    }
    if (url && !isHttpUrl(url)) return t.errors.url
    if (fd.get("pledge") !== "on") return t.errors.pledge
  }

  const submit = async (ev: FormEvent<HTMLFormElement>) => {
    ev.preventDefault()
    const fd = new FormData(ev.currentTarget)
    const found = findProblem(fd)
    setProblem(found)
    if (found) return

    let ready = items
    const waiting = items.filter((x) => !x.id)
    try {
      if (waiting.length > 0) {
        setProgress(`파일 올리는 중 (0/${waiting.length}) · 창을 닫지 마세요`)
        const res = await preparePotenUpload(auth.receipt, auth.phone, waiting.map(({ kind, name, size }) => ({ kind, name, size })))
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
          setProgress(`파일 올리는 중 (${i + 1}/${waiting.length}) · 창을 닫지 마세요`)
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
      {mine.fixNote !== null ? (
        <div className="mt-4 rounded-xl bg-amber-50 p-4 text-amber-950">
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
          <Label htmlFor={`${uid}-title`}>{t.workTitle} *</Label>
          <Input id={`${uid}-title`} name="workTitle" maxLength={100} defaultValue={work?.title} className="bg-white" />
        </div>
        <div className="space-y-2">
          <Label htmlFor={`${uid}-summary`}>{t.summary} *</Label>
          <Textarea id={`${uid}-summary`} name="summary" rows={3} maxLength={300} placeholder={t.summaryHint} defaultValue={work?.summary} className="bg-white" />
        </div>

        {fields.map(({ kind, label, hint }) => {
          const own = items.filter((x) => x.kind === kind)
          const { count, ext } = CONTEST_FILE_RULES[kind]
          return (
            <div key={kind} className="space-y-3">
              <div>
                <p className="text-sm font-medium">{label} *</p>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{hint}</p>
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
                    <input type="file" className="sr-only" aria-label={`${label} ${t.choose}`} multiple={count > 1} accept={ext.map((x) => `.${x}`).join(",")} disabled={busy} onChange={add(kind, label)} />
                  </label>
                </Button>
              )}
              {kind === "result" && (
                <div className="space-y-2">
                  <Label htmlFor={`${uid}-url`}>{t.resultUrl}</Label>
                  <Input id={`${uid}-url`} name="resultUrl" type="url" maxLength={500} placeholder="https://" defaultValue={work?.resultUrl ?? ""} className="bg-white" />
                  <p className="text-sm text-muted-foreground">{t.linkNote}</p>
                </div>
              )}
            </div>
          )
        })}

        <label className="flex cursor-pointer items-start gap-3 rounded-lg border bg-white p-4 text-sm">
          <input type="checkbox" name="pledge" className="mt-1 size-4 shrink-0 accent-brand" />
          <span className="leading-relaxed">{t.pledge}</span>
        </label>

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
