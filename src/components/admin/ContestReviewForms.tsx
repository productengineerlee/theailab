"use client"

import { startTransition, useActionState } from "react"
import type { FormState } from "@/app/actions/admin"
import { FormMessage } from "@/components/admin/FormMessage"
import { submitWithoutReset } from "@/components/admin/submitWithoutReset"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"

/** 저장하는 서버 액션은 공모전마다 달라서 화면에서 넘겨받습니다. */
type SaveAction = (prev: FormState, fd: FormData) => Promise<FormState>

const idle: FormState = { status: "idle" }

export function JudgeAddForm({ track, save }: { track: string; save: SaveAction }) {
  const [state, action, pending] = useActionState<FormState, FormData>(save, idle)
  return (
    <form action={action} className="space-y-3 rounded-lg bg-muted/50 p-4">
      <input type="hidden" name="track" value={track} />
      <div className="flex flex-col gap-3 md:flex-row md:items-center">
        <Input name="name" maxLength={50} placeholder="심사위원 이름" aria-label="심사위원 이름" className="bg-white md:w-40" />
        <Input name="affiliation" maxLength={100} placeholder="소속 (선택)" aria-label="심사위원 소속" className="bg-white" />
        <div className="flex shrink-0 items-center gap-2">
          <Checkbox id={`external-${track}`} name="external" />
          <Label htmlFor={`external-${track}`}>외부 위원</Label>
        </div>
        <Button type="submit" variant="outline" disabled={pending}>
          위원 등록
        </Button>
      </div>
      <FormMessage state={state} />
    </form>
  )
}

interface AwardSelectProps {
  save: SaveAction
  award: string | null
  grades: string[]
  disabled: boolean
}

/** 고르면 바로 저장합니다. */
export function AwardSelect({ save, award, grades, disabled }: AwardSelectProps) {
  const [state, action, pending] = useActionState<FormState, FormData>(save, idle)
  return (
    <div>
      <Select
        value={award ?? "none"}
        disabled={disabled || pending}
        onValueChange={(v) => {
          const fd = new FormData()
          fd.set("award", v)
          startTransition(() => action(fd))
        }}
      >
        <SelectTrigger className="w-32 bg-white" aria-label="시상 등급">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="none">본상 없음</SelectItem>
          {grades.map((g) => (
            <SelectItem key={g} value={g}>
              {g}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      {state.status === "error" && (
        <p role="alert" className="mt-1 text-xs whitespace-normal text-destructive">
          {state.message}
        </p>
      )}
    </div>
  )
}

export function AwardFillButton({ fill, disabled }: { fill: () => Promise<FormState>; disabled: boolean }) {
  const [state, action, pending] = useActionState<FormState>(fill, idle)
  return (
    <form action={action} className="space-y-2">
      <Button type="submit" size="sm" variant="outline" disabled={disabled || pending}>
        순위대로 등급 채우기
      </Button>
      <FormMessage state={state} />
    </form>
  )
}

interface AnnounceFormProps {
  /** true면 발표, false면 발표 취소 */
  save: (on: boolean) => Promise<FormState>
  finalized: boolean
  announced: boolean
  /** 시험 심사이면 안내 페이지에 공개하지 않습니다. */
  trial?: boolean
}

export function AnnounceForm({ save, finalized, announced, trial = false }: AnnounceFormProps) {
  const [state, action, pending] = useActionState<FormState>(save.bind(null, !announced), idle)
  return (
    <form
      action={action}
      onSubmit={(ev) => {
        const question = announced
          ? "발표를 취소할까요? 공개된 결과가 바로 내려갑니다."
          : trial
            ? "시험 발표할까요? 결과가 시험 신청의 '내 신청 확인'에만 보입니다."
            : "결과를 발표할까요? 수상 명단이 바로 공개됩니다."
        if (!window.confirm(question)) ev.preventDefault()
      }}
      className="space-y-3"
    >
      <FormMessage state={state} />
      <Button type="submit" variant={announced ? "outline" : "default"} disabled={pending || !finalized}>
        {announced ? "발표 취소" : "결과 발표하기"}
      </Button>
      {!finalized && <p className="text-sm text-muted-foreground">심사를 확정한 뒤에 발표할 수 있습니다.</p>}
    </form>
  )
}

export function FinalizeForm({ note, finalized, save }: { note: string | null; save: SaveAction; finalized: boolean }) {
  const [state, action, pending] = useActionState<FormState, FormData>(save, idle)
  const submit = submitWithoutReset(action)
  return (
    <form
      onSubmit={(ev) => {
        const intent = ((ev.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null)?.value
        const question = intent === "finalize" ? "심사를 확정할까요? 점수와 등급이 잠깁니다." : intent === "reopen" ? "확정을 취소하고 다시 고칠 수 있게 할까요?" : null
        if (question && !window.confirm(question)) return ev.preventDefault()
        return submit(ev)
      }}
      className="space-y-3"
    >
      <Label htmlFor="review-note">심의 의견</Label>
      <Textarea id="review-note" name="note" rows={4} maxLength={3000} defaultValue={note ?? ""} placeholder="동점 처리, 등급 조정, 제외 사유 등 심의한 내용을 남겨 주세요." className="bg-white" />
      <FormMessage state={state} />
      <div className="flex flex-wrap gap-2">
        <Button type="submit" name="intent" value="note" variant="outline" disabled={pending}>
          의견 저장
        </Button>
        {finalized ? (
          <Button type="submit" name="intent" value="reopen" variant="outline" disabled={pending}>
            확정 취소
          </Button>
        ) : (
          <Button type="submit" name="intent" value="finalize" disabled={pending}>
            심사 확정
          </Button>
        )}
      </div>
    </form>
  )
}
