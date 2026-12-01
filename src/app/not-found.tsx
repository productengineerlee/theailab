import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function NotFound() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center px-5 py-32 text-center">
      <p className="text-sm font-semibold text-brand">404</p>
      <h1 className="mt-2 text-3xl font-bold">페이지를 찾을 수 없습니다</h1>
      <p className="mt-3 text-muted-foreground">주소가 바뀌었거나 삭제된 페이지입니다.</p>
      <Button asChild className="mt-8">
        <Link href="/">홈으로</Link>
      </Button>
    </div>
  )
}
