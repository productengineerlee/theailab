"use client"

import { useActionState } from "react"
import type { FormState } from "@/app/actions/admin"
import { setMentoringStatus } from "@/app/actions/contestAdmin"
import { Button } from "@/components/ui/button"
import type { MentoringStatus } from "@/lib/contest"

const choices = [
  { value: "selected", label: "선발" },
  { value: "declined", label: "미선발" },
  { value: "applied", label: "되돌리기" },
] as const

interface ContestMentoringButtonsProps {
  id: string
  status: MentoringStatus
  /** 선발 결과를 저장하는 서버 액션. 다른 공모전에서 쓸 때 바꿉니다. */
  save?: typeof setMentoringStatus
}

export function ContestMentoringButtons({ id, status, save = setMentoringStatus }: ContestMentoringButtonsProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {choices
        .filter((c) => c.value !== status)
        .map((c) => (
          <ChoiceButton key={c.value} id={id} save={save} {...c} />
        ))}
    </div>
  )
}

function ChoiceButton({ id, value, label, save }: { id: string; save: typeof setMentoringStatus; value: (typeof choices)[number]["value"]; label: string }) {
  const [state, action, pending] = useActionState<FormState>(save.bind(null, id, value), { status: "idle" })
  return (
    <form action={action}>
      <Button type="submit" size="sm" variant={value === "selected" ? "default" : "outline"} disabled={pending}>
        {label}
      </Button>
      {state.status === "error" && (
        <p role="alert" className="mt-1 text-xs text-destructive">
          {state.message}
        </p>
      )}
    </form>
  )
}
