import { Suspense } from "react"
import { ContestBackLink } from "@/components/site/challenge/ContestBackLink"
import { ContestTrialNotice } from "@/components/site/contest/ContestTrialNotice"
import { knsu2026, knsu2026Form } from "@/content/site"
import { subsiteHref } from "@/lib/subsites"

interface ContestPageShellProps {
  title: string
  description: string
  children: React.ReactNode
}

/** 신청·내 신청·심사 화면의 공통 틀. 본문 너비는 안내 페이지(Section)와 같습니다. */
export function ContestPageShell({ title, description, children }: ContestPageShellProps) {
  return (
    <div className="bg-muted/40 pt-16 md:pt-18">
      <Suspense>
        <ContestTrialNotice />
      </Suspense>
      <div className="mx-auto w-full max-w-6xl px-5 pt-10 pb-20 md:px-8">
        <ContestBackLink href={subsiteHref(`/challenge/${knsu2026.slug}`)} label={knsu2026Form.nav.back} />
        <h1 className="text-2xl font-bold md:text-3xl">{title}</h1>
        <p className="mt-2 mb-8 leading-relaxed text-muted-foreground">{description}</p>
        {children}
      </div>
    </div>
  )
}
