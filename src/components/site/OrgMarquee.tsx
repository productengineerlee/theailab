import { DraftBadge } from "@/components/site/DraftBadge"
import { partnerOrgs } from "@/content/site"
import { cn } from "@/lib/utils"

/** 함께한 기관 이름이 천천히 흐르는 띠. 움직임 줄이기 설정이면 멈춘 목록으로 보입니다. */
export function OrgMarquee({ invert }: { invert?: boolean }) {
  const names = partnerOrgs.names
  return (
    <div>
      <p
        className={cn(
          "mb-4 flex items-center justify-center gap-2 text-center text-sm font-medium",
          invert ? "text-white/60" : "text-muted-foreground",
        )}
      >
        {partnerOrgs.title}
        <DraftBadge when={partnerOrgs.draft} label="공개 여부 확인" />
      </p>
      <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <ul className="flex w-max animate-[marquee_80s_linear_infinite] motion-reduce:w-full motion-reduce:animate-none motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-y-3">
          {[...names, ...names].map((n, i) => (
            <li
              key={`${n}-${i}`}
              aria-hidden={i >= names.length}
              className={cn(
                "mr-3 shrink-0 rounded-full border px-4 py-2 text-sm font-medium whitespace-nowrap",
                i >= names.length && "motion-reduce:hidden",
                invert ? "border-white/15 text-white/80" : "bg-white text-foreground/80",
              )}
            >
              {n}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
