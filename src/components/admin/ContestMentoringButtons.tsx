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

export function ContestMentoringButtons({ id, status }: { id: string; status: MentoringStatus }) {
  return (
    <div className="flex flex-wrap gap-2">
      {choices
        .filter((c) => c.value !== status)
        .map((c) => (
          <ChoiceButton key={c.value} id={id} {...c} />
        ))}
    </div>
  )
}

function ChoiceButton({ id, value, label }: { id: string; value: (typeof choices)[number]["value"]; label: string }) {
  const [state, action, pending] = useActionState<FormState>(setMentoringStatus.bind(null, id, value), { status: "idle" })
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
