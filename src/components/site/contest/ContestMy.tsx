"use client"

import { startTransition, useActionState, useRef, useState, type FormEvent } from "react"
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
import { CONTEST_STAFF_LABEL, formatKst, type ContestMine, type ContestPhase } from "@/lib/contest"
import { subsiteHref } from "@/lib/subsites"
import { cn } from "@/lib/utils"

const t = knsu2026Form.my
const f = knsu2026Form.apply.fields
const card = "rounded-2xl border bg-white p-6 md:p-8"
const guideIcon: Record<string, LucideIcon> = { topic: MessageSquareText, live: Video, submit: FileUp, survey: ListChecks }

type Tab = "info" | "topic" | "live" | "submit" | "survey"
const tabs: { key: Tab; label: string }[] = [{ key: "info", label: t.info }, ...t.guide.map((g) => ({ key: g.key as Tab, label: g.label }))]

/** 메뉴 옆에 보이는 상태. 색은 끝난 일(done), 지금 할 일(todo), 그 밖(none)으로 나눕니다. */
interface TabStatus {
  text: string
  tone: "done" | "todo" | "none"
}

function tabStatus(mine: ContestMine, { open, submit, survey }: Omit<ContestMyProps, "trial">): Record<Tab, TabStatus | null> {
  const s = t.status
  const replied = mine.topics.some((x) => x.reply)
  return {
    info: mine.result?.announced ? { text: s.announced, tone: "done" } : null,
    topic: replied
      ? { text: s.replied, tone: "done" }
      : mine.topics.length > 0
        ? { text: s.waiting, tone: "none" }
        : open
          ? null
          : { text: s.closed, tone: "none" },
    live: mine.mentoringStatus !== "none" ? { text: s.live[mine.mentoringStatus], tone: mine.mentoringStatus === "declined" ? "none" : "done" } : open ? null : { text: s.closed, tone: "none" },
    submit:
      mine.fixNote != null
        ? { text: s.fix, tone: "todo" }
        : mine.submission
          ? { text: s.submitted, tone: "done" }
          : { text: s.submit[submit], tone: submit === "open" ? "todo" : "none" },
    survey: mine.result?.surveyed ? { text: s.surveyed, tone: "done" } : { text: s.survey[survey], tone: survey === "open" ? "todo" : "none" },
  }
}

/** 조회했을 때 처음 여는 메뉴: 보완 요청 → 결과 발표 → 조사 기간 → 제출 기간 → 신청 내역 */
function firstTab(mine: ContestMine, { submit, survey, trial }: ContestMyProps): Tab {
  if (mine.fixNote != null) return "submit"
  if (trial || mine.result?.announced) return "info"
  if (survey === "open" && !mine.result?.surveyed) return "survey"
  return submit === "open" ? "submit" : "info"
}

interface ContestMyProps {
  open: boolean
  submit: ContestPhase
  survey: ContestPhase
  /** 시험 운영 중 */
  trial: boolean
}

/** 접수번호와 연락처로 여는 신청자 화면. 두 값은 주소나 브라우저에 저장하지 않습니다. */
export function ContestMy(props: ContestMyProps) {
  const { open, submit, survey } = props
  const [state, action, pending] = useActionState<ContestMyState, FormData>(contestMyAction, { status: "idle" })
  const { mine } = state
  // 고르기 전에는 시기에 맞는 메뉴를 엽니다. 다른 메뉴를 봐도 적던 내용이 남게, 화면은 모두 그려 두고 고른 것만 보입니다.
  const [picked, setPicked] = useState<Tab | null>(null)
  const top = useRef<HTMLDivElement>(null)
  const tab = picked ?? (mine ? firstTab(mine, props) : "info")
  const pick = (key: Tab, button: HTMLElement) => {
    setPicked(key)
    // 긴 화면을 내려 본 상태에서 바꾸면 새 화면의 처음부터 보이게 합니다. (부드러운 이동 두 개가 겹치면 하나가 취소되어 바로 옮깁니다)
    if (top.current && top.current.getBoundingClientRect().top < 0) top.current.scrollIntoView({ block: "start", behavior: "instant" })
    // 휴대폰에서는 고른 메뉴가 가로 목록 가운데에 오게 합니다.
    const list = button.closest("ul")
    list?.scrollTo({ left: button.offsetLeft - (list.clientWidth - button.offsetWidth) / 2 })
  }

  // 실패하면 적은 내용이 남아야 하므로 직접 제출합니다. (성공하면 목록이 바뀌면서 폼을 새로 그립니다)
  const send = (extra: Record<string, string>) => (ev: FormEvent<HTMLFormElement>) => {
    ev.preventDefault()
    const fd = new FormData(ev.currentTarget)
    for (const [k, v] of Object.entries(extra)) fd.set(k, v)
    // 저장한 뒤 상태가 바뀌어도 보던 메뉴에 머뭅니다. 새로 조회할 때만 처음 메뉴로 돌아갑니다.
    setPicked(extra.intent === "lookup" ? null : tab)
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

  const status = tabStatus(mine, props)

  return (
    <div ref={top} className="scroll-mt-30 lg:grid lg:scroll-mt-24 lg:grid-cols-[14rem_minmax(0,1fr)] lg:items-start lg:gap-8">
      <nav aria-label={t.menuTitle} className="sticky top-26 z-10 mb-5 rounded-2xl border bg-white p-2 md:top-28 lg:top-24 lg:mb-0 lg:p-3">
        <p className="hidden px-3 pt-1 pb-2 text-sm font-semibold text-muted-foreground lg:block">{t.menuTitle}</p>
        <ul className="flex gap-1 overflow-x-auto [scrollbar-width:none] lg:flex-col">
          {tabs.map(({ key, label }) => (
            <li key={key} className="shrink-0">
              <button
                type="button"
                aria-current={tab === key ? "true" : undefined}
                onClick={(ev) => pick(key, ev.currentTarget)}
                className={cn(
                  "flex h-full w-full cursor-pointer flex-col items-start gap-0.5 rounded-lg px-3 py-2 text-left text-sm font-semibold transition-colors lg:flex-row lg:items-center lg:justify-between lg:gap-2 lg:py-2.5 lg:text-base",
                  tab === key ? "bg-brand-soft text-brand" : "hover:bg-muted",
                )}
              >
                {label}
                {status[key] && (
                  <span className={cn("text-xs font-semibold", status[key].tone === "done" ? "text-emerald-700" : status[key].tone === "todo" ? "text-amber-700" : "text-muted-foreground")}>{status[key].text}</span>
                )}
              </button>
            </li>
          ))}
        </ul>
      </nav>
      <div>
        <div hidden={tab !== "info"} className="space-y-5">
          {mine.result?.announced && <ContestResultCard award={mine.result.award} className={card} />}
          <section className={card}>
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
        </div>

        <section hidden={tab !== "topic"} className={card}>
          <h2 className="text-xl font-bold">{t.topicTitle}</h2>
          <p className="mt-1.5 leading-relaxed text-muted-foreground">{open ? t.topicBody : t.topicClosed}</p>
          {state.intent === "topic" && message && <div className="mt-4">{message}</div>}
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

        <section hidden={tab !== "live"} className={card}>
          <h2 className="text-xl font-bold">{t.liveTitle}</h2>
          <p className="mt-1.5 leading-relaxed text-muted-foreground">{t.liveBody}</p>
          {state.intent === "mentoring" && message && <div className="mt-4">{message}</div>}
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

        <section hidden={tab !== "submit"} className={cn(card, submit === "before" && "border-dashed")}>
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
              onSubmit={(fd) => {
                setPicked("submit")
                startTransition(() => action(fd))
              }}
            />
          )}
        </section>
        <ContestSurvey
          hidden={tab !== "survey"}
          className={card}
          phase={survey}
          surveyed={mine.result?.surveyed ?? false}
          student={mine.track === "student"}
          pending={pending}
          message={state.intent === "survey" && message}
          onSubmit={send({ intent: "survey", ...auth })}
        />
      </div>
    </div>
  )
}
