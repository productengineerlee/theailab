import { Eye } from "lucide-react"
import { knsu2026, knsu2026Form } from "@/content/site"
import { subsiteHref } from "@/lib/subsites"

const t = knsu2026Form.preview

/** 미리보기 링크로 들어온 사람에게만 보이는 안내 */
export function ContestPreviewNotice() {
  return (
    <div role="note" className="mb-6 flex items-start gap-3 rounded-2xl border border-amber-300 bg-amber-50 p-5 text-amber-950">
      <Eye className="mt-0.5 size-5 shrink-0" />
      <div>
        <p className="font-bold">{t.title}</p>
        <ul className="mt-1.5 list-disc space-y-1 pl-5 text-sm leading-relaxed">
          {t.notes.map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ul>
        {/* 미리 불러오면 미리보기가 꺼지므로 Link를 쓰지 않습니다. */}
        <a href={subsiteHref(`/challenge/${knsu2026.slug}/preview/off`)} className="mt-3 inline-block text-sm font-semibold underline">
          {t.exit}
        </a>
      </div>
    </div>
  )
}
