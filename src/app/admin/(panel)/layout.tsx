import Image from "next/image"
import Link from "next/link"
import { ExternalLink, LogOut } from "lucide-react"
import { signOut } from "@/app/actions/admin"
import { AdminNav } from "@/components/admin/AdminNav"
import { SetupNotice } from "@/components/admin/SetupNotice"
import { Button } from "@/components/ui/button"
import { isSupabaseConfigured } from "@/lib/supabase/env"

export default function AdminPanelLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-1 flex-col md:flex-row">
      <aside className="flex flex-col gap-4 border-b bg-white p-4 md:sticky md:top-0 md:h-screen md:w-60 md:border-r md:border-b-0">
        <Link href="/admin" className="flex items-center gap-2 px-2 py-1">
          <Image src="/images/theailab-logo.png" alt="The AI Lab" width={481} height={81} className="h-5 w-auto" />
          <span className="text-xs font-semibold text-muted-foreground">관리자</span>
        </Link>
        <AdminNav />
        <div className="mt-auto hidden flex-col gap-1 md:flex">
          <Button asChild variant="ghost" size="sm" className="justify-start">
            <Link href="/" target="_blank">
              <ExternalLink /> 사이트 보기
            </Link>
          </Button>
          <form action={signOut}>
            <Button type="submit" variant="ghost" size="sm" className="w-full justify-start">
              <LogOut /> 로그아웃
            </Button>
          </form>
        </div>
      </aside>
      <div className="flex-1 p-4 md:p-8">
        <div className="mx-auto max-w-6xl">{isSupabaseConfigured ? children : <SetupNotice />}</div>
      </div>
    </div>
  )
}
