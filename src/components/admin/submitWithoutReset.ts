import { startTransition, type FormEvent } from "react"

/**
 * React 19는 폼 액션이 끝나면 입력값을 초기화합니다.
 * 어드민 폼은 오류가 나도 입력이 남아야 하므로, 제출을 직접 처리해 초기화를 막습니다.
 */
export function submitWithoutReset(action: (fd: FormData) => void) {
  return (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    startTransition(() => action(fd))
  }
}
