import Section from './Section'
import { challenge } from '../data/content'

export default function Challenge() {
  return (
    <Section id="challenge" eyebrow="Why Green Flame" title={challenge.title} intro={challenge.intro}>
      <p className="max-w-3xl border-l-4 border-flame pl-5 text-base font-medium leading-relaxed text-forest-deep sm:text-lg">
        {challenge.closing}
      </p>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {challenge.highlights.map((item, i) => (
          <div
            key={item.title}
            className={`rounded-2xl border border-border bg-white p-6 shadow-sm transition-shadow hover:shadow-md ${
              i === challenge.highlights.length - 1 ? 'sm:col-span-2 lg:col-span-1' : ''
            }`}
          >
            <span className="mb-4 inline-flex h-8 w-8 items-center justify-center rounded-full bg-forest/10 font-display text-sm font-semibold text-forest">
              {String(i + 1).padStart(2, '0')}
            </span>
            <h3 className="font-display text-lg font-semibold text-forest-deep">{item.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
          </div>
        ))}
      </div>
    </Section>
  )
}
