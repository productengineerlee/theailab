"use client"

import { Button } from "@/components/ui/button"

interface ConfirmSubmitProps {
  action: () => Promise<void>
  label?: string
  confirmMessage: string
}

/** 확인 창을 띄운 뒤 서버 액션을 실행하는 삭제 버튼 */
export function ConfirmSubmit({ action, label = "삭제", confirmMessage }: ConfirmSubmitProps) {
  return (
    <form
      action={action}
      onSubmit={(e) => {
        if (!window.confirm(confirmMessage)) e.preventDefault()
      }}
    >
      <Button type="submit" variant="outline" className="text-destructive hover:text-destructive">
        {label}
      </Button>
    </form>
  )
}
