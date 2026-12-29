import { Suspense } from "react"
import { ContestNav, type ContestNavKey } from "@/components/site/contest/ContestNav"
import { ContestTrialNotice } from "@/components/site/contest/ContestTrialNotice"

interface ContestPageShellProps {
  title: string
  description: string
  /** 메뉴에서 지금 화면. 심사위원 화면은 메뉴에 없으므로 비워 둡니다. */
  current?: ContestNavKey
  children: React.ReactNode
}

/** 신청·내 신청·심사 화면의 공통 틀. 본문 너비는 안내 페이지(Section)와 같습니다. */
export function ContestPageShell({ title, description, current, children }: ContestPageShellProps) {
  return (
    <div className="bg-muted/40 pt-16 md:pt-18">
      <ContestNav current={current} />
      <Suspense>
        <ContestTrialNotice />
      </Suspense>
      <div className="mx-auto w-full max-w-6xl px-5 pt-10 pb-20 md:px-8">
        <h1 className="text-2xl font-bold md:text-3xl">{title}</h1>
        <p className="mt-2 mb-8 leading-relaxed text-muted-foreground">{description}</p>
        {children}
      </div>
    </div>
  )
}
