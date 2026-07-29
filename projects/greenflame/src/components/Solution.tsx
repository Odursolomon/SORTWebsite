import Section from './Section'
import { solution } from '../data/content'

export default function Solution() {
  return (
    <Section
      id="solution"
      eyebrow="The circular model"
      title={solution.title}
      intro={solution.intro}
      dark
    >
      <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {solution.steps.map((step, i) => (
          <li
            key={step.title}
            className="group relative rounded-2xl border border-white/10 bg-white/[0.04] p-6 transition-colors hover:border-flame/40 hover:bg-white/[0.07]"
          >
            <span className="mb-5 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-flame font-display text-base font-bold text-forest-deep shadow-md">
              {i + 1}
            </span>
            <h3 className="font-display text-lg font-semibold text-white">{step.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-white/70">{step.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  )
}
