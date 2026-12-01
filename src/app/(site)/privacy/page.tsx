import type { Metadata } from "next"
import { DraftBadge } from "@/components/site/DraftBadge"
import { PageHero } from "@/components/site/PageHero"
import { Section } from "@/components/site/Section"
import { company } from "@/content/site"

export const metadata: Metadata = { title: "개인정보처리방침" }

/** [확정 필요] 법무 검토를 거친 최종 문안으로 교체해야 합니다. */
const sections = [
  {
    title: "1. 수집하는 개인정보 항목",
    body: "상담 요청 시 회사·기관명, 담당자명, 연락처, 이메일을 필수로 수집하며, 부서·직무, 대상 인원, 희망 시기, 문의 내용을 선택적으로 수집합니다.",
  },
  {
    title: "2. 수집·이용 목적",
    body: "교육 및 AX 상담 요청에 대한 확인, 연락, 맞춤 제안 제공을 위해 이용합니다.",
  },
  {
    title: "3. 보유 및 이용 기간",
    body: "상담 완료 후 1년간 보관하며, 기간이 지나거나 삭제를 요청하시면 지체 없이 파기합니다. 관계 법령에 따라 보존이 필요한 경우 해당 기간 동안 보관합니다.",
  },
  {
    title: "4. 동의를 거부할 권리",
    body: "개인정보 수집·이용에 동의하지 않으실 수 있습니다. 다만 필수 항목에 동의하지 않으시면 상담 요청이 접수되지 않습니다.",
  },
  {
    title: "5. 문의처",
    body: `개인정보 관련 문의는 ${company.email} 또는 ${company.tel}로 연락해 주세요.`,
  },
]

export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="정책" title="개인정보처리방침" draft />
      <Section>
        <div className="mx-auto max-w-3xl space-y-8">
          <DraftBadge label="법무 검토 전 임시 문안" />
          {sections.map((s) => (
            <div key={s.title}>
              <h2 className="text-lg font-bold">{s.title}</h2>
              <p className="mt-2 leading-relaxed text-muted-foreground">{s.body}</p>
            </div>
          ))}
        </div>
      </Section>
    </>
  )
}
