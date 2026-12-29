"use client"

import { startTransition, useActionState, useState, type FormEvent, type ReactNode } from "react"
import { ChevronDown, Download, ExternalLink, Loader2 } from "lucide-react"
import { contestJudgeAction, openJudgeFile, type JudgeState } from "@/app/actions/contestReview"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { knsu2026, knsu2026Form } from "@/content/site"
import { formatKst, formatSize, type ContestTrack } from "@/lib/contest"
import { CRITERIA, isScored, totalOf, type JudgeWork } from "@/lib/contestReview"
import { cn } from "@/lib/utils"

const t = knsu2026Form.review
const fileLabels = knsu2026Form.submit.files
const card = "rounded-2xl border bg-white p-6 md:p-8"

function Notice({ state }: { state: JudgeState }) {
  if (!state.message) return null
  const bad = state.status === "error"
  return (
    <p role={bad ? "alert" : "status"} className={cn("rounded-lg p-3 text-sm", bad ? "bg-destructive/10 text-destructive" : "bg-emerald-50 text-emerald-700")}>
      {state.message}
    </p>
  )
}

interface ContestJudgeProps {
  /** 시험 운영 중에만: 누구나 예시 작품으로 들어가 보는 코드 */
  trialCodes?: Record<ContestTrack, string>
}

/** 심사위원 화면. 접속 코드는 주소나 브라우저에 저장하지 않습니다. */
export function ContestJudge({ trialCodes }: ContestJudgeProps) {
  // 고치고 저장하지 않은 작품. 최종 제출할 때 빠뜨리지 않게 막습니다.
  const [dirty, setDirty] = useState<ReadonlySet<string>>(new Set())
  const [state, action, pending] = useActionState<JudgeState, FormData>(
    async (prev, fd) => {
      const next = await contestJudgeAction(prev, fd)
      const failed = next.status === "error" && next.entryId
      if (failed) setDirty((d) => new Set(d).add(failed))
      return next
    },
    { status: "idle" },
  )
  const { home, code = "" } = state

  const send = (extra: Record<string, string>) => (ev: FormEvent<HTMLFormElement>) => {
    ev.preventDefault()
    const fd = new FormData(ev.currentTarget)
    for (const [k, v] of Object.entries(extra)) fd.set(k, v)
    startTransition(() => action(fd))
  }

  if (!home) {
    return (
      <div className="space-y-5">
        {trialCodes && (
          <section className={cn(card, "border-amber-300")}>
            <h2 className="text-lg font-bold">{t.trial.title}</h2>
            <p className="mt-1.5 leading-relaxed text-muted-foreground">{t.trial.body}</p>
            <div className="mt-4 flex flex-wrap gap-3">
              {knsu2026.tracks.map((k) => (
                <form key={k.key} onSubmit={send({ intent: "enter", code: trialCodes[k.key] })}>
                  <Button type="submit" variant="outline" disabled={pending}>
                    {k.tag} {t.trial.enter}
                  </Button>
                </form>
              ))}
            </div>
          </section>
        )}
        <form onSubmit={send({ intent: "enter" })} className={cn(card, "space-y-5")} noValidate>
          <div className="space-y-2">
            <Label htmlFor="code">{t.code}</Label>
            <Input id="code" name="code" placeholder={t.codeHint} autoComplete="off" className="uppercase placeholder:normal-case" />
          </div>
          <Notice state={state} />
          <Button type="submit" size="lg" className="w-full" disabled={pending}>
            {pending && <Loader2 className="animate-spin" />}
            {t.enter}
          </Button>
        </form>
      </div>
    )
  }

  const track = knsu2026.tracks.find((x) => x.key === home.track)!
  const locked = !!home.submittedAt || home.finalized
  const done = home.works.filter((w) => isScored(w.score)).length

  return (
    <div className="space-y-5">
      <section className={cn(card, "flex flex-wrap items-center justify-between gap-4")}>
        <div>
          <p className="font-bold">{home.name} 심사위원</p>
          <p className="mt-0.5 text-sm text-muted-foreground">
            {track.tag} · {track.name}
            {home.pledged && ` · 채점 ${done}/${home.works.length}`}
          </p>
        </div>
        <form
          onSubmit={(ev) => {
            if (dirty.size > 0 && !window.confirm("저장하지 않은 점수가 있습니다. 나갈까요?")) return ev.preventDefault()
            setDirty(new Set())
            send({ intent: "logout" })(ev)
          }}
        >
          <Button type="submit" variant="outline" size="sm" disabled={pending}>
            {t.logout}
          </Button>
        </form>
      </section>

      {!home.pledged ? (
        <form onSubmit={send({ intent: "pledge", code })} className={cn(card, "space-y-5")}>
          <h2 className="text-xl font-bold">{t.pledgeTitle}</h2>
          <ul className="list-disc space-y-2 pl-5 leading-relaxed">
            {t.pledges.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
          <div className="flex items-center gap-3 rounded-lg border p-4">
            <Checkbox id="agree" name="agree" />
            <Label htmlFor="agree">{t.pledgeAgree}</Label>
          </div>
          <Notice state={state} />
          <Button type="submit" disabled={pending}>
            {t.pledgeSubmit}
          </Button>
        </form>
      ) : home.works.length === 0 ? (
        <p className={cn(card, "text-center text-muted-foreground")}>{t.empty}</p>
      ) : (
        <>
          {!locked && <p className="leading-relaxed text-muted-foreground">{t.guide}</p>}
          <ul className="space-y-3">
            {home.works.map((w) => (
              <li key={w.id}>
                <WorkCard
                  work={w}
                  code={code}
                  locked={locked}
                  pending={pending}
                  dirty={dirty.has(w.id)}
                  notice={state.entryId === w.id && (state.status === "error" || !dirty.has(w.id)) && <Notice state={state} />}
                  onDirty={() => setDirty((d) => (d.has(w.id) ? d : new Set(d).add(w.id)))}
                  onSave={(ev) => {
                    setDirty((d) => new Set([...d].filter((x) => x !== w.id)))
                    send({ intent: "save", code, entryId: w.id })(ev)
                  }}
                />
              </li>
            ))}
          </ul>
          <section className={cn(card, "space-y-4")}>
            {!state.entryId && <Notice state={state} />}
            {locked ? (
              <p className="font-semibold text-emerald-700">
                {t.submit} 완료{home.submittedAt && ` · ${formatKst(home.submittedAt)}`}
              </p>
            ) : (
              <form
                onSubmit={(ev) => {
                  if (!window.confirm("채점을 최종 제출할까요? 제출한 뒤에는 고칠 수 없습니다.")) return ev.preventDefault()
                  send({ intent: "submit", code })(ev)
                }}
                className="space-y-3"
              >
                <p className="text-sm leading-relaxed text-muted-foreground">{t.submitNote}</p>
                {dirty.size > 0 && <p className="text-sm font-medium text-amber-700">저장하지 않은 작품이 {dirty.size}개 있습니다. 먼저 저장해 주세요.</p>}
                <Button type="submit" size="lg" className="w-full" disabled={pending || dirty.size > 0 || done < home.works.length}>
                  {pending && <Loader2 className="animate-spin" />}
                  {t.submit} ({done}/{home.works.length})
                </Button>
              </form>
            )}
          </section>
        </>
      )}
    </div>
  )
}

interface WorkCardProps {
  work: JudgeWork
  code: string
  locked: boolean
  pending: boolean
  dirty: boolean
  notice: ReactNode
  onDirty: () => void
  onSave: (ev: FormEvent<HTMLFormElement>) => void
}

function WorkCard({ work: w, code, locked, pending, dirty, notice, onDirty, onSave }: WorkCardProps) {
  const [recused, setRecused] = useState(w.score?.recused ?? false)
  const [fileError, setFileError] = useState<string>()
  const total = totalOf(w.score)
  const status = dirty ? "저장 안 됨" : w.score?.recused ? "심사 제외" : total !== null ? `${total}점` : w.score ? "임시 저장" : "채점 전"

  const open = async (id: string, label: string) => {
    setFileError(undefined)
    const res = await openJudgeFile(code, id, label)
    if ("error" in res) setFileError(res.error)
    else window.location.assign(res.url)
  }

  return (
    <details className="group rounded-2xl border bg-white">
      <summary className="flex cursor-pointer list-none items-center gap-3 p-5 [&::-webkit-details-marker]:hidden">
        <span className="min-w-0 flex-1">
          <span className="block font-mono text-sm text-muted-foreground">{w.receiptNo}</span>
          <span className="block font-bold break-words">{w.title}</span>
        </span>
        <span
          className={cn(
            "shrink-0 rounded px-2 py-0.5 text-sm font-semibold",
            !dirty && isScored(w.score) ? "bg-emerald-50 text-emerald-700" : dirty || w.score ? "bg-amber-50 text-amber-700" : "bg-muted text-muted-foreground",
          )}
        >
          {status}
        </span>
        <ChevronDown className="size-5 shrink-0 text-muted-foreground transition-transform group-open:rotate-180" />
      </summary>
      <div className="space-y-5 border-t p-5">
        <div>
          <p className="text-sm font-medium text-brand">{w.topic}</p>
          <p className="mt-2 leading-relaxed break-words whitespace-pre-wrap">{w.summary}</p>
        </div>
        <ul className="space-y-2 text-sm font-medium">
          {w.files.map((f) => {
            const siblings = w.files.filter((x) => x.kind === f.kind)
            const label = fileLabels[f.kind].label + (siblings.length > 1 ? ` ${siblings.indexOf(f) + 1}` : "")
            return (
              <li key={f.id}>
                <button type="button" onClick={() => open(f.id, label)} className="flex items-center gap-1.5 text-left hover:text-brand">
                  <Download className="size-4 shrink-0" /> {label} ({f.ext.toUpperCase()}, {formatSize(f.size)})
                </button>
              </li>
            )
          })}
          {[
            { label: "결과물 링크", url: w.resultUrl },
            { label: "시연 영상 링크", url: w.videoUrl },
          ].map(
            ({ label, url }) =>
              url && (
                <li key={label}>
                  <a href={url} target="_blank" rel="noopener noreferrer" className="flex items-start gap-1.5 break-all hover:text-brand">
                    <ExternalLink className="mt-0.5 size-4 shrink-0" /> {label}: {url}
                  </a>
                </li>
              ),
          )}
        </ul>
        {fileError && (
          <p role="alert" className="text-sm text-destructive">
            {fileError}
          </p>
        )}

        <form onSubmit={onSave} onChange={onDirty} className="space-y-4 rounded-xl bg-muted/50 p-4" noValidate>
          <fieldset disabled={locked} className="space-y-4">
            <div className="flex items-center gap-3">
              <Checkbox
                id={`recused-${w.id}`}
                name="recused"
                checked={recused}
                disabled={locked}
                onCheckedChange={(v) => {
                  setRecused(v === true)
                  onDirty()
                }}
              />
              <Label htmlFor={`recused-${w.id}`}>{t.recuse}</Label>
            </div>
            <div className={cn("grid gap-4 sm:grid-cols-2", recused && "hidden")}>
              {CRITERIA.map((c) => (
                <div key={c.key} className="space-y-1.5">
                  <Label htmlFor={`${c.key}-${w.id}`}>
                    {c.label} ({c.max}점)
                  </Label>
                  <Input id={`${c.key}-${w.id}`} name={c.key} type="number" inputMode="numeric" min={0} max={c.max} step={1} defaultValue={w.score?.[c.key] ?? ""} className="bg-white" />
                  <p className="text-xs leading-relaxed text-muted-foreground">{c.desc}</p>
                </div>
              ))}
            </div>
            <div className="space-y-1.5">
              <Label htmlFor={`comment-${w.id}`}>{t.comment}</Label>
              <Textarea id={`comment-${w.id}`} name="comment" rows={3} maxLength={1000} defaultValue={w.score?.comment ?? ""} className="bg-white" />
            </div>
            {notice}
            {!locked && (
              <Button type="submit" disabled={pending}>
                {t.save}
              </Button>
            )}
          </fieldset>
        </form>
      </div>
    </details>
  )
}
