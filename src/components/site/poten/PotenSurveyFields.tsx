import { Choice } from "@/components/site/contest/ContestSurvey"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { eduPoten, eduPotenForm } from "@/content/site"
import { SURVEY_SKIP, type PotenSurveyKind } from "@/lib/potenSurvey"

const t = eduPotenForm.survey

/** 조사 문항. 공모전 조사와 에듀-포텐 데이 조사가 함께 씁니다. */
export function PotenSurveyFields({ kind }: { kind: PotenSurveyKind }) {
  const { basic, rating, open } = eduPoten.surveys[kind]
  const scale = t.scale.map((label, k) => ({ value: String(5 - k), label }))
  return (
    <>
      {basic.map((b, i) => (
        <Choice key={b.q} name={`basic${i}`} question={`${i + 1}. ${b.q}`} options={b.options.map((o) => ({ value: o, label: o }))} />
      ))}
      {rating.map((r, i) => (
        <Choice key={r.q} name={`rating${i}`} question={`${basic.length + i + 1}. ${r.q}`} options={r.skip ? [...scale, { value: String(SURVEY_SKIP), label: t.skip }] : scale} />
      ))}
      {open.map((q, i) => (
        <div key={q} className="space-y-2">
          <Label htmlFor={`open${i}`} className="leading-relaxed">
            {basic.length + rating.length + i + 1}. {q}
          </Label>
          <Textarea id={`open${i}`} name={`open${i}`} rows={3} maxLength={1000} placeholder={t.openHint} />
        </div>
      ))}
    </>
  )
}
