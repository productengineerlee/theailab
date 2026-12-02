import { SentenceLines } from "@/components/site/SentenceLines"

interface PageHeroProps {
  eyebrow: string
  title: React.ReactNode
  description?: React.ReactNode
  children?: React.ReactNode
}

/** 하위 페이지 상단 영역 */
export function PageHero({ eyebrow, title, description, children }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-ink text-white">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_80%_at_85%_0%,oklch(0.55_0.21_272/0.45),transparent_70%)]"
      />
      <div className="relative mx-auto w-full max-w-6xl px-5 pt-32 pb-16 md:px-8 md:pt-40 md:pb-24">
        <p className="mb-4 flex items-center gap-2 text-sm font-semibold tracking-wide text-indigo-200">
          {eyebrow}
        </p>
        <h1 className="max-w-4xl text-3xl leading-tight font-bold tracking-tight text-balance md:text-5xl md:leading-tight">
          <SentenceLines>{title}</SentenceLines>
        </h1>
        {description && (
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-white/75 md:text-lg">
            <SentenceLines>{description}</SentenceLines>
          </p>
        )}
        {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
      </div>
    </section>
  )
}
