import { Users, Home, GraduationCap, Building2, University, Handshake } from 'lucide-react'
import Section from './Section'
import { expectedValue } from '../data/content'

const valueIcons = [Users, Home, GraduationCap, Building2, University, Handshake]

export default function ExpectedValue() {
  return (
    <Section
      id="value"
      eyebrow="Who benefits"
      title="Expected Value"
      intro="A demonstration model designed to deliver value across communities, households, youth, institutions, and partners."
      dark
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {expectedValue.map((item, i) => {
          const Icon = valueIcons[i]
          return (
            <div
              key={item.audience}
              className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 transition-colors hover:border-flame/40 hover:bg-white/[0.07]"
            >
              <span className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-flame">
                <Icon className="h-5 w-5" />
              </span>
              <h3 className="text-xs font-semibold uppercase tracking-[0.15em] text-flame">
                {item.audience}
              </h3>
              <p className="mt-2.5 font-display text-lg font-medium leading-snug text-white">
                {item.text}
              </p>
            </div>
          )
        })}
      </div>
    </Section>
  )
}
