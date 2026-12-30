import { ArrowLeft } from "lucide-react"
import Link from "next/link"

interface ContestBackLinkProps {
  href: string
  label: string
}

/** 신청·내 신청·심사 화면에서 공모 안내로 돌아가는 링크 */
export function ContestBackLink({ href, label }: ContestBackLinkProps) {
  return (
    <Link href={href} className="mb-4 inline-flex items-center gap-1.5 py-1 text-sm font-semibold text-brand underline-offset-4 hover:underline">
      <ArrowLeft className="size-4" /> {label}
    </Link>
  )
}
