"use client"

import Link from "next/link"
import { startTransition, useActionState, useState, type FormEvent } from "react"
import { Loader2 } from "lucide-react"
import { potenMyAction, type PotenMyState } from "@/app/actions/poten"
import { PotenResultCard } from "@/components/site/poten/PotenResultCard"
import { PotenSubmit } from "@/components/site/poten/PotenSubmit"
import { PotenSurvey } from "@/components/site/poten/PotenSurvey"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { company, eduPoten, eduPotenForm } from "@/content/site"
import { formatKst, MENTORING_STATUS_LABEL, type ContestPhase } from "@/lib/contest"
import { potenTrack } from "@/lib/poten"
import { subsiteHref } from "@/lib/subsites"
import { cn } from "@/lib/utils"

const t = eduPotenForm.my
const f = eduPotenForm.apply.fields
const card = "rounded-2xl border bg-white p-6 md:p-8"
const formBox = "mt-5 space-y-4 rounded-xl bg-muted/50 p-4 md:p-5"

type Tab = "info" | "topic" | "mentoring" | "submit" | "survey"

interface PotenMyProps {
  /** 주제 컨설팅·멘토링 신청 기간인지 */
  open: boolean
  /** 작품 제출 기간 */
  submit: ContestPhase
  /** 공모전 만족도 조사 기간 */
  survey: ContestPhase
  /** 시험 운영 중 */
  trial: boolean
}

/** 접수번호와 연락처로 여는 신청자 화면. 두 값은 주소나 브라우저에 저장하지 않습니다. */
export function PotenMy({ open, submit, survey, trial }: PotenMyProps) {
  const [state, action, pending] = useActionState<PotenMyState, FormData>(potenMyAction, { status: "idle" })
  // 고르기 전에는 시기에 맞는 메뉴를 엽니다. (제출 기간에는 작품 제출, 발표한 뒤에는 결과가 있는 신청 내역)
  const [picked, setPicked] = useState<Tab | null>(null)
  const { mine } = state
  const tab = picked ?? (mine?.fixNote != null || (submit === "open" && !trial && !mine?.result.announced) ? "submit" : "info")

  // 실패하면 적은 내용이 남아야 하므로 직접 제출합니다. (성공하면 목록이 바뀌면서 폼을 새로 그립니다)
  const send = (extra: Record<string, string>) => (ev: FormEvent<HTMLFormElement>) => {
    ev.preventDefault()
    const fd = new FormData(ev.currentTarget)
    for (const [k, v] of Object.entries(extra)) fd.set(k, v)
    setPicked(extra.intent === "lookup" ? null : tab)
    startTransition(() => action(fd))
  }

  const message = state.message && (
    <p role={state.status === "error" ? "alert" : "status"} className={cn("mt-4 rounded-lg p-3 text-sm", state.status === "error" ? "bg-destructive/10 text-destructive" : "bg-emerald-50 text-emerald-700")}>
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
            <Label htmlFor="phone">{t.phone}</Label>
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
          <Link href={subsiteHref(`/challenge/${eduPoten.slug}/apply`)} className="font-semibold text-brand underline underline-offset-4">
            {eduPotenForm.apply.title}
          </Link>
        </p>
      </form>
    )
  }

  const auth = { receipt: state.receipt ?? "", phone: state.phone ?? "" }
  const track = potenTrack(mine.track)
  const replied = mine.topics.some((x) => x.reply)
  const surveyDone = mine.surveyed.length >= mine.members.length
  const surveyStatus = surveyDone ? eduPotenForm.survey.finished : mine.surveyed.length > 0 ? `${mine.surveyed.length}/${mine.members.length}명` : eduPotenForm.survey.status[survey]
  const tabs: { key: Tab; label: string; status?: string; done?: boolean }[] = [
    { key: "info", label: t.info, status: mine.result.announced ? eduPotenForm.result.status : undefined, done: true },
    { key: "topic", label: t.topic.title, status: mine.topics.length === 0 ? undefined : replied ? t.topic.replied : t.topic.waiting, done: replied },
    { key: "mentoring", label: t.mentoring.title, status: mine.mentoringStatus === "none" ? undefined : MENTORING_STATUS_LABEL[mine.mentoringStatus], done: mine.mentoringStatus === "selected" },
    { key: "submit", label: eduPotenForm.submit.title, status: mine.fixNote !== null ? eduPotenForm.submit.fixStatus : mine.submission ? eduPotenForm.submit.done : eduPotenForm.submit.status[submit], done: !!mine.submission && mine.fixNote === null },
    { key: "survey", label: eduPotenForm.survey.title, status: surveyStatus, done: surveyDone },
  ]

  return (
    <div className="lg:grid lg:grid-cols-[14rem_minmax(0,1fr)] lg:items-start lg:gap-8">
      <nav aria-label={t.menuTitle} className="sticky top-26 z-10 mb-5 rounded-2xl border bg-white p-2 md:top-28 lg:top-24 lg:mb-0 lg:p-3">
        <p className="hidden px-3 pt-1 pb-2 text-sm font-semibold text-muted-foreground lg:block">{t.menuTitle}</p>
        <ul className="grid grid-cols-3 gap-1 sm:grid-cols-5 lg:grid-cols-1">
          {tabs.map(({ key, label, status, done }) => (
            <li key={key}>
              <button
                type="button"
                aria-current={tab === key ? "true" : undefined}
                onClick={() => setPicked(key)}
                className={cn(
                  "flex h-full w-full cursor-pointer flex-col items-start gap-0.5 rounded-lg px-2 py-2 text-left break-keep text-sm font-semibold transition-colors lg:flex-row lg:items-center lg:justify-between lg:px-3 lg:py-2.5 lg:text-base",
                  tab === key ? "bg-brand-soft text-brand" : "hover:bg-muted",
                )}
              >
                {label}
                {status && <span className={cn("text-xs", done ? "text-emerald-700" : "text-muted-foreground")}>{status}</span>}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {/* 다른 메뉴를 봐도 적던 내용이 남게, 화면은 모두 그려 두고 고른 것만 보입니다. */}
      <div>
        {tab === "info" && mine.result.announced && <PotenResultCard award={mine.result.award} submitted={!!mine.submission} />}
        <section hidden={tab !== "info"} className={card}>
          <h2 className="mb-5 text-xl font-bold">{t.info}</h2>
          {mine.isTrial && <p className="mb-5 rounded-lg bg-amber-50 p-3 text-sm text-amber-950">{eduPotenForm.trial.applied}</p>}
          <dl className="grid gap-4 sm:grid-cols-2">
            {[
              [t.receipt, mine.receiptNo],
              [eduPotenForm.apply.trackLegend, `${track?.tag} · ${track?.name}`],
              ...(mine.teamName ? [[eduPotenForm.apply.teamName, mine.teamName]] : []),
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="text-sm text-muted-foreground">{k}</dt>
                <dd className="mt-0.5 font-semibold break-words">{v}</dd>
              </div>
            ))}
          </dl>
          <ul className="mt-5 divide-y rounded-xl border">
            {mine.members.map((m, i) => (
              <li key={m.studentNo} className="flex flex-wrap items-center gap-x-4 gap-y-1 px-4 py-3">
                {mine.teamName && <span className="w-12 text-sm text-muted-foreground">{i === 0 ? eduPotenForm.apply.leader : eduPotenForm.apply.member}</span>}
                <span className="font-semibold">{m.name}</span>
                <span className="text-sm text-muted-foreground">
                  {m.department} · {m.studentNo}
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            ※ {t.infoNote} ({company.tel}, {company.email})
          </p>
          <form onSubmit={send({ intent: "logout" })} className="mt-5">
            <Button type="submit" variant="outline" size="sm" disabled={pending}>
              {t.logout}
            </Button>
          </form>
        </section>

        <section hidden={tab !== "topic"} className={card}>
          <h2 className="text-xl font-bold">{t.topic.title}</h2>
          <p className="mt-1.5 leading-relaxed text-muted-foreground">{open ? t.topic.body : t.topic.closed}</p>
          {state.intent === "topic" && message}
          {open && mine.topics.length < 5 && (
            <form key={mine.topics.length} onSubmit={send({ intent: "topic", ...auth })} className={formBox} noValidate>
              <div className="space-y-2">
                <Label htmlFor="title">{t.topic.fields.title}</Label>
                <Input id="title" name="title" maxLength={100} className="bg-white" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="body">{t.topic.fields.body}</Label>
                <Textarea id="body" name="body" rows={5} maxLength={2000} placeholder={t.topic.fields.bodyHint} className="bg-white" />
              </div>
              <Button type="submit" disabled={pending}>
                {pending && <Loader2 className="animate-spin" />}
                {t.topic.submit}
              </Button>
            </form>
          )}
          <ul className="mt-5 space-y-3">
            {mine.topics.length === 0 && <li className="rounded-xl border border-dashed p-6 text-center text-sm text-muted-foreground">{t.topic.empty}</li>}
            {mine.topics.map((x) => (
              <li key={x.id} className="rounded-xl border p-4 md:p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-bold break-words">{x.title}</p>
                  <span className={cn("rounded px-2 py-0.5 text-xs font-semibold", x.reply ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700")}>{x.reply ? t.topic.replied : t.topic.waiting}</span>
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

        <section hidden={tab !== "mentoring"} className={card}>
          <h2 className="text-xl font-bold">{t.mentoring.title}</h2>
          <p className="mt-1.5 leading-relaxed text-muted-foreground">{t.mentoring.body}</p>
          {state.intent === "mentoring" && message}
          {mine.mentoringStatus !== "none" ? (
            <p className="mt-5 rounded-xl bg-brand-soft p-4 font-semibold text-brand">{t.mentoring.status[mine.mentoringStatus]}</p>
          ) : open ? (
            <form onSubmit={send({ intent: "mentoring", ...auth })} className={formBox} noValidate>
              <div className="space-y-2">
                <Label htmlFor="question">{t.mentoring.question}</Label>
                <Textarea id="question" name="question" rows={3} maxLength={1000} className="bg-white" />
              </div>
              <Button type="submit" disabled={pending}>
                {pending && <Loader2 className="animate-spin" />}
                {t.mentoring.submit}
              </Button>
            </form>
          ) : (
            <p className="mt-5 rounded-xl bg-muted/60 p-4 text-sm">{t.mentoring.closed}</p>
          )}
        </section>

        <section hidden={tab !== "submit"} className={card}>
          <h2 className="text-xl font-bold">{eduPotenForm.submit.title}</h2>
          {submit === "before" && mine.fixNote === null ? (
            <p className="mt-1.5 leading-relaxed text-muted-foreground">{eduPotenForm.submit.before}</p>
          ) : (
            <PotenSubmit
              key={mine.submission?.submittedAt ?? "new"}
              mine={mine}
              auth={auth}
              open={submit === "open" || mine.fixNote !== null}
              pending={pending}
              message={state.intent === "submit" && message}
              onSubmit={(fd) => {
                setPicked("submit")
                startTransition(() => action(fd))
              }}
            />
          )}
        </section>

        <section hidden={tab !== "survey"} className={card}>
          <h2 className="text-xl font-bold">{eduPotenForm.survey.title}</h2>
          <PotenSurvey mine={mine} phase={survey} pending={pending} message={state.intent === "survey" && message} failed={state.status === "error"} onSubmit={send({ intent: "survey", ...auth })} />
        </section>
      </div>
    </div>
  )
}
