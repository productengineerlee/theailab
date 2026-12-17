import { Award, BarChart3, Check, Clock, type LucideIcon, MonitorPlay, Sparkles } from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import type { BootcampLevel, BootcampTrack } from "@/content/site"
import { cn } from "@/lib/utils"

/** 트랙마다 색을 달리해 분석형·생성형이 한눈에 구분되게 합니다. */
interface TrackTone {
  icon: LucideIcon
  /** 패널 배경 */
  panel: string
  /** 아이콘·번호 원 */
  solid: string
  /** 세로 연결선 */
  rail: string
  /** 강조 글자 */
  text: string
  /** 자격 칩 */
  chip: string
}

const TONES: Record<string, TrackTone> = {
  analytic: {
    icon: BarChart3,
    panel: "bg-sky-50 ring-1 ring-sky-200",
    solid: "bg-sky-600 text-white",
    rail: "bg-sky-200",
    text: "text-sky-700",
    chip: "bg-sky-100 text-sky-800",
  },
  generative: {
    icon: Sparkles,
    panel: "bg-violet-50 ring-1 ring-violet-200",
    solid: "bg-violet-600 text-white",
    rail: "bg-violet-200",
    text: "text-violet-700",
    chip: "bg-violet-100 text-violet-800",
  },
}

const DEFAULT_TONE: TrackTone = {
  icon: Award,
  panel: "bg-muted/50 ring-1 ring-border",
  solid: "bg-primary text-primary-foreground",
  rail: "bg-border",
  text: "text-brand",
  chip: "bg-brand-soft text-brand",
}

const toneOf = (key: string) => TONES[key] ?? DEFAULT_TONE

function CertChip({ level, invert, tone }: { level: BootcampLevel; invert?: boolean; tone?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold",
        invert ? "bg-white/10 text-indigo-100" : (tone ?? "bg-brand-soft text-brand"),
      )}
    >
      <Award className="size-3.5" />
      {level.cert}
      {level.certNote && <span className="font-normal opacity-80">({level.certNote})</span>}
    </span>
  )
}

/** 과정 구성 한눈에 보기: 트랙을 색이 다른 패널로 나란히 두고, 패널 안에서 초급 → 중급 → 고급을 세로로 잇습니다. */
export function BootcampTrackMatrix({ tracks }: { tracks: BootcampTrack[] }) {
  return (
    <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
      {tracks.map((t) => {
        const tone = toneOf(t.key)
        const Icon = tone.icon
        const total = t.levels.reduce((sum, lv) => sum + lv.hours, 0)
        return (
          <section key={t.key} className={cn("rounded-3xl p-5 md:p-7", tone.panel)}>
            <header className="flex items-start gap-4">
              <span className={cn("flex size-12 shrink-0 items-center justify-center rounded-2xl", tone.solid)}>
                <Icon className="size-6" aria-hidden />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <h3 className="text-2xl font-bold">{t.name}</h3>
                  <span className={cn("text-sm font-semibold", tone.text)}>총 {total}시간</span>
                </div>
                <p className="mt-1 text-sm leading-snug text-muted-foreground">{t.subtitle}</p>
              </div>
            </header>
            <ol className="mt-6 space-y-3">
              {t.levels.map((lv, i) => (
                <li key={lv.level} className="relative flex gap-4">
                  {/* 다음 단계 번호까지 잇는 세로선 */}
                  {i < t.levels.length - 1 && (
                    <span aria-hidden className={cn("absolute top-12 -bottom-7 left-[15px] w-0.5", tone.rail)} />
                  )}
                  <span
                    className={cn(
                      "relative z-10 mt-4 flex size-8 shrink-0 items-center justify-center rounded-full text-sm font-bold",
                      tone.solid,
                    )}
                  >
                    {i + 1}
                  </span>
                  <div className="min-w-0 flex-1 rounded-2xl bg-white p-4 shadow-sm md:p-5">
                    <p className={cn("flex items-center justify-between text-sm font-semibold", tone.text)}>
                      <span>{lv.level}</span>
                      <span>{lv.hours}시간</span>
                    </p>
                    <ul className="mt-2 space-y-1">
                      {lv.courses.map((c) => (
                        <li key={c.title} className="text-base font-semibold">
                          {c.title}
                          {lv.courses.length > 1 && (
                            <span className="ml-1 font-normal text-muted-foreground">{c.hours}h</span>
                          )}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-3">
                      <CertChip level={lv} tone={tone.chip} />
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        )
      })}
    </div>
  )
}

/** 트랙별 세부 구성: 탭으로 트랙을 고르고 단계별 카드 3장 */
export function BootcampTrackDetail({ tracks }: { tracks: BootcampTrack[] }) {
  return (
    <Tabs defaultValue={tracks[0].key}>
      <TabsList className="mb-6">
        {tracks.map((t) => (
          <TabsTrigger key={t.key} value={t.key} className="gap-1.5 px-4">
            {(() => {
              const Icon = toneOf(t.key).icon
              return <Icon className={cn("size-4", toneOf(t.key).text)} aria-hidden />
            })()}
            {t.name}
          </TabsTrigger>
        ))}
      </TabsList>
      {tracks.map((t) => {
        const tone = toneOf(t.key)
        return (
          <TabsContent key={t.key} value={t.key}>
            <p className="mb-5 text-base text-muted-foreground">{t.subtitle}</p>
            <ol className="grid gap-4 lg:grid-cols-3">
              {t.levels.map((lv, i) => (
                <li key={lv.level} className="flex flex-col rounded-2xl border bg-white p-6">
                  <div className="flex items-center justify-between">
                    <span className={cn("text-sm font-semibold", tone.text)}>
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
                    <CertChip level={lv} tone={tone.chip} />
                  </div>
                  <ul className="mt-5 flex-1 space-y-2 border-t pt-5">
                    {lv.topics.map((tp) => (
                      <li key={tp} className="flex gap-2 text-base leading-relaxed">
                        <Check className={cn("mt-1 size-4 shrink-0", tone.text)} />
                        {tp}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {lv.tools.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-md bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </li>
              ))}
            </ol>
          </TabsContent>
        )
      })}
    </Tabs>
  )
}
