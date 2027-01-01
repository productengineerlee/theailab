import Link from "next/link"
import { ArrowRight, School } from "lucide-react"
import { PageHero } from "@/components/site/PageHero"
import {
  bootcamp,
  bootcampPracticalVariants,
  bootcampSchools,
  getBootcampBusiness,
  getSchoolPlans,
  type BootcampSchoolKey,
} from "@/content/site"
import { subsiteHref } from "@/lib/subsites"
import { cn } from "@/lib/utils"

export type BootcampSchoolPlan = (typeof bootcampPracticalVariants)[number]

/** 학교별 구성안은 지금 실전인재형만 있습니다. 첨단인재형 안이 생기면 구성안마다 유형을 갖게 합니다. */
export const SCHOOL_PLAN_TYPE = "practical"

const planTypeName = (p: BootcampSchoolPlan) => getBootcampBusiness(p.biz).types.find((t) => t.slug === SCHOOL_PLAN_TYPE)!.name

/** 학교의 첫 구성안은 /bootcamp/{학교}, 나머지는 /bootcamp/{학교}/{사업}/{유형} */
export function schoolPlanHref(p: BootcampSchoolPlan) {
  const isFirst = getSchoolPlans(p.school)[0] === p
  return subsiteHref(`/bootcamp/${p.school}${isFirst ? "" : `/${p.biz}/${SCHOOL_PLAN_TYPE}`}`)
}

const getSchool = (key: BootcampSchoolKey) => bootcampSchools.find((s) => s.key === key)!

/** 학교 페이지 상단: 학교 이름 + 사업·유형을 한 줄에 모은 탭 */
export function BootcampSchoolTop({ current }: { current: BootcampSchoolPlan }) {
  const school = getSchool(current.school)
  const plans = getSchoolPlans(current.school)
  return (
    <>
      <PageHero
        eyebrow={bootcamp.schools.eyebrow}
        title={`${school.name}\nAI 부트캠프 제안`}
        description={`${current.dept}에 맞춘 교육 구성안입니다.`}
      />
      <nav aria-label={`${school.name} 사업과 유형`} className="sticky top-[110px] z-30 border-b bg-white md:top-[118px] lg:top-[73px]">
        {/* 높이는 BootcampBiz의 유형 탭과 같습니다(56px, md부터 64px). */}
        <div className="mx-auto flex h-14 w-full max-w-6xl items-center px-5 md:h-16 md:px-8">
          <ul className="-mb-px flex h-full gap-5 md:gap-10">
            {plans.map((p) => {
              const active = p === current
              return (
                <li key={`${p.biz}/${p.key}`}>
                  <Link
                    href={`${schoolPlanHref(p)}#type`}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "flex h-full items-center border-b-2 text-base transition-colors outline-none focus-visible:bg-brand-soft md:text-lg",
                      active
                        ? "border-brand font-bold text-foreground"
                        : "border-transparent font-medium text-muted-foreground hover:border-border hover:text-foreground",
                    )}
                  >
                    {getBootcampBusiness(p.biz).short}
                  </Link>
                </li>
              )
            })}
          </ul>
          <p className="ml-5 flex items-center border-l pl-5 md:ml-8 md:pl-8">
            <span className="rounded-full bg-brand-soft px-3 py-1 text-sm font-semibold text-brand">{planTypeName(current)}</span>
          </p>
        </div>
      </nav>
    </>
  )
}

/** 학교 고르기 카드. 학교마다 있는 사업·유형만 보여 줍니다. */
export function BootcampSchoolList() {
  return (
    <ul className="grid gap-4 md:grid-cols-3">
      {bootcampSchools.map((s) => {
        const plans = getSchoolPlans(s.key)
        const logo = bootcamp.universities.logos[s.logo]
        return (
          <li key={s.key}>
            <Link
              href={schoolPlanHref(plans[0])}
              className="group flex h-full flex-col rounded-2xl border bg-white p-6 transition hover:border-brand/50"
            >
              <span className="flex h-10 items-center">
                {logo ? (
                  // eslint-disable-next-line @next/next/no-img-element -- 크기가 제각각인 로고를 높이만 맞춰 보여 줍니다
                  <img src={logo.src} alt="" className="h-9 w-auto max-w-full object-contain" />
                ) : (
                  <School className="size-8 text-brand" aria-hidden />
                )}
              </span>
              <span className="mt-5 flex items-center justify-between gap-3 text-xl font-bold">
                {s.name}
                <ArrowRight className="size-5 shrink-0 text-brand transition group-hover:translate-x-0.5" />
              </span>
              <span className="mt-1 text-sm text-muted-foreground">{plans[0].dept}</span>
              <span className="mt-5 flex flex-wrap gap-1.5 border-t pt-5">
                {plans.map((p) => (
                  <span key={`${p.biz}/${p.key}`} className="rounded-full bg-brand-soft px-2.5 py-1 text-xs font-semibold text-brand">
                    {getBootcampBusiness(p.biz).short} · {planTypeName(p)}
                  </span>
                ))}
              </span>
            </Link>
          </li>
        )
      })}
    </ul>
  )
}
