"use client"

import { useActionState } from "react"
import { Loader2 } from "lucide-react"
import { signIn, type FormState } from "@/app/actions/admin"
import { FormMessage } from "@/components/admin/FormMessage"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

interface LoginFormProps {
  forbidden?: boolean
  /** 로그인 후 돌아갈 주소 (공개 전 잠금으로 넘어온 경우) */
  next?: string
}

export function LoginForm({ forbidden, next }: LoginFormProps) {
  const [state, action, pending] = useActionState<FormState, FormData>(
    signIn,
    forbidden ? { status: "error", message: "관리자 권한이 없는 계정입니다." } : { status: "idle" },
  )
  return (
    <form action={action} className="space-y-4">
      {next && <input type="hidden" name="next" value={next} />}
      <div className="space-y-2">
        <Label htmlFor="email">이메일</Label>
        <Input id="email" name="email" type="email" autoComplete="username" required />
      </div>
      <div className="space-y-2">
        <Label htmlFor="password">비밀번호</Label>
        <Input id="password" name="password" type="password" autoComplete="current-password" required />
      </div>
      <FormMessage state={state} />
      <Button type="submit" className="w-full" disabled={pending}>
        {pending && <Loader2 className="animate-spin" />}
        로그인
      </Button>
    </form>
  )
}
