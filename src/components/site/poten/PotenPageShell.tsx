import { PotenNav, type PotenNavKey } from "@/components/site/poten/PotenNav"
import { PotenNotice } from "@/components/site/poten/PotenNotice"

interface PotenPageShellProps {
  title: string
  description: string
  /** 메뉴에 없는 화면(심사)은 비웁니다. */
  current?: PotenNavKey
  children: React.ReactNode
}

/** 신청·내 신청 화면의 공통 틀. 본문 너비는 안내 페이지(Section)와 같습니다. */
export function PotenPageShell({ title, description, current, children }: PotenPageShellProps) {
  return (
    <div className="bg-muted/40 pt-16 md:pt-18">
      <PotenNav current={current} />
      <PotenNotice />
      <div className="mx-auto w-full max-w-6xl px-5 pt-10 pb-20 md:px-8">
        <h1 className="text-2xl font-bold md:text-3xl">{title}</h1>
        <p className="mt-2 mb-8 leading-relaxed text-muted-foreground">{description}</p>
        {children}
      </div>
    </div>
  )
}
