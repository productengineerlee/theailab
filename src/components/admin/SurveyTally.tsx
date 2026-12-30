interface TallyProps {
  question: string
  note?: string
  items: { label: string; n: number }[]
  percent: (n: number) => number
}

/** 조사 문항 하나의 답변 분포 */
export function SurveyTally({ question, note, items, percent }: TallyProps) {
  return (
    <div>
      <p className="font-semibold">
        {question} {note && <span className="text-sm font-medium text-brand">{note}</span>}
      </p>
      <ul className="mt-2 space-y-1.5 text-sm">
        {items.map((x) => (
          <li key={x.label} className="grid grid-cols-[7rem_1fr_5.5rem] items-center gap-3">
            <span>{x.label}</span>
            <meter min={0} max={100} value={percent(x.n)} aria-label={`${x.label} ${percent(x.n)}%`} className="h-3 w-full" />
            <span className="text-right text-muted-foreground">
              {x.n}명 ({percent(x.n)}%)
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}
