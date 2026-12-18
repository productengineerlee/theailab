import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { KnsuDemo } from "@/components/site/challenge/KnsuDemo"
import { knsuChallenge, knsuDemo } from "@/content/site"
import { subsiteHref } from "@/lib/subsites"

export const metadata: Metadata = {
  title: `${knsuDemo.title} · ${knsuChallenge.shortName}`,
  description: knsuDemo.description,
  robots: { index: false },
}

export default function KnsuDemoPage() {
  return (
    <div className="bg-muted/40 pt-16 md:pt-18">
      <div className="mx-auto w-full max-w-6xl px-5 pt-8 pb-6 md:px-8">
        <Link href={subsiteHref(`/challenge/${knsuChallenge.slug}`)} className="flex w-fit items-center gap-1 text-sm font-medium text-muted-foreground hover:text-foreground">
          <ArrowLeft className="size-4" /> 대회 안내로
        </Link>
        <h1 className="mt-3 text-2xl font-bold md:text-3xl">
          {knsuChallenge.name} · {knsuDemo.title}
        </h1>
        <p className="mt-2 max-w-3xl leading-relaxed text-muted-foreground">{knsuDemo.description}</p>
      </div>
      <KnsuDemo />
    </div>
  )
}
