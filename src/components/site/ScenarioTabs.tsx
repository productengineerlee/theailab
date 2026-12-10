import { ArrowDown } from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import type { scenarios } from "@/content/site"

type Groups = (typeof scenarios)["groups"]

/** 고객 유형별 Before / After 시나리오 */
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
          <div className="grid gap-4 md:grid-cols-2">
            {g.items.map((item) => (
              <div key={item.team} className="rounded-xl border bg-white p-6">
                <p className="text-lg font-bold">{item.team}</p>
                <div className="mt-4 rounded-lg bg-muted/70 p-4">
                  <p className="text-xs font-semibold text-muted-foreground">BEFORE</p>
                  <p className="mt-1 text-base leading-relaxed">{item.before}</p>
                </div>
                <ArrowDown className="mx-auto my-2 size-4 text-brand" />
                <div className="rounded-lg bg-brand-soft p-4">
                  <p className="text-xs font-semibold text-brand">AFTER</p>
                  <p className="mt-1 text-base leading-relaxed">{item.after}</p>
                </div>
              </div>
            ))}
          </div>
        </TabsContent>
      ))}
    </Tabs>
  )
}
