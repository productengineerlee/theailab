import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, CalendarDays, Trophy, Users } from "lucide-react"
import { ConsultBand } from "@/components/site/ConsultBand"
import { PageHero } from "@/components/site/PageHero"
import { Section, SectionHeader } from "@/components/site/Section"
import { Button } from "@/components/ui/button"
import { challengeHub, eduPoten, knsu2026 } from "@/content/site"
import { subsiteHref } from "@/lib/subsites"

export const metadata: Metadata = {
  title: "AI 챌린지",
  description: challengeHub.hero.description,
}

const events = [knsu2026, eduPoten]

export default function ChallengeHomePage() {
  return (
    <>
      <PageHero eyebrow={challengeHub.hero.eyebrow} title={challengeHub.hero.title} description={challengeHub.hero.description}>
        <Button asChild size="lg" className="bg-white text-primary hover:bg-white/90">
          <Link href={challengeHub.consult.href}>
            {challengeHub.consult.label} <ArrowRight />
          </Link>
        </Button>
      </PageHero>

      <Section id="events">
        <SectionHeader title={challengeHub.eventsTitle} />
        <div className="space-y-4">
          {events.map((e) => (
            <Link
              key={e.slug}
              href={subsiteHref(`/challenge/${e.slug}`)}
              className="group grid gap-6 rounded-2xl border bg-white p-6 transition-shadow hover:shadow-lg md:grid-cols-[1fr_auto] md:items-center md:p-8"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-amber-100 px-3 py-1 text-sm font-semibold text-amber-800">
                    {e.card.label}
                  </span>
                  {e.tracks.map((t) => (
                    <span key={t.key} className="rounded-full bg-brand-soft px-3 py-1 text-sm font-medium text-brand">
                      {t.tag} · {t.name}
                    </span>
                  ))}
                </div>
                <h3 className="mt-4 text-xl font-bold md:text-2xl">{e.name}</h3>
                <p className="mt-2 text-base leading-relaxed text-muted-foreground">{e.hero.description}</p>
                <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center gap-1.5">
                    <CalendarDays className="size-4 text-brand" /> {e.card.period}
                  </li>
                  <li className="flex items-center gap-1.5">
                    <Users className="size-4 text-brand" /> {e.card.target}
                  </li>
                  <li className="flex items-center gap-1.5">
                    <Trophy className="size-4 text-brand" /> {e.card.prize}
                  </li>
                </ul>
              </div>
              <span className="flex items-center gap-1 font-semibold text-brand">
                {challengeHub.eventCta} <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </Section>

      <Section tone="muted">
        <SectionHeader eyebrow="FORMATS" title={challengeHub.formatsTitle} description={challengeHub.formatsDescription} />
        <div className="grid gap-4 lg:grid-cols-3">
          {challengeHub.formats.map((f) => (
            <article key={f.key} className="flex flex-col rounded-2xl border bg-white p-6">
              <h3 className="text-lg font-bold">{f.name}</h3>
              <p className="mt-1 text-sm font-semibold text-brand">{f.period}</p>
              <dl className="mt-5 space-y-4 text-[15px] leading-relaxed">
                {(["goal", "output", "points", "fit"] as const).map((k) => (
                  <div key={k}>
                    <dt className="text-sm font-semibold text-muted-foreground">{challengeHub.formatLabels[k]}</dt>
                    <dd className="mt-0.5">{f[k]}</dd>
                  </div>
                ))}
              </dl>
            </article>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeader eyebrow="SERVICE" title={challengeHub.serviceTitle} />
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {challengeHub.services.map((s, i) => (
            <li key={s.title} className="rounded-2xl border bg-muted/30 p-6">
              <span className="text-sm font-bold text-brand">{String(i + 1).padStart(2, "0")}</span>
              <p className="mt-2 text-lg font-bold">{s.title}</p>
              <p className="mt-2 text-base leading-relaxed text-muted-foreground">{s.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      <ConsultBand
        title={challengeHub.consultBand.title}
        description={challengeHub.consultBand.description}
        benefits={challengeHub.consultBand.benefits}
        cta={challengeHub.consultBand.cta}
        href={challengeHub.consult.href}
      />
    </>
  )
}
