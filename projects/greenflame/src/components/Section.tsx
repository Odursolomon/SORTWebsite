import type { ReactNode } from 'react'

type SectionProps = {
  id: string
  eyebrow?: string
  title: string
  intro?: string
  dark?: boolean
  children: ReactNode
}

/** Shared section shell: consistent spacing, eyebrow, and heading. */
export default function Section({ id, eyebrow, title, intro, dark, children }: SectionProps) {
  return (
    <section
      id={id}
      className={`section-anchor ${dark ? 'bg-forest-deep text-white' : 'bg-cream'} py-20 lg:py-28`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          {eyebrow && (
            <p
              className={`mb-3 text-xs font-semibold uppercase tracking-[0.2em] ${
                dark ? 'text-flame' : 'text-forest'
              }`}
            >
              {eyebrow}
            </p>
          )}
          <h2
            className={`font-display text-3xl font-semibold tracking-tight sm:text-4xl ${
              dark ? 'text-white' : 'text-forest-deep'
            }`}
          >
            {title}
          </h2>
          {intro && (
            <p
              className={`mt-5 text-base leading-relaxed sm:text-lg ${
                dark ? 'text-white/75' : 'text-muted-foreground'
              }`}
            >
              {intro}
            </p>
          )}
        </div>
        <div className="mt-12">{children}</div>
      </div>
    </section>
  )
}
