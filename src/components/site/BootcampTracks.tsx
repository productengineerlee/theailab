import { Award, Check, Clock, MonitorPlay } from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import type { BootcampLevel, BootcampTrack } from "@/content/site"
import { cn } from "@/lib/utils"

const LEVELS = ["초급", "중급", "고급"] as const

function CertChip({ level, invert }: { level: BootcampLevel; invert?: boolean }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold",
        invert ? "bg-white/10 text-indigo-100" : "bg-brand-soft text-brand",
      )}
    >
      <Award className="size-3.5" />
      {level.cert}
      {level.certNote && <span className="font-normal opacity-80">({level.certNote})</span>}
    </span>
  )
}

/** 과정 구성 한눈에 보기: 트랙(행) × 단계(열) */
export function BootcampTrackMatrix({ tracks }: { tracks: BootcampTrack[] }) {
  return (
    <div className="overflow-hidden rounded-2xl border bg-white">
      <div aria-hidden className="hidden grid-cols-[11rem_repeat(3,minmax(0,1fr))] border-b bg-muted/50 lg:grid">
        <span className="px-6 py-3 text-sm font-semibold text-muted-foreground">트랙</span>
        {LEVELS.map((l) => (
          <span key={l} className="border-l px-6 py-3 text-sm font-semibold">
            {l}
          </span>
        ))}
      </div>
      <ul className="divide-y">
        {tracks.map((t) => (
          <li key={t.key} className="grid lg:grid-cols-[11rem_repeat(3,minmax(0,1fr))]">
            <div className="bg-muted/30 px-6 py-5 lg:bg-transparent lg:py-6">
              <p className="text-lg font-bold">{t.name}</p>
              <p className="mt-0.5 text-sm text-muted-foreground lg:hidden">{t.subtitle}</p>
            </div>
            {t.levels.map((lv) => (
              <div key={lv.level} className="border-t px-6 py-5 lg:border-t-0 lg:border-l lg:py-6">
                <p className="flex items-center gap-2 text-sm font-semibold text-brand">
                  <span className="lg:hidden">{lv.level}</span>
                  <span className="text-muted-foreground lg:text-brand">{lv.hours}시간</span>
                </p>
                <ul className="mt-2 space-y-1">
                  {lv.courses.map((c) => (
                    <li key={c.title} className="text-base font-semibold">
                      {c.title}
                      {lv.courses.length > 1 && <span className="ml-1 font-normal text-muted-foreground">{c.hours}h</span>}
                    </li>
                  ))}
                </ul>
                <div className="mt-3">
                  <CertChip level={lv} />
                </div>
              </div>
            ))}
          </li>
        ))}
      </ul>
    </div>
  )
}

/** 트랙별 세부 구성: 탭으로 트랙을 고르고 단계별 카드 3장 */
export function BootcampTrackDetail({ tracks }: { tracks: BootcampTrack[] }) {
  return (
    <Tabs defaultValue={tracks[0].key}>
      <TabsList className="mb-6">
        {tracks.map((t) => (
          <TabsTrigger key={t.key} value={t.key} className="px-4">
            {t.name}
          </TabsTrigger>
        ))}
      </TabsList>
      {tracks.map((t) => (
        <TabsContent key={t.key} value={t.key}>
          <p className="mb-5 text-base text-muted-foreground">{t.subtitle}</p>
          <ol className="grid gap-4 lg:grid-cols-3">
            {t.levels.map((lv, i) => (
              <li key={lv.level} className="flex flex-col rounded-2xl border bg-white p-6">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-brand">
                    STEP {i + 1} · {lv.level}
                  </span>
                  <span className="flex items-center gap-1 text-sm font-semibold">
                    <Clock className="size-4 text-muted-foreground" /> {lv.hours}시간
                  </span>
                </div>
                <ul className="mt-3 space-y-1">
                  {lv.courses.map((c) => (
                    <li key={c.title} className="text-lg leading-snug font-bold">
                      {c.title}
                      {lv.courses.length > 1 && (
                        <span className="ml-1.5 text-sm font-medium text-muted-foreground">{c.hours}h</span>
                      )}
                    </li>
                  ))}
                </ul>
                <p className="mt-3 flex items-center gap-1.5 text-sm text-muted-foreground">
                  <MonitorPlay className="size-4" /> {lv.format}
                </p>
                <div className="mt-3">
                  <CertChip level={lv} />
                </div>
                <ul className="mt-5 flex-1 space-y-2 border-t pt-5">
                  {lv.topics.map((tp) => (
                    <li key={tp} className="flex gap-2 text-base leading-relaxed">
                      <Check className="mt-1 size-4 shrink-0 text-brand" />
                      {tp}
                    </li>
                  ))}
                </ul>
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {lv.tools.map((tool) => (
                    <span key={tool} className="rounded-md bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
                      {tool}
                    </span>
                  ))}
                </div>
              </li>
            ))}
          </ol>
        </TabsContent>
      ))}
    </Tabs>
  )
}
