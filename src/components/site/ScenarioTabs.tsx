import { ArrowDown, ArrowRight } from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { scenarios } from "@/content/site"

type Groups = (typeof scenarios)["groups"]

/** 고객 유형별 Before / After 시나리오: 부서마다 한 줄에 '지금 → 도입 후'로 비교 */
export function ScenarioTabs({ groups }: { groups: Groups }) {
  return (
    <Tabs defaultValue={groups[0].key}>
      <TabsList className="mb-6">
        {groups.map((g) => (
          <TabsTrigger key={g.key} value={g.key} className="px-4">
            {g.label}
          </TabsTrigger>
        ))}
      </TabsList>
      {groups.map((g) => (
        <TabsContent key={g.key} value={g.key}>
          <div className="overflow-hidden rounded-2xl border bg-white">
            {/* PC 열 제목 */}
            <div
              aria-hidden
              className="hidden grid-cols-[9rem_minmax(0,1fr)_2.5rem_minmax(0,1fr)] gap-6 border-b bg-muted/50 px-8 py-3 text-sm font-semibold md:grid"
            >
              <span className="text-muted-foreground">{scenarios.teamLabel}</span>
              <span className="text-muted-foreground">{scenarios.beforeLabel}</span>
              <span />
              <span className="text-brand">{scenarios.afterLabel}</span>
            </div>
            <ul className="divide-y">
              {g.items.map((item) => (
                <li
                  key={item.team}
                  className="grid gap-3 p-6 md:grid-cols-[9rem_minmax(0,1fr)_2.5rem_minmax(0,1fr)] md:items-center md:gap-6 md:px-8"
                >
                  <p className="text-lg font-bold">{item.team}</p>
                  <div>
                    <p className="text-xs font-semibold text-muted-foreground md:sr-only">{scenarios.beforeLabel}</p>
                    <p className="mt-1 text-base leading-relaxed text-muted-foreground md:mt-0">{item.before}</p>
                  </div>
                  <span
                    aria-hidden
                    className="flex size-8 items-center justify-center rounded-full bg-brand-soft text-brand md:mx-auto md:size-10"
                  >
                    <ArrowDown className="size-4 md:hidden" />
                    <ArrowRight className="hidden size-5 md:block" />
                  </span>
                  <div className="rounded-xl bg-brand-soft p-4">
                    <p className="text-xs font-semibold text-brand md:sr-only">{scenarios.afterLabel}</p>
                    <p className="mt-1 text-base leading-relaxed font-medium md:mt-0">{item.after}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </TabsContent>
      ))}
    </Tabs>
  )
}
