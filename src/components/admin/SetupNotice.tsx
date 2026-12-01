import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { DatabaseZap } from "lucide-react"

/** Supabase 환경변수가 없을 때 어드민에 보여 주는 안내 */
export function SetupNotice() {
  return (
    <Alert>
      <DatabaseZap />
      <AlertTitle>Supabase 연결이 필요합니다</AlertTitle>
      <AlertDescription>
        <ol className="mt-2 list-decimal space-y-1 pl-5">
          <li>Supabase 프로젝트에서 supabase/schema.sql 을 실행합니다.</li>
          <li>.env.local 에 NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY 를 넣습니다.</li>
          <li>관리자 계정을 만들고 admins 테이블에 등록합니다. (자세한 방법은 README.md)</li>
        </ol>
        <p className="mt-3">연결 전까지 공개 페이지는 예시 데이터로 표시됩니다.</p>
      </AlertDescription>
    </Alert>
  )
}
