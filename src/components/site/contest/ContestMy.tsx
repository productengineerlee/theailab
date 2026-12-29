"use client"

import { startTransition, useActionState, type FormEvent } from "react"
import { Loader2 } from "lucide-react"
import { contestMyAction, type ContestMyState } from "@/app/actions/contest"
import { ContestResultCard } from "@/components/site/contest/ContestResultCard"
import { ContestSurvey } from "@/components/site/contest/ContestSurvey"
import { ContestSubmit } from "@/components/site/contest/ContestSubmit"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { knsu2026, knsu2026Form } from "@/content/site"
import { CONTEST_STAFF_LABEL, formatKst, type ContestPhase } from "@/lib/contest"
import { cn } from "@/lib/utils"

const t = knsu2026Form.my
const f = knsu2026Form.apply.fields
const card = "rounded-2xl border bg-white p-6 md:p-8"

/** 접수번호와 연락처로 여는 신청자 화면. 두 값은 주소나 브라우저에 저장하지 않습니다. */
export function ContestMy({ open, submit, survey }: { open: boolean; submit: ContestPhase; survey: ContestPhase }) {
  const [state, action, pending] = useActionState<ContestMyState, FormData>(contestMyAction, { status: "idle" })
  const { mine } = state

  // 실패하면 적은 내용이 남아야 하므로 직접 제출합니다. (성공하면 목록이 바뀌면서 폼을 새로 그립니다)
  const send = (extra: Record<string, string>) => (ev: FormEvent<HTMLFormElement>) => {
    ev.preventDefault()
    const fd = new FormData(ev.currentTarget)
    for (const [k, v] of Object.entries(extra)) fd.set(k, v)
    startTransition(() => action(fd))
  }

  const message = state.message && (
    <p
      role={state.status === "error" ? "alert" : "status"}
      className={cn("rounded-lg p-3 text-sm", state.status === "error" ? "bg-destructive/10 text-destructive" : "bg-emerald-50 text-emerald-700")}
    >
      {state.message}
    </p>
  )

  if (!mine) {
    return (
      <form onSubmit={send({ intent: "lookup" })} className={cn(card, "space-y-5")} noValidate>
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="receipt">{t.receipt}</Label>
            <Input id="receipt" name="receipt" placeholder={t.receiptHint} autoComplete="off" className="uppercase placeholder:normal-case" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="phone">{f.phone}</Label>
            <Input id="phone" name="phone" type="tel" placeholder={f.phoneHint} autoComplete="tel" />
          </div>
        </div>
        {message}
        <Button type="submit" size="lg" className="w-full" disabled={pending}>
          {pending && <Loader2 className="animate-spin" />}
          {pending ? t.pending : t.lookup}
        </Button>
      </form>
    )
  }

  const auth = { receipt: state.receipt ?? "", phone: state.phone ?? "" }
  const trackInfo = knsu2026.tracks.find((k) => k.key === mine.track)!
  const rows = [
    [t.receipt, mine.receiptNo],
    [knsu2026Form.apply.trackLegend, `${trackInfo.tag} · ${trackInfo.name}${mine.staffType ? ` (${CONTEST_STAFF_LABEL[mine.staffType]})` : ""}`],
    [f.name, mine.name],
    ...(mine.studentNo ? [[f.studentNo, mine.studentNo]] : []),
    [mine.track === "student" ? f.studentDept : f.staffDept, mine.department],
  ]

  // 조사 기간에는 맨 위에, 그 밖에는 맨 아래에 둡니다.
  const surveySection = (
    <ContestSurvey
      className={card}
      phase={survey}
      surveyed={mine.result?.surveyed ?? false}
      student={mine.track === "student"}
      pending={pending}
      message={state.intent === "survey" && message}
      onSubmit={send({ intent: "survey", ...auth })}
    />
  )

  return (
    <div className="space-y-5">
      {state.intent !== "submit" && state.intent !== "survey" && message}
      {mine.result?.announced && <ContestResultCard award={mine.result.award} className={card} />}
      {survey === "open" && surveySection}
      <section className={card}>
        <dl className="grid gap-4 sm:grid-cols-2">
          {rows.map(([k, v]) => (
            <div key={k}>
              <dt className="text-sm text-muted-foreground">{k}</dt>
              <dd className="mt-0.5 font-semibold">{v}</dd>
            </div>
          ))}
        </dl>
        <form onSubmit={send({ intent: "logout" })} className="mt-5">
          <Button type="submit" variant="outline" size="sm" disabled={pending}>
            {t.logout}
          </Button>
        </form>
      </section>

      <section className={card}>
        <h2 className="text-xl font-bold">{t.topicTitle}</h2>
        <p className="mt-1.5 leading-relaxed text-muted-foreground">{open ? t.topicBody : t.topicClosed}</p>
        {open && mine.topics.length < 5 && (
          <form key={mine.topics.length} onSubmit={send({ intent: "topic", ...auth })} className="mt-5 space-y-4 rounded-xl bg-muted/50 p-4 md:p-5" noValidate>
            <div className="space-y-2">
              <Label htmlFor="title">{t.topicFields.title}</Label>
              <Input id="title" name="title" maxLength={100} className="bg-white" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="body">{t.topicFields.body}</Label>
              <Textarea id="body" name="body" rows={5} maxLength={2000} placeholder={t.topicFields.bodyHint} className="bg-white" />
            </div>
            <Button type="submit" disabled={pending}>
              {pending && <Loader2 className="animate-spin" />}
              {t.topicSubmit}
            </Button>
          </form>
        )}
        <ul className="mt-5 space-y-3">
          {mine.topics.length === 0 && <li className="rounded-xl border border-dashed p-6 text-center text-sm text-muted-foreground">{t.topicEmpty}</li>}
          {mine.topics.map((x) => (
            <li key={x.id} className="rounded-xl border p-4 md:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-bold break-words">{x.title}</p>
                <span className={cn("rounded px-2 py-0.5 text-xs font-semibold", x.reply ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700")}>
                  {x.reply ? t.topicReplied : t.topicWaiting}
                </span>
              </div>
              <p className="mt-2 leading-relaxed break-words whitespace-pre-wrap text-muted-foreground">{x.body}</p>
              {x.reply && (
                <div className="mt-4 rounded-lg bg-brand-soft p-4">
                  <p className="text-sm font-semibold text-brand">
                    {x.repliedBy}
                    {x.repliedAt && ` · ${formatKst(x.repliedAt)}`}
                  </p>
                  <p className="mt-1.5 leading-relaxed break-words whitespace-pre-wrap">{x.reply}</p>
                </div>
              )}
            </li>
          ))}
        </ul>
      </section>

      <section className={card}>
        <h2 className="text-xl font-bold">{t.liveTitle}</h2>
        <p className="mt-1.5 leading-relaxed text-muted-foreground">{t.liveBody}</p>
        {mine.mentoringStatus !== "none" ? (
          <p className="mt-5 rounded-xl bg-brand-soft p-4 font-semibold text-brand">{t.liveStatus[mine.mentoringStatus]}</p>
        ) : open ? (
          <form onSubmit={send({ intent: "mentoring", ...auth })} className="mt-5 space-y-4 rounded-xl bg-muted/50 p-4 md:p-5" noValidate>
            <div className="space-y-2">
              <Label htmlFor="question">{t.liveQuestion}</Label>
              <Textarea id="question" name="question" rows={3} maxLength={1000} className="bg-white" />
            </div>
            <Button type="submit" disabled={pending}>
              {pending && <Loader2 className="animate-spin" />}
              {t.liveSubmit}
            </Button>
          </form>
        ) : (
          <p className="mt-5 rounded-xl bg-muted/60 p-4 text-sm">{t.liveClosed}</p>
        )}
      </section>

      <section className={cn(card, submit === "before" && "border-dashed")}>
        <h2 className="text-xl font-bold">{t.submitTitle}</h2>
        {submit === "before" ? (
          <p className="mt-1.5 leading-relaxed text-muted-foreground">{t.submitBody}</p>
        ) : (
          <ContestSubmit
            key={mine.submission?.submittedAt ?? "new"}
            mine={mine}
            auth={auth}
            open={submit === "open" || mine.fixNote != null}
            pending={pending}
            message={state.intent === "submit" && message}
            onSubmit={(fd) => startTransition(() => action(fd))}
          />
        )}
      </section>
      {survey !== "open" && surveySection}
    </div>
  )
}
