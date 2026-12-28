import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { knsu2026 } from "@/content/site"
import { subsiteHref } from "@/lib/subsites"

interface ContestPageShellProps {
  title: string
  description: string
  children: React.ReactNode
}

/** 신청·내 신청 화면의 공통 틀 (좁은 한 단) */
export function ContestPageShell({ title, description, children }: ContestPageShellProps) {
  return (
    <div className="bg-muted/40 pt-16 md:pt-18">
      <div className="mx-auto w-full max-w-3xl px-5 pt-10 pb-20 md:px-8">
        <Link href={subsiteHref(`/challenge/${knsu2026.slug}`)} className="flex w-fit items-center gap-1 text-sm font-medium text-muted-foreground hover:text-foreground">
          <ArrowLeft className="size-4" /> {knsu2026.name}
        </Link>
        <h1 className="mt-3 text-2xl font-bold md:text-3xl">{title}</h1>
        <p className="mt-2 mb-8 leading-relaxed text-muted-foreground">{description}</p>
        {children}
      </div>
    </div>
  )
}
