import { MapPin, Route, Users, Wallet, Smartphone } from 'lucide-react'
import Section from './Section'
import { platform } from '../data/content'

const featureIcons = [MapPin, Route, Users, Wallet]

export default function Platform() {
  return (
    <Section id="platform" eyebrow="Green Flame Waste App Platform" title={platform.title}>
      <div className="grid gap-10 lg:grid-cols-5 lg:items-start">
        <div className="lg:col-span-2">
          <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
            {platform.intro}
          </p>
          <div className="mt-6 flex items-start gap-3 rounded-2xl border border-flame/40 bg-flame/10 p-5">
            <Smartphone className="mt-0.5 h-5 w-5 shrink-0 text-forest" />
            <p className="text-sm leading-relaxed text-forest-deep">{platform.note}</p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-3">
          {platform.features.map((feature, i) => {
            const Icon = featureIcons[i]
            return (
              <div
                key={feature.title}
                className="rounded-2xl border border-border bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
              >
                <span className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-forest/10 text-forest">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="font-display text-base font-semibold text-forest-deep">
                  {feature.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {feature.text}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </Section>
  )
}
