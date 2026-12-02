import type { Metadata } from "next"
import { ConsultBand } from "@/components/site/ConsultBand"
import { PageHero } from "@/components/site/PageHero"
import { PressCard } from "@/components/site/PressCard"
import { Section } from "@/components/site/Section"
import { press } from "@/content/site"
import { getPublishedPress } from "@/lib/data"

export const metadata: Metadata = {
  title: "언론 보도",
  description: press.description,
}

export default async function NewsPage() {
  const items = await getPublishedPress()

  return (
    <>
      <PageHero eyebrow={press.eyebrow} title={press.title} description={press.description} />
      <Section>
        {items.length > 0 ? (
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((p) => (
              <li key={p.id}>
                <PressCard item={p} />
              </li>
            ))}
          </ul>
        ) : (
          <p className="rounded-xl border py-16 text-center text-muted-foreground">{press.empty}</p>
        )}
      </Section>
      <ConsultBand />
    </>
  )
}
