import { Suspense } from "react"
import Link from "next/link"
import { AdminLoading, AdminPageHeader } from "@/components/admin/AdminPageHeader"
import { ContestApplyForm } from "@/components/site/contest/ContestApplyForm"
import { ContestMy } from "@/components/site/contest/ContestMy"
import { ContestPreviewNotice } from "@/components/site/contest/ContestPreviewNotice"
import { knsu2026Form } from "@/content/site"
import { requireAdmin } from "@/lib/admin"
import { contestPhases } from "@/lib/contestPreview"
import { cn } from "@/lib/utils"

type SP = PageProps<"/admin/contest/preview">["searchParams"]

const BASE = "/admin/contest/preview"
const MY = `${BASE}?step=my`

/** 신청자 화면을 그대로 보여 줍니다. 관리자로 로그인하면 시작 전인 기능도 열립니다. (src/lib/contestPreview.ts) */
async function PreviewPanel({ searchParams }: { searchParams: SP }) {
  const { step } = await searchParams
  await requireAdmin()
  const { apply, submit, survey } = await contestPhases()
  const isMy = step === "my"
  const tabs = [
    { href: BASE, label: `1. ${knsu2026Form.apply.title}`, active: !isMy },
    { href: MY, label: `2. ${knsu2026Form.my.title}`, active: isMy },
  ]
  return (
    <div className="max-w-3xl">
      <nav aria-label="미리보기 단계" className="mb-4 flex flex-wrap gap-2">
        {tabs.map((t) => (
          <Link
            key={t.href}
            href={t.href}
            aria-current={t.active ? "page" : undefined}
            className={cn("rounded-lg border px-3 py-1.5 text-sm font-medium", t.active ? "border-primary bg-primary text-primary-foreground" : "bg-white text-muted-foreground")}
          >
            {t.label}
          </Link>
        ))}
      </nav>
      <ContestPreviewNotice admin />
      {isMy ? (
        <ContestMy open={apply === "open"} submit={submit} survey={survey} />
      ) : apply === "open" ? (
        <ContestApplyForm myHref={MY} />
      ) : (
        <p className="rounded-xl border bg-white py-12 text-center text-sm text-muted-foreground">{knsu2026Form.apply.after.title}</p>
      )}
    </div>
  )
}

export default function ContestPreviewPage({ searchParams }: PageProps<"/admin/contest/preview">) {
  return (
    <>
      <AdminPageHeader title="공모전 기능 미리보기" description="신청자가 쓰는 화면을 기간 전에도 그대로 써 볼 수 있습니다. 심사는 '심사·집계'에서 확인합니다." />
      <Suspense fallback={<AdminLoading />}>
        <PreviewPanel searchParams={searchParams} />
      </Suspense>
    </>
  )
}
