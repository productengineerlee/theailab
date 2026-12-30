"use client"

import { useActionState } from "react"
import { Loader2 } from "lucide-react"
import type { FormState } from "@/app/actions/admin"
import { replyContestTopic } from "@/app/actions/contestAdmin"
import { FormMessage } from "@/components/admin/FormMessage"
import { submitWithoutReset } from "@/components/admin/submitWithoutReset"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { knsu2026 } from "@/content/site"

interface ContestTopicReplyProps {
  id: string
  reply: string | null
  repliedBy: string | null
  /** 회신을 저장하는 서버 액션. 다른 공모전에서 쓸 때 바꿉니다. */
  save?: typeof replyContestTopic
}

export function ContestTopicReply({ id, reply, repliedBy, save = replyContestTopic }: ContestTopicReplyProps) {
  const [state, action, pending] = useActionState<FormState, FormData>(save.bind(null, id), { status: "idle" })
  return (
    <form onSubmit={submitWithoutReset(action)} className="mt-4 space-y-3 rounded-lg bg-muted/50 p-4">
      <Select name="mentor" defaultValue={repliedBy ?? undefined}>
        <SelectTrigger className="w-full bg-white sm:w-80" aria-label="회신하는 멘토">
          <SelectValue placeholder="회신하는 멘토 선택" />
        </SelectTrigger>
        <SelectContent>
          {knsu2026.mentors.map((m) => (
            <SelectItem key={m.name} value={m.name}>
              {m.name} · {m.title.split(" · ")[0]}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <Textarea name="reply" rows={4} maxLength={3000} defaultValue={reply ?? ""} placeholder="신청자에게 보이는 회신을 적어 주세요." aria-label="회신 내용" className="bg-white" />
      <FormMessage state={state} />
      <Button type="submit" size="sm" disabled={pending}>
        {pending && <Loader2 className="animate-spin" />}
        {reply ? "회신 고치기" : "회신하기"}
      </Button>
    </form>
  )
}
