import { SentenceLines } from "@/components/site/SentenceLines"

interface PageHeroProps {
  /** 주최 기관 로고처럼 작은 제목 위에 두는 표시 */
  logo?: React.ReactNode
  eyebrow: string
  title: React.ReactNode
  description?: React.ReactNode
  /** 버튼. PC에서는 문구 오른쪽 아래에 두어 배너 높이를 늘리지 않습니다. */
  children?: React.ReactNode
}

/**
 * 하위 페이지 상단 영역.
 * 모든 페이지가 '작은 제목 + 제목 + 설명' 구조이고, 최소 높이를 고정해 메뉴를 옮겨도 높이가 같습니다.
 * 모바일은 최소 높이를 24rem으로 낮춰, 홈 배너보다 확실히 낮게 보이게 합니다.
 * 남는 공간은 문구 위아래로 나눠 가운데에 둡니다. (내용이 더 길어지면 그만큼만 늘어납니다.)
 */
export function PageHero({ logo, eyebrow, title, description, children }: PageHeroProps) {
  return (
    <section className="relative flex min-h-[24rem] flex-col justify-center md:min-h-[30rem] overflow-hidden bg-ink text-white">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_80%_at_85%_0%,oklch(0.55_0.21_272/0.45),transparent_70%)]"
      />
      <div className="relative mx-auto w-full max-w-6xl px-5 pt-28 pb-14 md:px-8 md:pt-32 md:pb-16 lg:flex lg:items-end lg:justify-between lg:gap-10">
        <div className="min-w-0">
          {logo && <div className="mb-6">{logo}</div>}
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
        </div>
        {children && <div className="mt-8 flex shrink-0 flex-wrap gap-3 lg:mt-0">{children}</div>}
      </div>
    </section>
  )
}
