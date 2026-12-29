"use client"

import { startTransition, useActionState, type FormEvent } from "react"
import Link from "next/link"
import { FileUp, ListChecks, Loader2, MessageSquareText, Video, type LucideIcon } from "lucide-react"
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
import { subsiteHref } from "@/lib/subsites"
import { cn } from "@/lib/utils"

const t = knsu2026Form.my
const f = knsu2026Form.apply.fields
const card = "scroll-mt-44 rounded-2xl border bg-white p-6 md:p-8 lg:scroll-mt-24"
const guideIcon: Record<string, LucideIcon> = { topic: MessageSquareText, live: Video, submit: FileUp, survey: ListChecks }

interface ContestMyProps {
  open: boolean
  submit: ContestPhase
  survey: ContestPhase
  /** 시험 운영 중 */
  trial: boolean
}

/** 접수번호와 연락처로 여는 신청자 화면. 두 값은 주소나 브라우저에 저장하지 않습니다. */
export function ContestMy({ open, submit, survey, trial }: ContestMyProps) {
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
      <div className="space-y-10">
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
          <p className="text-center text-sm text-muted-foreground">
            {t.noReceipt}{" "}
            <Link href={subsiteHref(`/challenge/${knsu2026.slug}/apply`)} className="font-semibold text-brand underline underline-offset-4">
              {knsu2026Form.apply.title}
            </Link>
          </p>
        </form>
        <section aria-labelledby="my-guide">
          <h2 id="my-guide" className="text-lg font-bold">
            {t.guideTitle}
          </h2>
          <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {t.guide.map((g) => {
              const Icon = guideIcon[g.key]
              return (
                <li key={g.key} className="rounded-2xl border bg-white p-5">
                  <Icon className="size-6 text-brand" />
                  <p className="mt-3 font-bold">{g.label}</p>
                  <p className="mt-1 text-sm font-medium text-brand">{g.period}</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{g.body}</p>
                </li>
              )
            })}
          </ul>
        </section>
      </div>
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

  // 조사 기간에는 맨 위에, 그 밖에는 맨 아래에 둡니다. (시험 운영 중에는 모두 열려 있어 원래 순서를 지킵니다)
  const surveyFirst = survey === "open" && !trial
  const guideLinks = t.guide.map((g) => ({ id: g.key, label: g.label }))
  const menu = [...(surveyFirst ? [guideLinks[3]] : []), { id: "info", label: t.info }, ...(surveyFirst ? guideLinks.slice(0, 3) : guideLinks)]
  const surveySection = (
    <ContestSurvey
      id="survey"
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
    <div className="lg:grid lg:grid-cols-[13rem_minmax(0,1fr)] lg:items-start lg:gap-8">
      <nav aria-label={t.menuTitle} className="sticky top-26 z-10 mb-5 rounded-2xl border bg-white p-2 md:top-28 lg:top-24 lg:mb-0 lg:p-3">
        <p className="hidden px-3 pt-1 pb-2 text-sm font-semibold text-muted-foreground lg:block">{t.menuTitle}</p>
        <ul className="flex gap-1 overflow-x-auto [scrollbar-width:none] lg:flex-col">
          {menu.map((x) => (
            <li key={x.id} className="shrink-0">
              <a href={`#${x.id}`} className="block rounded-lg px-3 py-2 text-sm font-semibold hover:bg-brand-soft hover:text-brand lg:text-base">
                {x.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <div className="space-y-5">
        {state.intent !== "submit" && state.intent !== "survey" && message}
        {mine.result?.announced && <ContestResultCard award={mine.result.award} className={card} />}
        {surveyFirst && surveySection}
        <section id="info" className={card}>
          <h2 className="mb-5 text-xl font-bold">{t.info}</h2>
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

        <section id="topic" className={card}>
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

        <section id="live" className={card}>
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

        <section id="submit" className={cn(card, submit === "before" && "border-dashed")}>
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
        {!surveyFirst && surveySection}
      </div>
    </div>
  )
}
