import { Suspense } from "react"
import Image from "next/image"
import { LoginForm } from "@/components/admin/LoginForm"
import { SetupNotice } from "@/components/admin/SetupNotice"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { isSupabaseConfigured } from "@/lib/supabase/env"

async function LoginWithParams({ searchParams }: { searchParams: PageProps<"/admin/login">["searchParams"] }) {
  const { error, next } = await searchParams
  return <LoginForm forbidden={error === "forbidden"} next={typeof next === "string" ? next : undefined} />
}

export default function AdminLoginPage({ searchParams }: PageProps<"/admin/login">) {
  return (
    <div className="flex flex-1 items-center justify-center p-4">
      <div className="w-full max-w-md space-y-4">
        <Card>
          <CardHeader className="items-center text-center">
            <Image src="/images/theailab-logo.png" alt="The AI Lab" width={481} height={81} className="mx-auto h-6 w-auto" />
            <CardTitle className="mt-4 text-xl">관리자 로그인</CardTitle>
          </CardHeader>
          <CardContent>
            <Suspense fallback={<div className="h-56" />}>
              <LoginWithParams searchParams={searchParams} />
            </Suspense>
          </CardContent>
        </Card>
        {!isSupabaseConfigured && <SetupNotice />}
      </div>
    </div>
  )
}
