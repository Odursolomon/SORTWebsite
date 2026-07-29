import { Building2, Flame, LineChart, Recycle, Smartphone, Sprout } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import Section from './Section'
import { pillars } from '../data/content'

const icons: Record<string, LucideIcon> = {
  Recycle,
  Flame,
  Sprout,
  Building2,
  LineChart,
  Smartphone,
}

export default function Pillars() {
  return (
    <Section
      id="pillars"
      eyebrow="What the project does"
      title="Project Pillars"
      intro="Six connected pillars turn biomass residues into clean energy, enterprise pathways, and evidence for scale."
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {pillars.map((pillar) => {
          const Icon = icons[pillar.icon] ?? Flame
          return (
            <article
              key={pillar.title}
              className="group rounded-2xl border border-border bg-white p-7 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
            >
              <span className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-forest text-white shadow-sm transition-colors group-hover:bg-flame group-hover:text-forest-deep">
                <Icon className="h-6 w-6" />
              </span>
              <h3 className="font-display text-xl font-semibold text-forest-deep">
                {pillar.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{pillar.text}</p>
            </article>
          )
        })}
      </div>
    </Section>
  )
}
