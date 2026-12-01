import { DraftBadge } from "@/components/site/DraftBadge"

interface PageHeroProps {
  eyebrow: string
  title: React.ReactNode
  description?: React.ReactNode
  draft?: boolean
  children?: React.ReactNode
}

/** 하위 페이지 상단 영역 */
export function PageHero({ eyebrow, title, description, draft, children }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-ink text-white">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_80%_at_85%_0%,oklch(0.55_0.21_272/0.45),transparent_70%)]"
      />
      <div className="relative mx-auto w-full max-w-6xl px-5 pt-32 pb-16 md:px-8 md:pt-40 md:pb-24">
        <p className="mb-4 flex items-center gap-2 text-sm font-semibold tracking-wide text-indigo-200">
          {eyebrow}
          <DraftBadge when={Boolean(draft)} />
        </p>
        <h1 className="max-w-3xl text-3xl leading-tight font-bold tracking-tight md:text-5xl md:leading-tight">
          {title}
        </h1>
        {description && (
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/75 md:text-lg">
            {description}
          </p>
        )}
        {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
      </div>
    </section>
  )
}
