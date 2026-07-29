import { Quote } from 'lucide-react'
import { leadership } from '../data/content'

export default function Leadership() {
  return (
    <section id="leadership" className="section-anchor bg-sand py-20 lg:py-28">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <p className="mb-3 text-center text-xs font-semibold uppercase tracking-[0.2em] text-forest">
          Project leadership
        </p>
        <h2 className="text-center font-display text-3xl font-semibold tracking-tight text-forest-deep sm:text-4xl">
          {leadership.title}
        </h2>

        <figure className="relative mt-12 rounded-3xl border border-border bg-white p-8 shadow-[0_24px_60px_-30px_rgba(20,60,40,0.35)] sm:p-12">
          <span className="absolute -top-6 left-8 flex h-12 w-12 items-center justify-center rounded-2xl bg-forest text-white shadow-md sm:left-12">
            <Quote className="h-6 w-6" />
          </span>
          <blockquote className="space-y-5 pt-4">
            {leadership.paragraphs.map((paragraph, i) => (
              <p
                key={i}
                className={
                  i === 0
                    ? 'font-display text-lg font-medium leading-relaxed text-forest-deep sm:text-xl'
                    : 'text-base leading-relaxed text-muted-foreground'
                }
              >
                {paragraph}
              </p>
            ))}
          </blockquote>
          <figcaption className="mt-9 flex items-center gap-4 border-t border-border pt-7">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-forest font-display text-lg font-semibold text-white">
              SO
            </span>
            <span>
              <span className="block font-display text-lg font-semibold text-forest-deep">
                {leadership.signature.name}
              </span>
              <span className="block text-sm font-medium text-forest">
                {leadership.signature.role}
              </span>
              <span className="block text-sm text-muted-foreground">
                {leadership.signature.affiliation}
              </span>
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
