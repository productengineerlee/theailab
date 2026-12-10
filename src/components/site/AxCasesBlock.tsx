import { CaseCard } from "@/components/site/CaseCard"
import { ScenarioTabs } from "@/components/site/ScenarioTabs"
import { scenarios } from "@/content/site"
import type { CaseStudy } from "@/lib/types"

interface AxCasesBlockProps {
  /** 'AX 구축' 유형으로 공개된 레퍼런스 */
  cases: CaseStudy[]
}

/**
 * '03 일이 바뀐다' 본문.
 * AX 구축 사례가 1건이라도 공개되면 사례 카드를, 아직 없으면 예상 시나리오를 보여 줍니다.
 * (상담 안내는 페이지 맨 아래 상담 띠가 맡으므로 여기에는 두지 않습니다.)
 * 관리자에서 사례를 공개하면 코드 수정 없이 자동으로 바뀝니다.
 */
export function AxCasesBlock({ cases }: AxCasesBlockProps) {
  if (cases.length > 0) {
    return (
      <div className="grid gap-4 md:grid-cols-3">
        {cases.slice(0, 3).map((c) => (
          <CaseCard key={c.id} item={c} />
        ))}
      </div>
    )
  }

  return <ScenarioTabs groups={scenarios.groups} />
}
